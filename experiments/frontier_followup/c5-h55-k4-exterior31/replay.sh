#!/bin/sh
set -eu
t=$(mktemp -d); trap 'rm -rf "$t"' EXIT
d=../c5-h55-k4-exterior32
g++ -std=c++17 -O3 -march=native "$d/dense.cpp" -o "$t/dense"
for n in extend fast; do g++ -std=c++17 -O3 -march=native -I"$d" "$n.cpp" -o "$t/$n"; done
"$t/dense" >"$t/F" 2>"$t/seed.log"
"$t/extend" low <"$t/F" >"$t/low" 2>"$t/loglow"
"$t/extend" high <"$t/F" >"$t/high" 2>"$t/loghigh"
(cd "$t"; sha256sum low high) | diff - STREAMS.sha256
head -n 38090 "$t/high" >"$t/first"
tail -n +38091 "$t/high" >"$t/last"
for n in low first last; do
 "$t/fast" 31 <"$t/$n" >"$t/${n}.out" 2>"$t/${n}.log"
 test ! -s "$t/${n}.out"
done
(cd "$t"; for n in loglow loghigh low.log first.log last.log; do tail -n 1 "$n"; done) | diff - RESULTS.txt
cat RESULTS.txt
