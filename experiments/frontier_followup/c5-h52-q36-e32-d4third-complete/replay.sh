#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}; p=${FIRST:-$f/c5-h52-q36-e32-degree4-at-most4}
d=$(mktemp -d); trap 'rm -rf "$d"' EXIT
cmp profiles.hpp /dev/stdin <<EOF
$(python3 -B profiles.py)
EOF
sed -e '/^bool iso(/,/^L tag(/c#include "color.hpp"' -e '/^ init(17);/d' -e 's/if(!caps(g,16))continue;cs\[4\]++;/cs[4]++;/' "$f/c5-h54-tight33/gf.cpp" >"$d/post.cpp"
! grep -F 'caps(g,16)' "$d/post.cpp" || exit 1
build(){
 s=$1
 g++ -std=c++17 -O3 -march=native -I"$p" -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$s" -o "$d/$(basename "$s" .cpp)"
}
lo=${LO:-218}; hi=${HI:-1125}
if test "${RECEIPT:-0}" = 1;then
 cp LABELS.txt "$d/full"
 : >"$d/log"
else
 build "$p/r28.cpp"
 build screened.cpp
 "$d/r28" >"$d/all" 2>"$d/strata"
 if test "${PREFILTER:-0}" = 1;then
  "$d/screened" "$lo" "$hi" prefilter <"$d/all" 2>/dev/null | awk '{n++; if($2>0)a++; if($3==-1)f++; c+=$2} END{print n+0,f+0,n-f-a,a+0,c+0}'
  exit
 fi
 "$d/screened" "$lo" "$hi" <"$d/all" >"$d/full" 2>"$d/log"
fi
if test "${RECEIPT:-0}" = 1 || { test "$lo" = 218 && test "$hi" = 1125; };then
 cmp LABELS.txt "$d/full"
fi
build "$d/post.cpp"
build "$f/c5-h56-four-packing-star/cell.cpp"
"$d/post" <"$d/full" >"$d/left" 2>>"$d/log"
if test "${RECEIPT:-0}" = 1 || { test "$lo" = 218 && test "$hi" = 1125; };then
 cmp CLASSES.txt "$d/left"
fi
if test -s "$d/left";then
sed '/^  cout<<"SURVIVOR"/c\  for(int i=0;i<16;i++)for(int j=0;j<i;j++)for(int s=F[i][j];s;s\&=s-1)cout<<((1<<i)|(1<<j)|(s\&-s))<<" ";cout<<endl;' "$d/post.cpp" >"$d/export.cpp"
g++ -std=c++17 -O3 -march=native -I"$p" -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$d/export.cpp" -o "$d/export"
"$d/export" <"$d/left" >"$d/forced" 2>>"$d/log"
"$d/cell" <"$d/left" >"$d/cells"
sed 's/i+16)/i)/' "$f/c5-h52-binary-split/split.py" >"$d/split.py"
python3 -B "$d/split.py" "$d/left" "$d/forced" "$d/cells" >>"$d/log"
fi
sed -e '/^step /d' -e 's/ *$//' "$d/log"
