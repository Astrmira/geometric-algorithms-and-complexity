#!/bin/sh
set -eu
cd "$(dirname "$0")"
python3 -B verify.py | diff -u CHECK.txt -
d=$(mktemp -d ./.c7verify.XXXXXXXX)
trap 'rm -rf "$d"' EXIT
python3 -B - "$d" <<'PY'
import base64,gzip,sys
from pathlib import Path
Path(sys.argv[1],'cross.tsv').write_bytes(gzip.decompress(base64.b64decode(Path('cross.tsv.gz.b64').read_bytes())))
PY
g++ -O3 -std=c++17 compatibility85.cpp -o "$d/verify"
"$d/verify" ../c7-grid-strong-net-75/groups.txt ../c7-grid-strong-net-75/centers.tsv "$d/cross.tsv" 10 12 8 | diff -u BOUND85.txt -
