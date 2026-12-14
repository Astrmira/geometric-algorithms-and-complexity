#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}; p=${FIRST:-$f/c5-h52-q36-e32-degree4-at-most4}
d=$(mktemp -d); trap 'rm -rf "$d"' EXIT
cmp profiles.hpp /dev/stdin <<EOF
$(python3 -B profiles.py)
EOF
sed -e '/^bool iso(/,/^L tag(/c#include "color.hpp"' -e '/^ init(17);/d' -e 's/if(!caps(g,16))continue;cs\[4\]++;/cs[4]++;/' "$f/c5-h54-tight33/gf.cpp" >"$d/post.cpp"
! grep -F 'caps(g,16)' "$d/post.cpp" || exit 1
for src in "$p/r28.cpp" lean.cpp "$d/post.cpp" "$f/c5-h56-four-packing-star/cell.cpp";do
 g++ -std=c++17 -O3 -march=native -I"$p" -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$src" -o "$d/$(basename "$src" .cpp)"
done
"$d/r28" >"$d/all" 2>"$d/strata"
lo=${LO:-1}; hi=${HI:-15}
"$d/lean" "$lo" "$hi" <"$d/all" >"$d/full" 2>"$d/log"
"$d/post" <"$d/full" >"$d/left" 2>>"$d/log"
test ! -s "$d/left"
sed -e '/^step /d' -e 's/ *$//' "$d/log"
