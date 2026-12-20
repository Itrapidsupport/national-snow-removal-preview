#!/usr/bin/env bash
# NSR brand film (NK, 2026-12-20, 848x480) -> home hero loop + full film for the lightbox + poster.
# Loop = streetlight shot (0.2-3.05s) + plow footage (9.42-15.58s), cropped to x>=336 and inside the letterbox so no burned-in text
# (the 4:17 AM title, logo and "24/7 Winter Standby" all sit in the left quarter), slowed to 0.85x.
# No AI upscaler installed locally -> lanczos upscale + mild unsharp + fine temporal grain to hide softness.
set -euo pipefail
FF=${FF:-/Users/jessica/.hermes/tools/ffmpeg-9.0.1-darwin-arm64/ffmpeg}
APP="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$APP/../harvest/video/nsr-brand-film-nk-20261220.mp4"
OUT="$APP/public/video"; IMG="$APP/public/img"; TMP="${TMPDIR:-/tmp}/nsr-film"; mkdir -p "$OUT" "$TMP"

# 1) master loop, 640x480 crop, lossless-ish intermediate
"$FF" -hide_banner -loglevel error -y -i "$SRC" -filter_complex "\
[0:v]trim=0.2:3.05,setpts=PTS-STARTPTS[a];[0:v]trim=9.42:15.58,setpts=PTS-STARTPTS[b];\
[a][b]concat=n=2:v=1:a=0,crop=512:384:336:48,setpts=PTS/0.85,fps=24[v]" -map "[v]" -an -c:v libx264 -crf 8 -preset fast "$TMP/loop-master.mp4"

grade="eq=contrast=1.04:saturation=0.92"
up() { echo "scale=$1:$2:flags=lanczos,$grade,unsharp=5:5:0.55:5:5:0,noise=alls=5:allf=t,format=yuv420p"; }

# 2) desktop 1600x1200, mobile 960x720: H.264 MP4 (faststart) + AV1 WebM
"$FF" -hide_banner -loglevel error -y -i "$TMP/loop-master.mp4" -vf "$(up 1600 1200)" -c:v libx264 -profile:v high -preset slow -crf 25 -maxrate 4M -bufsize 8M -movflags +faststart -an "$OUT/hero-1200.mp4"
"$FF" -hide_banner -loglevel error -y -i "$TMP/loop-master.mp4" -vf "$(up 960 720)" -c:v libx264 -profile:v high -preset slow -crf 26 -maxrate 1.8M -bufsize 3.6M -movflags +faststart -an "$OUT/hero-720.mp4"
"$FF" -hide_banner -loglevel error -y -i "$TMP/loop-master.mp4" -vf "$(up 1600 1200)" -c:v libsvtav1 -crf 38 -preset 6 -an "$OUT/hero-1200.webm"
"$FF" -hide_banner -loglevel error -y -i "$TMP/loop-master.mp4" -vf "$(up 960 720)" -c:v libsvtav1 -crf 40 -preset 6 -an "$OUT/hero-720.webm"

# 3) poster = first frame of the plow shot (what the loop shows most), same grade, AVIF + WebP
"$FF" -hide_banner -loglevel error -y -ss 3.6 -i "$TMP/loop-master.mp4" -frames:v 1 -vf "scale=1600:1200:flags=lanczos,$grade,unsharp=5:5:0.55:5:5:0" "$TMP/poster.png"
python3 - "$TMP/poster.png" "$IMG" <<'EOF'
import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert('RGB')
for w in (640, 960, 1280, 1600):
    r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    r.save(f'{sys.argv[2]}/film-poster-{w}.webp', 'WEBP', quality=72, method=5)
    r.save(f'{sys.argv[2]}/film-poster-{w}.avif', 'AVIF', quality=52, speed=6)
EOF

# 4) full film with sound for the lightbox (original is 480p; re-encode for faststart + size)
"$FF" -hide_banner -loglevel error -y -i "$SRC" -c:v libx264 -profile:v high -preset slow -crf 23 -movflags +faststart -c:a aac -b:a 96k "$OUT/nsr-film-480.mp4"
"$FF" -hide_banner -loglevel error -y -ss 1.0 -i "$SRC" -frames:v 1 "$TMP/film-cover.png"
ls -la "$OUT"
