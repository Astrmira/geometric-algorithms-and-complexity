#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
sed -e '/^bool iso(/,/^L tag(/c#include "color.hpp"' -e '/^ init(17);/d' -e 's/if(!caps(g,16))continue;cs\[4\]++;/cs[4]++;/' "$f/c5-h54-tight33/gf.cpp" >"$d/post.cpp"
! grep -F 'caps(g,16)' "$d/post.cpp" || exit 1
for s in r12.cpp ex12.cpp "$d/post.cpp";do
 g++ -I. -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$s" -o "$d/$(basename "$s" .cpp)"
done
"$d/r12" >"$d/cores" 2>"$d/log"
"$d/ex12" <"$d/cores" >"$d/full" 2>"$d/progress"
tail -1 "$d/full" >>"$d/log"
"$d/post" <"$d/full" >"$d/left" 2>>"$d/log"
diff -u SURVIVORS.txt "$d/left"
g++ -std=c++17 -O3 -march=native -I"$f/c5-h55-k4-exterior32" "$f/c5-h56-four-packing-star/cell.cpp" -o "$d/cell"
"$d/cell" <"$d/left" >"$d/cells"
sed 's/len(ge)==66/len(ge)==67/' "$f/c5-h54-joint-unsplit-cell-link/starlink.py" >"$d/test.py"
python3 -B "$d/test.py" "$d/left" "$d/cells" >>"$d/log"
sed -e '/^step /d' -e 's/ *$//' "$d/log" | diff -u COUNTS.txt -
