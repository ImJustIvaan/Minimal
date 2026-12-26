#!/usr/bin/env bash
# Re-render the vertical 9:16 version -> video/minimal-intro-9x16.mp4 (1080x1920, 30 fps)
set -euo pipefail
cd "$(dirname "$0")"
FPS=30; DUR=65; N=$(python3 -c "print(int($DUR*$FPS))")
FR=$(mktemp -d)
for i in 0 1 2 3; do SCENE=scene-vertical.html W=1080 H=1920 node render.js "$FR" $((i*N/4)) $(((i+1)*N/4)) $FPS & done; wait
ffmpeg -y -v error -framerate $FPS -i "$FR/f%05d.jpg" \
  -ss 0 -t $DUR -i audio/Earth_holizna_CC0.mp3 \
  -af "afade=t=in:st=0:d=1.5,afade=t=out:st=$(python3 -c "print($DUR-4)"):d=4,loudnorm=I=-20:TP=-2:LRA=7,aresample=48000" \
  -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -profile:v high -r $FPS -movflags +faststart \
  -c:a aac -b:a 192k -ar 48000 -ac 2 -shortest minimal-intro-9x16.mp4
rm -rf "$FR"
