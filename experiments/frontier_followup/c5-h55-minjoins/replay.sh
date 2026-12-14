#!/bin/sh
set -eu
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
w=$(mktemp -d "$PWD"/.tmp.XXXXXXXX)
trap 'rm -f "$w"/*;rmdir "$w"' EXIT
export TMPDIR="$w"
for f in minjoin seven;do g++ -O3 -march=native -std=c++17 "$f.cpp" -o "$w/$f";done
for e in 3 4;do "$w/minjoin" "$e" >"$w/E$e";diff -u "E$e.txt" "$w/E$e";done
"$w/seven" >"$w/E7"
diff -u E7.txt "$w/E7"
