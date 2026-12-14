#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
sed -e '/^bool iso(/,/^L tag(/c#include "color.hpp"' -e '/^ init(17);/d' -e 's/if(!caps(g,16))continue;cs\[4\]++;/cs[4]++;/' "$f/c5-h54-tight33/gf.cpp" >"$d/post.cpp"
! grep -F 'caps(g,16)' "$d/post.cpp" || exit 1
sed 's/==25/==26/;s/0,9,30/0,9,32/' "$f/c5-h52-q36-e32-low/r10.cpp" >"$d/r26.cpp"
sed 's/N=10/N=9/;s/==25/==23/;s/0,9,30/0,8,28/' "$f/c5-h52-q36-e32-low/r10.cpp" >"$d/r23.cpp"
for s in "$d/r26.cpp" "$d/r23.cpp" x23.cpp "$d/post.cpp";do
 g++ -I. -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$s" -o "$d/$(basename "$s" .cpp)"
done
"$d/r26" >"$d/ten" 2>"$d/log"
"$d/r23" >"$d/nine" 2>>"$d/log"
cat "$d/ten" "$d/nine" | sed 's/ *$//' | diff -u CORES.txt -
"$d/x23" <"$d/nine" >"$d/full" 2>>"$d/log"
"$d/post" <"$d/full" >"$d/left" 2>>"$d/log"
test ! -s "$d/left"
sed -e '/^step /d' -e 's/ *$//' "$d/log" | diff -u COUNTS.txt -
