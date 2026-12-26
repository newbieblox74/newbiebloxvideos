import sys,base64,subprocess,os
from playwright.sync_api import sync_playwright
k=int(sys.argv[1]);N=int(sys.argv[2]);FPS=30;os.makedirs('seg',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files'])
    pg=b.new_page();pg.goto('file://'+__import__('os').getcwd()+'/page.html?w=1080');pg.wait_for_function('window.ready',timeout=120000)
    sh=pg.evaluate('shots')
    only=[int(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else range(len(sh))
    for i in only:
        if i%N!=k: continue
        out=f'seg/{i:02d}.mp4'
        if os.path.exists(out) and len(sys.argv)<=3: continue
        import math
        f0=math.ceil(sh[i][0]*FPS-1e-6);f1=math.ceil(sh[i][1]*FPS-1e-6)
        ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','14','-pix_fmt','yuv420p','-r','30','-threads','1',f'seg/t{i:02d}.mp4'],stdin=subprocess.PIPE)
        for f in range(f0,f1): ff.stdin.write(base64.b64decode(pg.evaluate(f'grab({f/FPS+1e-5},.93)')))
        ff.stdin.close()
        if ff.wait()==0: os.rename(f'seg/t{i:02d}.mp4',out);print(i,f1-f0,flush=True)
