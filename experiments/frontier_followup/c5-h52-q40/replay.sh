#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
sed '/^int main(/,$d' "$f/c5-h53-top34/p34.cpp" >"$d/prefix.hpp"
for s in "$f/c5-h53-top34/r34.cpp" upper13.cpp adj13.cpp;do
 g++ -std=c++17 -O3 -march=native -I"$d" -I"$f/c5-h55-k4-exterior32" "$s" -o "$d/$(basename "$s" .cpp)"
done
for e in 34 35 36;do "$d/r34" "$e" >>"$d/cores" 2>>"$d/degrees";done
"$d/upper13" <"$d/cores" >"$d/charts" 2>"$d/log"
"$d/adj13" <"$d/charts" >"$d/masks" 2>>"$d/log"
sed 's/ *$//' "$d/charts" | diff -u CHARTS.txt -
sed 's/ *$//' "$d/masks" | diff -u MASKS.txt -
diff -u COUNTS.txt "$d/log"
