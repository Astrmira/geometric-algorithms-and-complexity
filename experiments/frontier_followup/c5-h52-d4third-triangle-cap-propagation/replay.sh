#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}; p=${FIRST:-$f/c5-h52-q36-e32-degree4-at-most4}
ref=${PARITY:-$f/c5-h52-q36-e32-d4third-survivor/parity.py}
g=${GRAPH:-$f/c5-h52-q36-e32-d4third-cell/graphs.txt}
d=$(mktemp -d); trap 'rm -rf "$d"' EXIT
sed -e '/^bool iso(/,/^L tag(/c#include "color.hpp"' -e '/^ init(17);/d' -e 's/if(!caps(g,16))continue;cs\[4\]++;/cs[4]++;/' "$f/c5-h54-tight33/gf.cpp" >"$d/post.cpp"
sed '/^  cout<<"SURVIVOR"/c\  for(int i=0;i<16;i++)for(int j=0;j<i;j++)for(int s=F[i][j];s;s\&=s-1)cout<<((1<<i)|(1<<j)|(s\&-s))<<" ";cout<<endl;' "$d/post.cpp" >"$d/export.cpp"
for s in "$d/export.cpp" "$f/c5-h56-four-packing-star/cell.cpp";do
 g++ -std=c++17 -O3 -I"$p" -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$s" -o "$d/$(basename "$s" .cpp)"
done
head -1 "$g" >"$d/graph"
"$d/export" <"$d/graph" >"$d/forced" 2>"$d/cnt"
"$d/cell" <"$d/graph" >"$d/cells"
sed -e 's/ *$//' "$d/cnt"
sed 's/i+16)/i)/' "$f/c5-h52-binary-split/split.py" >"$d/split.py"
python3 -B prove.py "$d/split.py" "$ref" "$d/graph" "$d/forced" "$d/cells"
