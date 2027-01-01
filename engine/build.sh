#!/bin/bash
# After tts.py, caps.py, audio.py and a checked main.js: renders and joins the final video. Usage: build.sh out.mp4
set -e
npx esbuild main.js --bundle --outfile=bundle.js --log-level=error
[ -n "$JOIN" ] || { rm -rf seg; python3 render.py 0 2 & python3 render.py 1 2 & wait; }
for f in $(ls seg/[0-9]*.mp4); do echo "file '$f'"; done > l.txt
ffmpeg -y -loglevel error -f concat -i l.txt -i mix.wav -filter_complex "[0:v]eq=saturation=1.10:contrast=1.04:brightness=0.01,format=gbrp,split[a][b];[b]scale=270:480,gblur=sigma=9,scale=1080:1920[c];[a][c]blend=all_mode=screen:all_opacity=0.10,colorchannelmixer=rr=1.02:gg=0.972:bb=1.015,format=yuv444p,ass=caps.ass,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[v]" -map "[v]" -map 1:a -af loudnorm=I=-14:TP=-2.5,alimiter=limit=0.8:level=0 -ar 48000 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:v libx264 -preset veryfast -crf 20 -c:a aac -b:a 192k -movflags +faststart -shortest "$1"
ffprobe -v error -show_entries format=duration,size -of compact "$1"
