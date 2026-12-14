#!/bin/sh
set -eu
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
w=$(mktemp -d)
trap 'rm -rf "$w"' EXIT
for f in low high; do g++ -O3 -std=c++17 -march=native "$f.cpp" -o "$w/$f"; done
{
for l in 14 15 16 17;do
 for r in 30 39; do "$w/low" "$l" "$r"; done
 if [ "$l" -ge 15 ]; then for r in 7 11 19; do "$w/low" "$l" "$r"; done; fi
 if [ "$l" -ge 16 ]; then for r in 3 12; do "$w/low" "$l" "$r"; done; fi
 if [ "$l" -eq 17 ]; then "$w/low" "$l" 1; fi
done
} > "$w/lo"
diff -u LOW.txt "$w/lo"
for l in 18 19 20 21; do "$w/high" "$l"; done > "$w/hi"
diff -u HIGH.txt "$w/hi"
python3 -B audit.py | diff -u AUDIT.txt -
