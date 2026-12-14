#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=$(CDPATH= cd -- "${FRONTIER:-..}" && pwd)
prior="$f/c5-h52-q36-e32-d4third-complete"
base="$f/c5-h52-q36-e32-degree4-at-most4"
w=$(mktemp -d)
trap 'rm -rf "$w"' EXIT
build(){
 g++ -std=c++17 -O3 -march=native -I"$prior" -I"$base" -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$1" -o "$2"
}
python3 -B make.py "$prior/screened.cpp" "$w/top.cpp"
build "$base/r28.cpp" "$w/core-enum"
build "$w/top.cpp" "$w/prefix-enum"
"$w/core-enum" > "$w/cores" 2> "$w/core-types"
python3 -B - "$w/cores" <<'PY'
from pathlib import Path
import sys
d=[]
for s in Path(sys.argv[1]).read_text().splitlines():
 v=tuple(sorted(map(int.bit_count,map(int,s.split())),reverse=True))
 if v.count(4)==3:d.append(v)
a=(8,6,5,5,5,5,5,5,4,4,4)
b=(7,7,5,5,5,5,5,5,4,4,4)
assert d[:106]==[a]*25+[b]*81
assert all(v<b for v in d[106:])
PY
"$w/prefix-enum" 1 106 prefilter < "$w/cores" > "$w/prefilter" 2>/dev/null
awk '{n++;if($2>0)a++;if($3==-1)f++;c+=$2} END{print n+0,f+0,n-f-a,a+0,c+0}' "$w/prefilter" | diff - PREFILTER.txt
if [ "${PREFILTER:-0}" = 1 ]; then cat PREFILTER.txt; exit 0; fi
export SHARD_ROOT="$w"
xargs -P "${JOBS:-3}" -n 2 sh -c '
 set -eu
 d=$SHARD_ROOT; lo=$1; hi=$2
 "$d/prefix-enum" "$lo" "$hi" < "$d/cores" > "$d/$lo-$hi.labels" 2> "$d/$lo-$hi.log"
 ' shard < SHARDS.txt
while read -r lo hi; do
 test ! -s "$w/$lo-$hi.labels"
 tail -1 "$w/$lo-$hi.log" | sed 's/ *$//'
done < SHARDS.txt
