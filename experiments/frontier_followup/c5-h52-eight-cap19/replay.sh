#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
f=$(cd "$f" && pwd)
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
s=$f/c5-h52-q36-e32-eight
sed -e '/^bool iso(/,/^L tag(/c#include "color.hpp"' -e '/^ init(17);/d' -e 's/if(!caps(g,16))continue;cs\[4\]++;/cs[4]++;/' "$f/c5-h54-tight33/gf.cpp" >"$d/post.cpp"
! grep -F 'caps(g,16)' "$d/post.cpp" || exit 1
c(){ g++ -I"$PWD" -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$@"; }
for k in 16 17 18 19 20;do
 c -DE8=$k "$s/r8.cpp" -o "$d/core"
 "$d/core" >"$d/core8$k" 2>>"$d/log"
done
sed -e 's/19,21,25,28,32,36,41,47/20,22,26,29,33,37,42,48/;s/max(0,5-pc/max(0,4-pc/;s/<11)return;/<10)return;/;s/int e=19/int e=20/;s/rec(A,0,19/rec(A,0,20/;s/19,18,17/20,19,18,17,16/;s/choose(0,33-s)/choose(0,32-s)/' "$s/r19.cpp" >"$d/r20.cpp"
c "$d/r20.cpp" -o "$d/r20"
c "$d/post.cpp" -o "$d/post"
c clsplit.cpp -o "$d/split"
(cd "$d"; ./r20 <core820 >full 2>status; tail -1 status >>log; ./post <full >left 2>>log; ./split <left >>log)
diff -u REPS.txt "$d/left"
sed -e '/^step /d' -e 's/ *$//' "$d/log"|diff -u COUNTS.txt -
