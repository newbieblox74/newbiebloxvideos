import json
t=json.load(open('timing.json'));W=[(w,a,b,l['id']) for l in t['lines'] for w,a,b in l['words']]
f=lambda s:f"{int(s//3600)}:{int(s%3600//60):02d}:{s%60:05.2f}"
h="""[Script Info]
PlayResX: 1080
PlayResY: 1920
ScaledBorderAndShadow: yes
[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding
Style: C,Liberation Sans,98,&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,-1,0,0,0,100,100,0,0,1,6,4,5,0,0,0,1
[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
"""
o=[]
for i,(w,a,b,l) in enumerate(W):
    e=W[i+1][1] if i+1<len(W) else b+.3
    if e-b>.35: e=b+.3
    x=w if w in("I","I'm") else w.lower();red=x in('boom','lie') or (l=='z')
    c='\\c&H4848FF&' if red else ''
    o.append(f"Dialogue: 0,{f(a)},{f(e)},C,,0,0,0,,{{\\pos(540,1352){c}\\fscx86\\fscy86\\t(0,70,\\fscx100\\fscy100)}}{x}")
open('caps.ass','w').write(h+'\n'.join(o)+'\n')
