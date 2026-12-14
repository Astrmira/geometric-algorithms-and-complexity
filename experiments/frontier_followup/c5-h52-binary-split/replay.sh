#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
sed -e '/^bool iso(/,/^L tag(/c#include "color.hpp"' -e '/^ init(17);/d' -e 's/if(!caps(g,16))continue;cs\[4\]++;/cs[4]++;/' "$f/c5-h54-tight33/gf.cpp" >"$d/post.cpp"
! grep -F 'caps(g,16)' "$d/post.cpp" || exit 1
for s in "$f/c5-h56-four-packing-star/cell.cpp" "$d/post.cpp";do
 g++ -I. -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$s" -o "$d/$(basename "$s" .cpp)"
done
sed -n '17,19p' "$f/c5-h52-q37-e34/SURVIVORS.txt" >"$d/full"
test "$(wc -l <"$d/full")" = 3
"$d/post" <"$d/full" >"$d/left" 2>"$d/log"
diff -u "$d/full" "$d/left"
sed '/^  cout<<"SURVIVOR"/c\  for(int i=0;i<16;i++)for(int j=0;j<i;j++)for(int s=F[i][j];s;s\&=s-1)cout<<((1<<i)|(1<<j)|(s\&-s))<<" ";cout<<endl;' "$d/post.cpp" >"$d/export.cpp"
g++ -I. -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$d/export.cpp" -o "$d/export"
"$d/export" <"$d/left" >"$d/forced" 2>>"$d/log"
"$d/cell" <"$d/left" >"$d/cells"
python3 -B split.py "$d/left" "$d/forced" "$d/cells" >>"$d/log"
sed -e '/^step /d' -e 's/ *$//' "$d/log" | diff -u COUNTS.txt -
