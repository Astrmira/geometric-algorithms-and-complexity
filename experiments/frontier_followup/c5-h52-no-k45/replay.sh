#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
sed -e '/^bool iso(/,/^L tag(/c#include "color.hpp"' -e '/^ init(17);/d' -e 's/if(!caps(g,16))continue;cs\[4\]++;/cs[4]++;/' "$f/c5-h54-tight33/gf.cpp" >"$d/post.cpp"
! grep -F 'caps(g,16)' "$d/post.cpp" || exit 1
for s in bic45.cpp "$d/post.cpp";do
 g++ -I. -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$s" -o "$d/$(basename "$s" .cpp)"
done
for a in "1 1 14" "1 1 15" "1 0 15" "0 1 14" "0 1 15" "0 0 15"; do
 "$d/bic45" $a >>"$d/full" 2>>"$d/log"
done
"$d/post" <"$d/full" >"$d/left" 2>>"$d/log"
test ! -s "$d/left"
sed -e '/^step /d' -e 's/ *$//' "$d/log" | diff -u COUNTS.txt -
