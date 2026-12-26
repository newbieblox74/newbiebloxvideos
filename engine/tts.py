import json,numpy as np,soundfile as sf,subprocess,re
from kokoro_onnx import Kokoro
from pocketsphinx import Decoder
k=Kokoro('models/kokoro-v1.0.onnx','models/voices-v1.0.bin')
L=json.load(open('lines.json')); SR=24000
P=1.05
gap={'a':.12,'c':.12,'g':.18,'h':.15,'i':.25,'j':.3,'k':.2,'m':.25,'o':.15,'p':.2,'q':.15,'r':.12,'s':.45,'t':.35,'v':.08,'w':.5,'x':.1,'y':.12,'z':.45,'A':.45,'C':.2,'D':.35,'E':.45,'F':.45,'G':.12,'H':1.8}
slow={'A':1.0,'D':.98,'E':.9,'H':.95,'y':.98,'r':1.02,'t':1.0}
out=[];t=0.12;meta=[]
out.append(np.zeros(int(t*SR)))
d=Decoder(samprate=16000,loglevel='FATAL')
for id,txt in L:
    a,_=k.create(txt,voice='am_puck',speed=slow.get(id,1.12),lang='en-us')
    n=np.arange(0,len(a),P); a=np.interp(n,np.arange(len(a)),a)
    e=np.abs(a)>.012; i=np.where(e)[0]; a=a[max(0,i[0]-300):i[-1]+900]
    a=a/np.abs(a).max()*.85
    a16=np.interp(np.arange(0,len(a),1.5),np.arange(len(a)),a); pcm=(a16*32000).astype(np.int16).tobytes()
    disp=re.findall(r"[A-Za-z']+",txt); words=[w.lower() for w in disp]
    W=None
    try:
        d.set_align_text(' '.join(words)); d.start_utt(); d.process_raw(pcm,full_utt=True); d.end_utt()
        segs=[(s.word,s.start_frame/100,(s.end_frame+1)/100) for s in d.seg() if not s.word.startswith('<') and not s.word.startswith('[')]
        if len(segs)==len(words): W=[(disp[j],round(t+s[1],3),round(t+s[2],3)) for j,s in enumerate(segs)]
    except Exception as ex: print('align fail',id,ex)
    if not W:
        print('fallback',id); tot=sum(len(w)+1 for w in words);c=0;W=[]
        for w in disp: W.append((w,round(t+c/tot*len(a)/SR,3),round(t+(c+len(w)+1)/tot*len(a)/SR,3)));c+=len(w)+1
    meta.append(dict(id=id,text=txt,start=round(t,3),end=round(t+len(a)/SR,3),words=W))
    out+= [a,np.zeros(int(gap.get(id,.07)*SR))]; t+=len(a)/SR+int(gap.get(id,.07)*SR)/SR
sf.write('vo.wav',np.concatenate(out),SR); json.dump(dict(dur=round(t,3),lines=meta),open('timing.json','w'))
for m in meta: print(m['id'],m['start'],m['end'],m['text'][:50],[w[1] for w in m['words']])
print(t)
