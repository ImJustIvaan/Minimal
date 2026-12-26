#!/usr/bin/env bash
# Re-render the Minimal intro video.  Needs: node + playwright (chromium), ffmpeg, Inter font installed.
# Usage: ./build.sh   ->  video/minimal-intro.mp4
set -euo pipefail
cd "$(dirname "$0")"
FPS=30; DUR=54.5; N=$(python3 -c "print(int($DUR*$FPS))")
FR=$(mktemp -d)
for i in 0 1 2 3; do node render.js "$FR" $((i*N/4)) $(((i+1)*N/4)) $FPS & done; wait
ffmpeg -y -v error -framerate $FPS -i "$FR/f%05d.jpg" \
  -ss 0 -t $DUR -i audio/Gymnopedie_No_1_Teknopazzo_CC0.ogg \
  -af "afade=t=in:st=0:d=2,afade=t=out:st=$(python3 -c "print($DUR-4)"):d=4,loudnorm=I=-20:TP=-2:LRA=7,aresample=48000" \
  -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -profile:v high -r $FPS -movflags +faststart \
  -c:a aac -b:a 192k -ar 48000 -ac 2 -shortest minimal-intro.mp4
rm -rf "$FR"
