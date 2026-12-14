#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
sed -e '/^bool iso(/,/^L tag(/c#include "color.hpp"' -e '/^ init(17);/d' -e 's/if(!caps(g,16))continue;cs\[4\]++;/cs[4]++;/' "$f/c5-h54-tight33/gf.cpp" >"$d/post.cpp"
! grep -F 'caps(g,16)' "$d/post.cpp" || exit 1
for s in rn52.cpp en52.cpp "$d/post.cpp";do
 g++ -I. -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$s" -o "$d/$(basename "$s" .cpp)"
done
"$d/rn52" >"$d/cores" 2>"$d/log"
"$d/en52" <"$d/cores" >"$d/full" 2>>"$d/log"
"$d/post" <"$d/full" >"$d/left" 2>>"$d/log"
diff -u SURVIVOR.txt "$d/left"
sed '/^  cout<<"SURVIVOR"/c\  for(int i=0;i<16;i++)for(int j=0;j<i;j++)for(int s=F[i][j];s;s\&=s-1)cout<<((1<<i)|(1<<j)|(s\&-s))<<" ";cout<<endl;' "$d/post.cpp" >"$d/export.cpp"
g++ -I. -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$d/export.cpp" -o "$d/export"
"$d/export" <"$d/left" >"$d/forced" 2>>"$d/log"
python3 -B cell.py "$d/left" "$d/forced" >>"$d/log"
sed -e '/^step /d' -e 's/ *$//' "$d/log" | diff -u COUNTS.txt -
