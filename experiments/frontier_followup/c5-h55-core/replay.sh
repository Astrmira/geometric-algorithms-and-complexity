#!/bin/sh
set -eu
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
d=$(mktemp -d ./.tmp.XXXXXXXX)
trap 'rm -f "$d"/*;rmdir "$d"' EXIT
TMPDIR=$(cd "$d";pwd)
export TMPDIR
g++ -O3 -march=native -std=c++17 unique.cpp -o "$d/verify"
for x in '18 19' '18 20' '17 21' '17 22';do
 set -- $x
 "$d/verify" "$1" "$2" >>"$d/counts" 2>> "$d/progress"
done
diff -u COUNTS.txt "$d/counts"
