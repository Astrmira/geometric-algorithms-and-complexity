#!/bin/sh
set -eu
cd "$(dirname "$0")"
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
g++ -std=c++17 -O3 -march=native -I../c5-h55-k4-exterior32 check.cpp -o "$d/check"
"$d/check" > "$d/out"
diff -u COUNTS.txt "$d/out"
