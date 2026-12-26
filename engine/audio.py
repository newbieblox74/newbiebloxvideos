import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;tm=json.load(open('timing.json'));D=tm['dur'];N=int(D*SR);L={l['id']:l for l in tm['lines']};S=lambda i:L[i]['start'];W=lambda i,j:L[i]['words'][j][1]
rng=np.random.default_rng(1)
vo,sr=sf.read('vo.wav');vo=np.interp(np.arange(N)/SR,np.arange(len(vo))/sr,vo)
fx=np.zeros((N,2));mu=np.zeros((N,2))
def add(b,t,x,g=1,pan=0):
    i=int(t*SR);
    if i<0: x=x[-i:];i=0
    x=x[:max(0,N-i)];b[i:i+len(x),0]+=x*g*(1-max(0,pan));b[i:i+len(x),1]+=x*g*(1+min(0,pan))
def T(d): return np.arange(int(d*SR))/SR
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def lp(x,a): return sosfilt(butter(2,a,'low',fs=SR,output='sos'),x)
def boom(s=1):
    t=T(.9);f=95*np.exp(-t*7)+38;x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*5.5);x+=lp(rng.normal(size=len(t)),900)*np.exp(-t*16)*1.4
    for d in(.0,.035,.08,.13): 
        i=int(d*SR);w=bp(rng.normal(size=int(.05*SR)),700,2600)*np.exp(-T(.05)*70);x[i:i+len(w)]+=w*1.2
    return np.tanh(x*1.5)*s
def pop():
    t=T(.14);return np.sin(2*np.pi*np.cumsum(300+900*t/.14)/SR)*np.exp(-t*22)
def whoosh(d=.45,a=300,b=3500):
    t=T(d);x=rng.normal(size=len(t));o=np.zeros(len(t));k=6
    for i in range(k):
        c=a*(b/a)**(i/(k-1));o+=bp(x,c*.8,c*1.25)*np.exp(-((t/d-(i+.5)/k)/.16)**2)
    return o*np.sin(np.pi*t/d)
def bell(f,d=1.6,b=1):
    t=T(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.01*t)*np.exp(-t*4)*b+.15*np.sin(2*np.pi*f*3.98*t)*np.exp(-t*9)*b)*np.exp(-t*3.2)*np.minimum(1,t/.004)
def pizz(f): t=T(.45);return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)+.25*np.sin(6*np.pi*f*t))*np.exp(-t*11)*np.minimum(1,t/.003)
def pad(fs,d):
    t=T(d);x=sum(np.sin(2*np.pi*f*t+k)+.5*np.sin(2*np.pi*f*1.004*t)+.2*np.sin(4*np.pi*f*t) for k,f in enumerate(fs));e=np.minimum(1,t/.6)*np.minimum(1,(d-t)/.7);return lp(x*np.clip(e,0,1),1800)/len(fs)
