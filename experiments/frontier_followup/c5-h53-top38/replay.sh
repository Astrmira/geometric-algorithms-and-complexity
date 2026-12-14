#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
for s in r38 e38;do
 g++ -std=c++17 -O3 -march=native -I"$f/c5-h55-k4-exterior32" "$s.cpp" -o "$d/$s"
done
for q in 39 38;do
 "$d/r38" "$q" >"$d/cores" 2>>"$d/log"
 "$d/e38" "$q" <"$d/cores" >"$d/full" 2>"$d/progress"
 tail -1 "$d/full" >>"$d/log"
 sed '$d' "$d/full" >>"$d/post"
done
test ! -s "$d/post"
diff -u COUNTS.txt "$d/log"
