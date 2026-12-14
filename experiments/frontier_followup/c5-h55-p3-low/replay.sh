#!/bin/sh
set -eu
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
w=$(mktemp -d "$PWD"/.tmp.XXXXXXXX)
trap 'rm -f "$w"/*;rmdir "$w"' EXIT
export TMPDIR="$w"
g++ -O3 -march=native -std=c++17 best.cpp -o "$w/best"
for i in 13 14 15 16;do
 for j in 7 11 19 30 39;do "$w/best" "$i" "$j";done
done > "$w/LOW"
diff -u LOW.txt "$w/LOW"
