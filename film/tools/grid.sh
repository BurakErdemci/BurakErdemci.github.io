#!/bin/sh
# grid.sh <out> <cols> <width> files... : quick side-by-side of finished frames
out=$1; cols=$2; w=$3; shift 3; d=$(mktemp -d); i=0
for f in "$@"; do ln -s "$f" "$d/$(printf %03d $i).png"; i=$((i+1)); done
ffmpeg -v error -y -i "$d/%03d.png" -vf "scale=$w:-1,tile=${cols}x$(( (i+cols-1)/cols )):padding=6:color=0x19E3FF" -frames:v 1 "$out"; rm "$d"/*.png; rmdir "$d"
