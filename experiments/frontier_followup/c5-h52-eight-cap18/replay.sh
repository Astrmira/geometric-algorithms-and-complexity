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
for k in 16 17 18 19;do
 c -DE8=$k "$s/r8.cpp" -o "$d/core"
 "$d/core" >"$d/core8$k" 2>>"$d/log"
done
sed -e 's/19,21,25,28,32,36,41,47/19,22,26,29,33,37,42,48/;s/max(0,5-pc/max(0,4-pc/;s/<11)return;/<10)return;/;s/19,18,17/19,18,17,16/;s/2\*(8-k)/2*(8-k)+(k<8)/;s/min(2,rem)/min(3,rem)/;s/pc(m)<=2/pc(m)<=3/;s/\[37\]/[64]/;s/for(int m:rows)/assert(rows.size()<=64);for(int m:rows)/;s/if(k<8)/if(count(deg,deg+k,3)>1)return; if(k<8)/' "$s/r19.cpp" >"$d/r20.cpp"
c "$d/r20.cpp" -o "$d/r20"
c "$d/post.cpp" -o "$d/post"
c "$f/c5-h52-eight-cap19/clsplit.cpp" -o "$d/split"
(cd "$d"; ./r20 <core819 >full 2>status; tail -1 status >>log; ./post <full >left 2>>log; ./split <left >>log)
(cd "$d"; mkdir extra;cd extra
python3 - <<'PY' >core816
for i in range(7):
    a=[0]*8
    for p,q in [(0,1),(0,2),(0,3),(1,2),(1,3),(2,3),(4,5),(4,6),(5,6),(4,0),(4,1),(5,0),(5,1),(6,2),(6,3),(7,i)]:
        a[p]|=1<<q
        a[q]|=1<<p
    print(*a)
PY
../r20 <../core819 >raw 2>trace
test ! -s raw
tail -1 trace >>../log)
diff -u REPS.txt "$d/left"
sed -e '/^step /d' -e 's/ *$//' "$d/log"|diff -u COUNTS.txt -
