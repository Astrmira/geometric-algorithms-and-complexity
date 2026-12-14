#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
p=${FIRST:-$f/c5-h52-q36-e32-degree4-at-most4}
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
sed 's/best=score(core,4095);assert(best!=~0ULL);/best=5*pw[4]-1;assert(score(core,4095)<=best);/' "$p/fast.cpp" >"$d/alt.cpp"
grep -q 'best=5\*pw\[4\]-1' "$d/alt.cpp"
for s in "$p/r28.cpp" "$p/grow.cpp" "$d/alt.cpp";do
 g++ -I"$p" -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$s" -o "$d/$(basename "$s" .cpp)"
done
"$d/r28" >"$d/all" 2>"$d/strata"
python3 -c 'import sys;print("".join(y for y in sys.stdin if sum(int(z).bit_count()==4 for z in y.split())==6),end="")' <"$d/all" >"$d/t"
wc -l <"$d/t" >"$d/log"
for n in 4 3;do "$d/grow" "$n" <"$d/t" >>"$d/cores" 2>>"$d/log";done
"$d/alt" <"$d/cores" >"$d/full" 2>>"$d/log"
test ! -s "$d/full"
sed -e '/^step /d' -e 's/ *$//' "$d/log" | diff -u COUNTS.txt -
