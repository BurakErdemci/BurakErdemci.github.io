#!/bin/sh
# Source is read-only. Supply the folder with the owner's 26 Dec in-engine captures.
set -eu
cd "$(dirname "$0")/.."
src="${1:-../malzeme-gamachine/vesper}"
mkdir -p shots/r18
# Out of the white skylight, umbrellas, the whole city (A2). The zip wire past the lit clock (A1). The sunrise flight (B1).
# Night: a curve that opens the middle tones and leaves black black; a plain gamma turned the roofs grey.
night="hqdn3d=1.5:1.5:5:5,curves=all='0/0 0.05/0.055 0.18/0.225 0.42/0.55 0.75/0.86 1/1',eq=saturation=1.1"
# The film comes back to NIGHT_AGAIN (src/world/screen.ts) after the sunrise, not to the white glass: keep a keyframe there.
cut() { ffmpeg -nostdin -loglevel error -y -threads 3 -ss 0 -t 4.8 -i "$src/a2_skylight_to_city.mp4" \
  -threads 3 -ss 2.3 -t 3 -i "$src/a1_roof_run_zipline.mp4" \
  -threads 3 -ss 0.95 -t 4.6 -i "$src/b1_sunrise_flight.mp4" -filter_complex_threads 3 \
  -filter_complex "[0:v]fps=30,scale=1600:900:flags=lanczos,$night,setsar=1[a];[1:v]fps=30,scale=1600:900:flags=lanczos,$night,setsar=1[b];[2:v]fps=30,scale=1600:900:flags=lanczos,setsar=1[c];[a][b][c]concat=n=3:v=1:a=0" \
  -an -pix_fmt yuv420p -colorspace bt709 -color_trc bt709 -color_primaries bt709 -c:v libx264 -preset veryslow -threads 4 \
  -b:v 1400k -maxrate 3400k -bufsize 5200k -aq-mode 3 -g 90 -force_key_frames 3.2,4.8,7.8 -passlogfile shots/r18/pass "$@"; }
cut -pass 1 -f null /dev/null
cut -pass 2 -movflags +faststart public/media/vesper.mp4
rm -f shots/r18/pass*
cwebp -quiet -preset photo -resize 1920 1080 -sharp_yuv -q 88 "$src/b1_still.png" -o public/stills/vesper.webp
# Separate 4.3 replays. Stop before the approvals. Preserve the full 3:2 application.
ffmpeg -nostdin -loglevel error -y -threads 2 -ss 7.5 -t 6.18 -i "$src/c1_gamachine_chat_to_crew.mp4" \
  -threads 2 -ss 10.25 -t 2.5 -i "$src/c2_gamachine_crew_plays_game.mp4" -filter_complex_threads 2 \
  -filter_complex "[0:v][1:v]concat=n=2:v=1:a=0,fps=24,scale=1080:720:flags=lanczos,pad=1280:720:100:0:color=0x141826,setsar=1" \
  -an -c:v libx264 -threads 3 -pix_fmt yuv420p -crf 16 -g 48 -movflags +faststart public/media/crew-replay.mp4
ffmpeg -nostdin -loglevel error -y -ss 3.9 -i public/media/crew-replay.mp4 -frames:v 1 shots/r18/replay-poster.png
cwebp -quiet -sharp_yuv -q 90 shots/r18/replay-poster.png -o public/stills/crew-replay.webp
