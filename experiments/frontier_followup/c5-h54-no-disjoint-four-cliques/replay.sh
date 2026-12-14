#!/bin/sh
set -eu
cd "$(dirname "$0")"
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
g++ -O3 -std=c++17 -march=native -I../c5-h54-eight-site-one-clique -I../c5-h55-k4-exterior32 check.cpp -o "$d/check"
for b in 1 2 3 4; do "$d/check" "$b"; done > "$d/out"
diff -u COUNTS.txt "$d/out"
