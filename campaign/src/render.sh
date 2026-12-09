#!/usr/bin/env bash
# Exports every campaign HTML file with headless Chrome.
#   flyers -> 2160x2700 PNG (4:5 social) + A5 print PDF with 3 mm bleed
#   ads    -> 2x JPEG (q90) at 1:1 (2160x2160) and 9:16 (2160x3840)
set -euo pipefail
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
DIR="$(cd "$(dirname "$0")/.." && pwd)"
PROFILE="$(mktemp -d)"
trap 'rm -rf "$PROFILE"' EXIT
chrome() { "$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-first-run \
  --user-data-dir="$PROFILE" --allow-file-access-from-files --virtual-time-budget=15000 "$@" 2>/dev/null; }

for f in "$DIR"/flyers/*.html; do
  base="${f%.html}"
  chrome --force-device-scale-factor=2 --window-size=1080,1350 --screenshot="$base.png" "file://$f"
  chrome --no-pdf-header-footer --print-to-pdf="$base-A5-print.pdf" "file://$f?print"
  echo "flyer: $(basename "$base")"
done

for f in "$DIR"/ads/*.html; do
  base="${f%.html}"
  case "$f" in *-9x16.html) size=1080,1920 ;; *) size=1080,1080 ;; esac
  chrome --force-device-scale-factor=2 --window-size="$size" --screenshot="$base.png" "file://$f"
  sips -s format jpeg -s formatOptions 90 "$base.png" --out "$base.jpg" >/dev/null && rm "$base.png"
  echo "ad: $(basename "$base")"
done
