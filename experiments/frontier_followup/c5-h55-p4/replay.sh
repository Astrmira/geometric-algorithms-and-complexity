#!/bin/sh
set -eu
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
w=$(mktemp -d "$PWD"/.tmp.XXXXXXXX)
trap 'rm -f "$w"/*;rmdir "$w"' EXIT
export TMPDIR="$w"
g++ -O3 -march=native -std=c++17 four.cpp -o "$w/four"
"$w/four" 18 > "$w/FOUR"
sh check.sh .. "$w"
diff -u COUNTS.txt "$w/COUNTS"
