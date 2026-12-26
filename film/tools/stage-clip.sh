#!/bin/sh
# Rebuild public/media/gamachine-stage.mp4 from the clip: straighten the picture out of its printed frame,
# hold a clean frame over the dissolve, then append the part worth looping while the screen is held.
# stage-clip.sh <empty work dir>
set -e
root=$(cd "$(dirname "$0")/.." && pwd); w=$1; mkdir -p "$w/in" "$w/out"
ffmpeg -v error -y -i "$root/public/media/gamachine.mp4" -vf "perspective=x0=122:y0=88:x1=1147:y1=71:x2=133:y2=661:x3=1156:y3=643:interpolation=cubic,scale=1088:612:flags=lanczos" "$w/in/%03d.png"
n=0; put() { ln -sf "$w/in/$(printf %03d $(($1 + 1))).png" "$w/out/$(printf %03d $n).png"; n=$((n + 1)); }
clean() { case $1 in 137) echo 136;; 141|142|143) echo 144;; *) echo $1;; esac; }
i=0; while [ $i -lt 192 ]; do put $(clean $i); i=$((i + 1)); done
i=80; while [ $i -lt 192 ]; do case $i in 137|141|142|143) ;; *) put $i;; esac; i=$((i + 1)); done
ffmpeg -v error -y -framerate 24 -i "$w/out/%03d.png" -c:v libx264 -preset veryslow -crf 24 -g 6 -keyint_min 6 -sc_threshold 0 -bf 0 -pix_fmt yuv420p -movflags +faststart "$root/public/media/gamachine-stage.mp4"
echo "$n frames"
