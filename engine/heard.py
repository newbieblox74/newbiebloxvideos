# rough check: what does a speech recogniser hear?
import soundfile as sf,numpy as np,json
from pocketsphinx import Decoder
a,sr=sf.read('vo.wav');t=json.load(open('timing.json'))
for l in t['lines']:
    d=Decoder(samprate=16000,loglevel='FATAL');s=a[int(l['start']*sr):int(l['end']*sr)];x=np.interp(np.arange(0,len(s),1.5),np.arange(len(s)),s)
    d.start_utt();d.process_raw(np.zeros(3000,np.int16).tobytes()+(x*30000).astype(np.int16).tobytes(),full_utt=True);d.end_utt();print(l['id'],l['text'],'|',d.hyp().hypstr if d.hyp() else '')
