#!/bin/sh
set -eu
cd "$(dirname "$0")"
sh replay85.sh
d=$(mktemp -d ./.c7three.XXXXXXXX)
trap 'rm -rf "$d"' EXIT
python3 -B verify86.py "$d/three.tsv"
python3 -B - "$d" <<'PY'
import base64,gzip,sys
from pathlib import Path
Path(sys.argv[1],'cross.tsv').write_bytes(gzip.decompress(base64.b64decode(Path('cross.tsv.gz.b64').read_bytes())))
PY
g++ -O3 -std=c++17 compatibility86.cpp -o "$d/verify"
"$d/verify" ../c7-grid-strong-net-75/groups.txt ../c7-grid-strong-net-75/centers.tsv "$d/cross.tsv" 13 14 10 "$d/three.tsv" | diff -u BOUND86.txt -
