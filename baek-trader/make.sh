#!/bin/bash
cd "$(dirname "$0")" || exit 1
node render.js & a=$!; python3 sound.py & b=$!
wait $a && wait $b && ffmpeg -v error -y -i silent.mp4 -i sound.wav -c:v copy -af loudnorm=I=-14:TP=-1.5 -ar 44100 -c:a aac -b:a 192k -movflags +faststart baek-trader.mp4 && rm -f silent.mp4 sound.wav
