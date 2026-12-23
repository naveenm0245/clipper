#!/bin/bash
# Builds the programs the packaged app carries into desktop/build/tools, for macOS 14+ on Apple
# silicon. Homebrew's copies only run on the macOS version they were built on.
# Needs Xcode, git and cmake. Run once, or after changing a version or engine/native.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=$PWD/build/tools; ENGINE=$PWD/../engine
W=$(mktemp -d); trap 'rm -rf "$W"' EXIT
export MACOSX_DEPLOYMENT_TARGET=14.0
F="-arch arm64 -mmacosx-version-min=14.0"
mkdir -p "$OUT"; cd "$W"
git clone -q --depth 1 -b stable https://code.videolan.org/videolan/x264.git
git clone -q --depth 1 -b n8.1.1 https://github.com/FFmpeg/FFmpeg.git ffmpeg
git clone -q --depth 1 -b v1.9.6 https://github.com/ggml-org/whisper.cpp.git whisper
(cd x264 && ./configure --prefix="$W/deps" --enable-static --disable-cli --extra-cflags="$F" --extra-ldflags="$F" && make -j6 && make install)
(cd ffmpeg && PKG_CONFIG_PATH="$W/deps/lib/pkgconfig" ./configure --prefix="$W/ff" --enable-gpl --enable-libx264 \
  --disable-doc --disable-ffplay --disable-debug --disable-autodetect --enable-zlib --enable-videotoolbox --enable-audiotoolbox \
  --extra-cflags="$F -I$W/deps/include" --extra-ldflags="$F -L$W/deps/lib" && make -j6 && make install-progs)
cmake -S whisper -B wb -DCMAKE_BUILD_TYPE=Release -DBUILD_SHARED_LIBS=OFF -DCMAKE_OSX_DEPLOYMENT_TARGET=14.0 -DCMAKE_OSX_ARCHITECTURES=arm64 \
  -DGGML_NATIVE=OFF -DGGML_METAL_EMBED_LIBRARY=ON -DGGML_OPENMP=OFF -DWHISPER_BUILD_TESTS=OFF -DWHISPER_BUILD_SERVER=OFF
cmake --build wb --target whisper-cli -j 6
cp ff/bin/ffmpeg ff/bin/ffprobe wb/bin/whisper-cli "$OUT/"
for x in segment faces cutout; do swiftc -O -target arm64-apple-macos14.0 "$ENGINE/native/mac/$x.swift" -o "$OUT/$x"; done
ls -lh "$OUT"
