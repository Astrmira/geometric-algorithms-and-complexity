#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
sed -e '/^bool iso(/,/^L tag(/c#include "color.hpp"' -e '/^ init(17);/d' -e 's/if(!caps(g,16))continue;cs\[4\]++;/cs[4]++;/' "$f/c5-h54-tight33/gf.cpp" >"$d/post.cpp"
! grep -F 'caps(g,16)' "$d/post.cpp" || exit 1
for s in r28.cpp grow.cpp fast.cpp "$f/c5-h56-four-packing-star/cell.cpp" "$d/post.cpp";do
 g++ -I. -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$s" -o "$d/$(basename "$s" .cpp)"
done
"$d/r28" >"$d/all" 2>"$d/strata"
awk '$NF>0' "$d/strata" >"$d/log"
python3 -B ind.py <"$d/all" >>"$d/log"
for n in 6 5;do "$d/grow" "$n" <"$d/all" >>"$d/cores" 2>>"$d/log";done
"$d/fast" <"$d/cores" >"$d/full" 2>>"$d/log"
"$d/post" <"$d/full" >"$d/left" 2>>"$d/log"
test ! -s "$d/left"
sed -e '/^step /d' -e 's/ *$//' "$d/log" | diff -u COUNTS.txt -
