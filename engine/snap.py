import sys,base64,time,asyncio
from playwright.sync_api import sync_playwright
import numpy as np,cv2
w=int(sys.argv[1]);out=sys.argv[2];ts=sys.argv[3]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files'])
    pg=b.new_page();pg.on('console',lambda m:print('LOG',m.text[:300]) if m.type=='error' else None);pg.on('pageerror',lambda e:print('ERR',str(e)[:600]))
    pg.goto('file://'+__import__('os').getcwd()+f'/page.html?w={w}');pg.wait_for_function('window.ready',timeout=120000)
    sh=pg.evaluate('shots')
    T=[a+(z-a)*f for a,z in sh for f in ([.5] if ts=='mid' else [.08,.92])] if ts in('mid','ends') else [float(x) for x in ts.split(',')]
    ims=[];t0=time.time()
    for t in T:
        im=cv2.imdecode(np.frombuffer(base64.b64decode(pg.evaluate(f'grab({t})')),np.uint8),1);[cv2.line(im,(0,int(im.shape[0]*q)),(im.shape[1],int(im.shape[0]*q)),(255,255,0),1) for q in(.678,.732)];cv2.putText(im,f'{t:.1f}',(4,22),0,.7,(0,255,0),2);ims.append(im)
    print('n',len(T),'s/frame',(time.time()-t0)/len(T),pg.evaluate('info()'))
    c=int(sys.argv[4]) if len(sys.argv)>4 else 8
    while len(ims)%c: ims.append(np.zeros_like(ims[0]))
    cv2.imwrite(out,np.vstack([np.hstack(ims[i:i+c]) for i in range(0,len(ims),c)]))
