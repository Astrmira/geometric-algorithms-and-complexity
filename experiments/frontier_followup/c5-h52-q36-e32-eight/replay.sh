#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
f=$(cd "$f" && pwd)
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
sed -e '/^bool iso(/,/^L tag(/c#include "color.hpp"' -e '/^ init(17);/d' -e 's/if(!caps(g,16))continue;cs\[4\]++;/cs[4]++;/' "$f/c5-h54-tight33/gf.cpp" >"$d/post.cpp"
! grep -F 'caps(g,16)' "$d/post.cpp" || exit 1
c(){ g++ -I. -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$@"; }
for k in 17 18 19;do
 c -DE8=$k r8.cpp -o "$d/core"
 "$d/core" >"$d/core8$k" 2>>"$d/log"
done
c r19.cpp -o "$d/r19"
c "$d/post.cpp" -o "$d/post"
c "$f/c5-h56-four-packing-star/cell.cpp" -o "$d/cell"
sed 's/==65/==68/' "$f/c5-h55-linking-cap/star2.py" >"$d/star.py"
(cd "$d"; ./r19 <core819 >full 2>status; tail -1 status >>log; ./post <full >left 2>>log; ./cell <left >cells; python3 -B star.py left cells >>log)
diff -u REPS.txt "$d/left"
sed -e 's/ *$//' "$d/log"|diff -u COUNTS.txt -
