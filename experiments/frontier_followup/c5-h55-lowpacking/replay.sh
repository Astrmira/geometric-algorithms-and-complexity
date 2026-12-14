#!/bin/sh
set -eu
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
w=$(mktemp -d "$PWD"/.tmp.XXXXXXXX)
trap 'rm -f "$w"/*;rmdir "$w"' EXIT
export TMPDIR="$w"
src=../c5-h57-diamondfree
g++ -O3 -std=c++17 -march=native "$src/d.cpp" -o "$w/d"
g++ -O3 -std=c++17 -march=native attach.cpp -o "$w/t"
for e in 31 30 29 28;do
 "$w/d" "$e" > "$w/S$e"
 "$w/t" 62 "$((e-26))" 0 < "$w/S$e"
 if [ "$e" -ge 29 ];then "$w/t" 30 "$((e-27))" 0 < "$w/S$e";fi
done > "$w/result"
(cd "$w";sha256sum S28 S29 S30 S31) | diff -u "$src/STREAMS.sha256" -
diff -u COUNTS.txt "$w/result"
