#!/bin/sh
set -eu
cd "$(dirname "$0")"
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
for x in high low;do
 g++ -std=c++17 -O3 -march=native -I../c5-h54-eight-site-one-clique -I../c5-h55-k4-exterior32 "$x.cpp" -o "$d/$x"
done
{ "$d/high"; "$d/high" 1; "$d/low"; } > "$d/counts"
diff -u COUNTS.txt "$d/counts"
