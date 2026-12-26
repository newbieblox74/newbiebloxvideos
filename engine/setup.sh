#!/bin/bash
# Prepares a fresh machine. Run from the engine folder.
set -e
pip install --break-system-packages -q kokoro-onnx soundfile pocketsphinx scipy opencv-python-headless playwright
npm init -y >/dev/null; npm i --silent three@0.170 esbuild
mkdir -p models
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s models/$f ] || curl -sSL -o models/$f https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f; done
echo ready
