#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
sed -e '/^bool iso(/,/^L tag(/c#include "color.hpp"' -e '/^ init(17);/d' -e 's/if(!caps(g,16))continue;cs\[4\]++;/cs[4]++;/' "$f/c5-h54-tight33/gf.cpp" >"$d/post.cpp"
! grep -F 'caps(g,16)' "$d/post.cpp" || exit 1
p=${FIRST:-$f/c5-h52-q36-e32-degree4-at-most4}
sed 's/best=score(core,4095);assert(best!=~0ULL);/best=5*pw[4]-1;assert(score(core,4095)<=best);/' "$p/fast.cpp" >"$d/alt.cpp"
grep -q 'best=5\*pw\[4\]-1' "$d/alt.cpp"
for s in "$p/r28.cpp" "$p/grow.cpp" "$d/alt.cpp" "$f/c5-h56-four-packing-star/cell.cpp" "$d/post.cpp";do
 g++ -I"$p" -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$s" -o "$d/$(basename "$s" .cpp)"
done
"$d/r28" >"$d/all" 2>"$d/strata"
python3 -c 'import sys;print("".join(y for y in sys.stdin if sum(int(z).bit_count()==4 for z in y.split())==5),end="")' <"$d/all" >"$d/t"
wc -l <"$d/t" >"$d/log"
for n in 3 2;do "$d/grow" "$n" <"$d/t" >>"$d/cores" 2>>"$d/log";done
"$d/alt" <"$d/cores" >"$d/full" 2>>"$d/log"
"$d/post" <"$d/full" >"$d/left" 2>>"$d/log"
if test -s "$d/left";then
diff -u SURVIVORS.txt "$d/left"
sed '/^  cout<<"SURVIVOR"/c\  for(int i=0;i<16;i++)for(int j=0;j<i;j++)for(int s=F[i][j];s;s\&=s-1)cout<<((1<<i)|(1<<j)|(s\&-s))<<" ";cout<<endl;' "$d/post.cpp" >"$d/export.cpp"
g++ -I"$p" -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$d/export.cpp" -o "$d/export"
"$d/export" <"$d/left" >"$d/forced" 2>>"$d/log"
"$d/cell" <"$d/left" >"$d/cells"
sed 's/i+16)/i)/' "$f/c5-h52-binary-split/split.py" >"$d/split.py"
python3 -B "$d/split.py" "$d/left" "$d/forced" "$d/cells" >>"$d/log"
else test ! -s SURVIVORS.txt;fi
sed -e '/^step /d' -e 's/ *$//' "$d/log" | diff -u COUNTS.txt -