m=lambda n:440*2**((n-69)/12)
# sfx on floor growth
for t in(W('a',9),W('b',2),W('c',3)): add(fx,t,boom(),.42);add(fx,t+.02,pop(),.25)
for t in(W('m',7)+.04,S('s')+.03,S('w')+.03,S('z')+.03): add(fx,t,boom(),.75)
add(fx,W('z',1)+.18,bell(m(76),1.2),.18)
add(fx,0,whoosh(1.0,250,3000),.5);add(fx,S('e')+.35,whoosh(.8,300,5000),.35);add(fx,S('h')+.2,whoosh(1.5,200,5000),.45);add(fx,S('i'),boom(),.3)
add(fx,W('g',4)+.35,whoosh(.25,900,5000),.4);add(fx,S('t')-.04,whoosh(.35,2500,300),.35)
t=T(.5)
for i in range(3): add(fx,S('f')+1.35+i*.55-.05,lp(rng.normal(size=int(.35*SR)),1500)*np.sin(np.pi*T(.35)/.35),.18)
for i in range(6): add(fx,S('n')-0.0+i*0+.0,np.zeros(1))
for i in range(5): add(fx,S('o')+.1+i*.5,bp(rng.normal(size=int(.02*SR)),2000,5000)*np.exp(-T(.02)*200),.35)
add(fx,W('p',4),bp(rng.normal(size=int(.06*SR)),1500,6000)*np.exp(-T(.06)*60),.25)
sz=bp(rng.normal(size=int(1.7*SR)),2500,7000)*np.sin(np.pi*T(1.7)/1.7);add(fx,S('B'),sz,.10)
add(fx,W('B',8)+.45,bell(m(88),.4),.2)
tf=W('F',9);add(fx,tf,whoosh(.3,3000,300),.5);add(fx,tf+.26,boom(),.6);add(fx,tf+.35,bell(m(84)),.2);add(fx,tf+.45,bell(m(88)),.2)
# music A: playful pizzicato 0..k end
bt=60/112;t0=0.12;seq=[(48,[60,64,67]),(45,[60,64,69]),(41,[60,65,69]),(43,[59,62,67])];i=0;t=t0;endA=S('l')-.1
while t<endA:
    b,c=seq[(i//4)%4];g=.55 if t<S('h') else .35
    if i%2==0: add(mu,t,pizz(m(b)),.5*g/.55)
    for j,h in enumerate((0,.5)): 
        n=c[(i+j*2)%3]+(12 if (i+j)%4==3 else 0);add(mu,t+h*bt,pizz(m(n+12)),.2*g/.55,(-.3,.3)[j])
    t+=bt;i+=1
# music B: night, sparse suspense
def pads(t0,t1,ch,step,g):
    t=t0;k=0
    while t<t1-.3: d=min(step+.6,t1-t+.5);add(mu,t,pad([m(n) for n in ch[k%len(ch)]],d),g);t+=step;k+=1
pads(S('l')-.1,S('m')+.2,[[48,60,64,67]],2.4,.35)
pads(S('m'),S('s'),[[45,57,60,64],[41,57,60,65]],3.0,.3)
pads(S('s')+.1,S('A'),[[45,57,60,64],[43,55,59,62],[41,53,57,60]],2.9,.34)
# music C: emotional piano-ish
mel=[(0,72),(.75,76),(1.5,79),(2.25,76),(3,77),(4.5,76),(6,74),(7.2,72)]
pr=[[41,57,60,65],[43,55,59,62],[45,57,60,64],[48,55,60,64]]
pads(S('A'),S('B'),[[41,57,60,65],[43,59,62,67]],2.2,.42)
for k,n in enumerate([69,72,77,76,74,79]): add(mu,S('A')+.2+k*.68,bell(m(n),1.8,.5),.17,(-.2,.2)[k%2])
pads(S('B'),S('F'),pr,1.85,.36)
for k,n in enumerate([72,76,74,79,76,72,74,76,77,76]): add(mu,S('B')+.2+k*.72,bell(m(n),1.8,.5),.14,(-.2,.2)[k%2])
pads(S('F'),D-.1,[[41,57,60,65],[43,59,62,67],[48,60,64,67],[45,60,64,69],[48,60,64,67]],1.95,.45)
for k,n in enumerate([77,81,79,83,84,79,76,72,76,79,84,83,84]): add(mu,S('F')+.1+k*.68,bell(m(n),2.2,.6),.19,(-.25,.25)[k%2])
# reverb
ir=rng.normal(size=(int(1.4*SR),2))*np.exp(-np.arange(int(1.4*SR))/SR*4.2)[:,None];ir/=np.sqrt((ir**2).sum(0))
for b,a in((mu,.35),(fx,.15)):
    for c in(0,1): b[:,c]+=a*fftconvolve(b[:,c],ir[:,c])[:N]
env=np.abs(vo);k=int(.08*SR);env=np.convolve(env,np.ones(k)/k,'same');duck=1-.5*np.clip(env/.08,0,1)
mu*=.30*duck[:,None];fx*=.55
voc=sosfilt(butter(1,90,'high',fs=SR,output='sos'),vo);voc=np.tanh(voc*1.5)*.72
mix=voc[:,None]+mu+fx;f=int(.5*SR);mix[-f:]*=np.linspace(1,0,f)[:,None];mix=np.tanh(mix*1.05)/1.02
sf.write('mix.wav',mix,SR)
r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);print('vo',r(voc),'mu',r(mu),'fx',r(fx),'peak',np.abs(mix).max())
