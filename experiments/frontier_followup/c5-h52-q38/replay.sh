#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
sed -e '/^bool iso(/,/^L tag(/c#include "color.hpp"' -e '/^ init(17);/d' -e 's/if(!caps(g,16))continue;cs\[4\]++;/cs[4]++;/' "$f/c5-h54-tight33/gf.cpp" >"$d/post.cpp"
! grep -F 'caps(g,16)' "$d/post.cpp" || exit 1
sed 's/loD=E-33/loD=E-35/;s/cerr<<type/if(!okcnt[N])return;cerr<<type/' "$f/c5-h53-top38/r38.cpp" >"$d/r39.cpp"
sed 's/53-left/52-left/;s/53-E/52-E/' "$f/c5-h53-top38/e38.cpp" >"$d/e39.cpp"
for s in "$d/r39.cpp" "$d/e39.cpp" "$f/c5-h56-four-packing-star/cell.cpp" "$d/post.cpp";do
 g++ -I. -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$s" -o "$d/$(basename "$s" .cpp)"
done
"$d/r39" 38 >"$d/cores" 2>"$d/log"
"$d/e39" 38 <"$d/cores" >"$d/full" 2>"$d/progress"
tail -1 "$d/full" >>"$d/log"
"$d/post" <"$d/full" >"$d/left" 2>>"$d/log"
diff -u SURVIVORS.txt "$d/left"
sed '/^  cout<<"SURVIVOR"/c\  for(int i=0;i<16;i++)for(int j=0;j<i;j++)for(int s=F[i][j];s;s\&=s-1)cout<<((1<<i)|(1<<j)|(s\&-s))<<" ";cout<<endl;' "$d/post.cpp" >"$d/export.cpp"
g++ -I. -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$d/export.cpp" -o "$d/export"
"$d/export" <"$d/left" >"$d/forced" 2>>"$d/log"
"$d/cell" <"$d/left" >"$d/cells"
python3 -B "$f/c5-h52-q37-max43/join.py" "$d/left" "$d/forced" "$d/cells" >>"$d/log"
sed 's/i+16)/i+113)/' "$f/c5-h52-binary-split/split.py" >"$d/split.py"
for a in left forced cells;do sed -n '114p' "$d/$a" >"$d/$a.hit";done
python3 -B "$d/split.py" "$d/left.hit" "$d/forced.hit" "$d/cells.hit" >>"$d/log"
sed -e '/^step /d' -e 's/ *$//' "$d/log" | diff -u COUNTS.txt -
