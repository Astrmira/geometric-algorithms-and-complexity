#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
for x in cp32 ex32 gf;do
 g++ -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$x.cpp" -o "$d/$x"
done
cat negatives.txt "$f/c5-h55-linking-cap/REPS.txt" >"$d/probe"
"$d/gf" base <"$d/probe" >"$d/results"
python3 -B - "$f/c5-h55-linking-cap" "$d/probe" "$d/results" >"$d/out" <<'PY'
import sys
sys.path.insert(0,sys.argv[1])
from link import consistent
a=[int(consistent(list(map(int,s.split()[1:])))) for s in open(sys.argv[2])]
b=list(map(int,open(sys.argv[3])))
assert a==b and set(a)=={0,1}
print("controls",len(a),sum(a))
PY
"$d/cp32" >"$d/rosters" 2>>"$d/out"
"$d/ex32" 33 <"$d/rosters" >"$d/e33" 2>"$d/progress"
tail -1 "$d/e33" >>"$d/out"
"$d/gf" <"$d/e33" >"$d/left33" 2>>"$d/out"
test ! -s "$d/left33"
sed 's/ *$//' "$d/out" | diff -u COUNTS.txt -
