#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
g++ -std=c++17 -O3 -march=native -I"$f"/c5-h55-k4-exterior32 scan.cpp -o "$d/scan"
"$d/scan" >"$d/left" 2>"$d/records"
test ! -s "$d/left"
grep -v '^step ' "$d/records" | diff -u COUNTS.txt -
