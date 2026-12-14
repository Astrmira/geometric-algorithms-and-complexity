#!/bin/sh
set -eu
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
d=$(mktemp -d)
trap 'rm -rf "$d"' EXIT
for f in core unpaired; do
 g++ -O3 -std=c++17 "$f.cpp" -o "$d/$f"
 "$d/$f" >>"$d/result"
done
diff -u RESULT.txt "$d/result"
