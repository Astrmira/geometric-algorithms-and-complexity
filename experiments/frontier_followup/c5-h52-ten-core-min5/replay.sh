#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
cxx="g++ -O3 -march=native -std=c++17"
sed '/^long long probes/,$d' "$f/c5-h53-top34/p34.cpp" >"$d/test.cpp"
cat check.inc >>"$d/test.cpp"
$cxx -I"$f/c5-h55-k4-exterior32" "$d/test.cpp" -o "$d/test"
sed 's/N=10/N=9/;s/==25/==22/;s/0,9,30/0,8,26/' "$f/c5-h52-q36-e32-low/r10.cpp" >"$d/r22.cpp"
$cxx -I"$f/c5-h55-k4-exterior32" -I"$f/c5-h54-eight-site-one-clique" "$d/r22.cpp" -o "$d/r22"
"$d/r22" >"$d/nine" 2>"$d/log"
head -9 "$f/c5-h52-nine-site-cap22/CORES.txt" >"$d/ten"
"$d/test" 9 <"$d/nine" >"$d/all" 2>>"$d/log"
"$d/test" 10 <"$d/ten" >>"$d/all" 2>>"$d/log"
sed 's/ *$//' "$d/all" | diff -u CORES.txt -
diff -u COUNTS.txt "$d/log"
