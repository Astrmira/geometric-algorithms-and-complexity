#!/bin/sh
set -eu
cd "$(dirname "$0")"
r=${1:-..}
base="$r/c7-grid-strong-net-compatibility"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
sh "$base/replay86.sh"
python3 -B - "$base" "$tmp" <<'PY'
from pathlib import Path
import sys,base64,gzip
src,out=map(Path,sys.argv[1:])
s=(src/'compatibility86.cpp').read_text()
assert s.count('if(!rem)return true;')==1
(out/'list.cpp').write_text(s.replace('if(!rem)return true;',r'if(!rem){for(auto i:known) cout<<i<<" ";cout<<"\n";return false;}'))
for name in ['cross','three-groups']:
 (out/name).write_bytes(gzip.decompress(base64.b64decode((src/(name+'.tsv.gz.b64')).read_bytes())))
PY
g++ -O3 -std=c++17 "$tmp/list.cpp" -o "$tmp/list"
"$tmp/list" "$r/c7-grid-strong-net-75/groups.txt" "$r/c7-grid-strong-net-75/centers.tsv" "$tmp/cross" 15 15 11 "$tmp/three-groups" >"$tmp/sol"
python3 -B verify.py "$r" "$tmp/sol"
