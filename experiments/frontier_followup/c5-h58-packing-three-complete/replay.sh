#!/bin/sh
set -eu
d=$(mktemp -d)
trap 'rm -f "$d/low" "$d/high" "$d/lo" "$d/hi"; rmdir "$d"' EXIT
for f in low high; do g++ -std=c++17 -O3 -march=native "$f.cpp" -o "$d/$f"; done
{
for l in 16 17; do for r in 7 11 19; do "$d/low" "$l" "$r"; done; done
for r in 3 12; do "$d/low" 17 "$r"; done
} > "$d/lo"
diff -u LOW.txt "$d/lo"
for l in 18 21 20 19; do "$d/high" "$l"; done > "$d/hi"
diff -u HIGH.txt "$d/hi"
python3 audit.py | diff -u AUDIT.txt -
