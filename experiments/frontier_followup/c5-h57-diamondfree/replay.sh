#!/bin/sh
set -eu
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
w=$(mktemp -d)
trap 'rm -rf "$w"' EXIT
for f in d t; do g++ -O3 -std=c++17 -march=native "$f.cpp" -o "$w/$f"; done
for e in 31 30 29 28; do
  "$w/d" "$e" > "$w/S$e"
  tail -1 "$w/S$e"
  "$w/t" 62 "$((e-28))" 0 < "$w/S$e"
  if [ "$e" -ge 29 ]; then
    for a in 30 39; do "$w/t" "$a" "$((e-29))" 0 < "$w/S$e"; done
  fi
done > "$w/result"
diff -u RESULT.txt "$w/result"
(cd "$w"; sha256sum S28 S29 S30 S31) | diff -u STREAMS.sha256 -
