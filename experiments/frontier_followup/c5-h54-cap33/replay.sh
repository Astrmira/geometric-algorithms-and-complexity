#!/bin/sh
set -eu
cd "$(dirname "$0")"
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
f=${FRONTIER:-..}
for x in cp ex12 ls12;do
 g++ -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$x.cpp" -o "$d/$x"
done
sed 's/==110/==108/' "$f/c5-h55-linking-cap/link.py" >"$d/link54.py"
"$d/cp" >"$d/rosters" 2>"$d/out"
for e in 36 35 34;do
 "$d/ex12" "$e" <"$d/rosters" >"$d/full"
 tail -1 "$d/full" >>"$d/out"
 "$d/ls12" <"$d/full" >"$d/graphs" 2>>"$d/out"
 python3 -B "$d/link54.py" <"$d/graphs" >"$d/remainder" 2>>"$d/out"
 test ! -s "$d/remainder"
done
sed 's/ *$//' "$d/out" | diff -u COUNTS.txt -
