#!/bin/sh
set -eu
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
w=$(mktemp -d)
trap 'rm -rf "$w"' EXIT
src=../c5-h57-diamondfree
g++ -O3 -std=c++17 -march=native "$src/d.cpp" -o "$w/d"
g++ -O3 -std=c++17 -march=native t.cpp -o "$w/t"
for e in 31 30 29 28; do
  "$w/d" "$e" > "$w/S$e"
  "$w/t" 62 "$((e-27))" 0 < "$w/S$e"
  for a in 30 39; do "$w/t" "$a" "$((e-28))" 0 < "$w/S$e"; done
done > "$w/result"
diff -u HIGH.txt "$w/result"
(cd "$w"; sha256sum S28 S29 S30 S31) | diff -u "$src/STREAMS.sha256" -
