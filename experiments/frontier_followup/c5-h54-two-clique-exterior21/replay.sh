#!/bin/sh
set -eu
cd "$(dirname "$0")"
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
g++ -O3 -std=c++17 -march=native -I../c5-h54-eight-site-one-clique -I../c5-h55-k4-exterior32 check.cpp -o "$d/check"
{ "$d/check"; "$d/check" 1; } > "$d/counts"
diff -u COUNTS.txt "$d/counts"
