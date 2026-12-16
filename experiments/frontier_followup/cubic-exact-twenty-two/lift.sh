#!/bin/sh
set -eu
near=$1
add=$2
out=$3
mkdir -p "$out"
"$near" 17 80 > "$out/near17.txt"
{ sed -n '2,$p' "$out/near17.txt"; sed -n '2,$p' ABSTRACT17.txt; } | LC_ALL=C sort -u > "$out/seed.txt"
wc -l < "$out/seed.txt"
"$add" 86 < "$out/seed.txt" > "$out/18.txt"
wc -l < "$out/18.txt"
"$add" 92 < "$out/18.txt" > "$out/19.txt"
wc -l < "$out/19.txt"
"$add" 98 < "$out/19.txt" > "$out/20.txt"
wc -l < "$out/20.txt"
"$add" 104 < "$out/20.txt" > "$out/21.txt"
wc -l < "$out/21.txt"
"$add" 110 < "$out/21.txt" > "$out/22.txt"
wc -l < "$out/22.txt"
