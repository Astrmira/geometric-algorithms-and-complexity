#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
p=$f/c5-h52-q36-e32-low
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
sed -e '/^bool iso(/,/^L tag(/c#include "color.hpp"' -e '/^ init(17);/d' -e 's/if(!caps(g,16))continue;cs\[4\]++;/cs[4]++;/' "$f/c5-h54-tight33/gf.cpp" >"$d/post.cpp"
! grep -F 'caps(g,16)' "$d/post.cpp" || exit 1
for s in "$p/r10.cpp" probe.cpp order.cpp "$d/post.cpp";do
 g++ -I. -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" -I"$p" "$s" -o "$d/$(basename "$s" .cpp)"
done
"$d/probe" >"$d/log"
"$d/r10" >"$d/all" 2>"$d/strata"
python3 -c 'import sys;print("".join(s for s in sys.stdin if min(int(x).bit_count() for x in s.split())>=4),end="")'<"$d/all" >"$d/cores"
test "$(wc -l <"$d/cores")" -eq 109
for chunk in 1,25 26,101 102,109;do
 sed -n "${chunk}p" "$d/cores" | "$d/order" >>"$d/full" 2>>"$d/log"
done
"$d/post" <"$d/full" >"$d/left" 2>>"$d/log"
test ! -s "$d/left"
sed -e '/^step /d' -e 's/ *$//' "$d/log" |diff -u COUNTS.txt -
