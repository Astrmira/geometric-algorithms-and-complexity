#!/bin/sh
set -eu
cd "$(dirname "$0")"
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
for x in plain filtered;do
 python3 prepare.py "$x" > "$d/$x.cpp"
 g++ -std=c++17 -O3 -march=native -I../c5-h54-eight-site-one-clique -I../c5-h55-k4-exterior32 "$d/$x.cpp" -o "$d/$x"
done
"$d/plain" 11 17 22 25 21 > "$d/out"
"$d/filtered" 5 14 >> "$d/out"
diff -u COUNTS.txt "$d/out"
