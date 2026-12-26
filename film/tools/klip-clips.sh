#!/bin/sh
# Cut the short silent loops of the clips district out of the owner's full videos (ref/clips, not in git).
set -e
root=$(cd "$(dirname "$0")/.." && pwd); in="$root/ref/clips"; out="$root/public/districts/klip"
# Whole bars out of the passages the songs are cut from (tools/songs.py), so that picture and song can run together. Start and length
# of each stand in LOOPS (districts/clips/score.ts); the frame rate is whatever makes the file exactly that long.
# loop <source> <start> <seconds> <frames> <crf> <name>
loop() { ffmpeg -v error -y -ss "$2" -t "$3" -i "$in/$1.mp4" -an -vf "fps=$4/$3,scale=1280:-2:flags=lanczos" -frames:v "$4" -c:v libx264 -preset veryslow -crf "$5" -g "$4" -pix_fmt yuv420p -movflags +faststart "$out/$6.mp4"; }
# One bar: the two halves of the title rush together, hit, and are torn apart; the end is where it began.
loop merge-conflict 49.28 1.329 32 28 merge
# Two cuts of Her Sabah Bastan. In silence the picture the clip is remembered by: two hands on one wall.
ffmpeg -v error -y -ss 200 -t 8 -i "$in/her-sabah-bastan.mp4" -an -vf "fps=24,scale=1280:-2:flags=lanczos" -c:v libx264 -preset veryslow -crf 28 -g 60 -pix_fmt yuv420p -movflags +faststart "$out/sabah.mp4"
# With the song: four bars of the chorus, word by word, and every morning the right half is wiped clean.
loop her-sabah-bastan 62.477 7.496 180 28 sabah-song
# The patch notes are read, there is no beat to keep; a fifth of that stretch instead. His health is taken off by hand, he raises his arm,
# UNFAIR?! The second shot comes from a little later (98.73 s), without its printed frame.
ffmpeg -v error -y -ss 85.78 -t 2.76 -i "$in/vorathul-nerfed.mp4" -ss 98.73 -t 1.2 -i "$in/vorathul-nerfed.mp4" -an -filter_complex "[0:v]fps=95/3.95,scale=1280:720:flags=lanczos,setsar=1[a];[1:v]crop=1836:1032:42:24,fps=95/3.95,scale=1280:720:flags=lanczos,setsar=1[b];[a][b]concat=n=2" -frames:v 95 -c:v libx264 -preset veryslow -crf 29 -g 95 -pix_fmt yuv420p -movflags +faststart "$out/vorathul.mp4"
# You're Absolutely Wrong, twice on one screen: the inside of her window without the lyric under it, and the scream.
# Every picture used ends before 61.2 s: later frames carry the uncensored word.
wrong="$in/youre-absolutely-wrong.mp4"
ffmpeg -v error -y -ss 6.95 -t 1.4 -i "$wrong" -an -vf "crop=1180:702:288:189,fps=24,scale=640:-2:flags=lanczos" -c:v libx264 -preset veryslow -crf 27 -g 34 -pix_fmt yuv420p -movflags +faststart "$out/sweet.mp4"
ffmpeg -v error -y -ss 60.52 -t 0.6 -i "$wrong" -an -vf "crop=1342:798:192:98,setpts=1.8*PTS,fps=24,scale=640:-2:flags=lanczos" -c:v libx264 -preset veryslow -crf 29 -g 26 -pix_fmt yuv420p -movflags +faststart "$out/wrong.mp4"
