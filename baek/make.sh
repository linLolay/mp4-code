#!/bin/bash
cd "$(dirname "$0")" && node render.js && python3 sound.py && ffmpeg -v error -y -i silent.mp4 -i sound.wav -c:v copy -af loudnorm=I=-14:TP=-1.5 -ar 44100 -c:a aac -b:a 192k -movflags +faststart baek.mp4 && rm -f silent.mp4 sound.wav
