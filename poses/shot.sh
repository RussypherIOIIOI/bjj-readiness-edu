#!/bin/bash
# Render a contact sheet of technique frames with headless Chrome.
# usage: ./shot.sh <ids comma separated> <out.png> [height] [query, e.g. small&inset=0]
# Needs Chrome or Chromium on PATH as google-chrome (set CHROME=... to override).
CHROME=${CHROME:-google-chrome}
H=${3:-1400}
DIR="$(cd "$(dirname "$0")" && pwd)"
timeout 120 "$CHROME" --headless=new --no-sandbox --enable-unsafe-swiftshader --use-angle=swiftshader --hide-scrollbars \
  --window-size=1580,$H --virtual-time-budget=8000 --screenshot="$2" "file://$DIR/sheet.html?$4#$1" 2>/dev/null
