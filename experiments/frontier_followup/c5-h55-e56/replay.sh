#!/bin/sh
set -eu
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
w=$(mktemp -d "$PWD"/.tmp.XXXXXXXX)
trap 'rm -f "$w"/*;rmdir "$w"' EXIT
export TMPDIR="$w"
g++ -O3 -march=native -std=c++17 acc.cpp -o "$w/acc"
for e in 5 6;do
 "$w/acc" "$e" "$((13-e))" 16 > "$w/A$e"
 diff -u "A$e.txt" "$w/A$e"
done
