#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
sed -e '/^ init(17);/d' -e 's/if(!caps(g,16))continue;cs\[4\]++;/cs[4]++;/' "$f/c5-h54-tight33/gf.cpp" >"$d/post.cpp"
! grep -F 'caps(g,16)' "$d/post.cpp" || exit 1
sed 's/!cap12(g)||!force(g,16)/!force(g,16)/' "$f/c5-h53-incidence/scan.cpp" >"$d/scan.cpp"
! grep -F '!cap12(g)' "$d/scan.cpp" || exit 1
for s in scan post;do
 g++ -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$d/$s.cpp" -o "$d/$s"
done
"$d/scan" >"$d/full" 2>"$d/log"
"$d/post" <"$d/full" >"$d/left" 2>>"$d/log"
test ! -s "$d/left"
sed -e '/^step /d' -e 's/ *$//' "$d/log" | diff -u COUNTS.txt -
