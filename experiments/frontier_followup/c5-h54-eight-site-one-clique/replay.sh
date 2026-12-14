#!/bin/sh
set -eu
cd "$(dirname "$0")"
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
for p in profile fast;do
 g++ -std=c++17 -O3 -march=native -I../c5-h55-k4-exterior32 "$p.cpp" -o "$d/$p"
done
"$d/profile" > "$d/out"
"$d/fast" 2 7 9 12 29 30 23 8 16 4 1 3 >> "$d/out"
diff -u COUNTS.txt "$d/out"
