#!/bin/sh
set -eu
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
d=$(mktemp -d ./.work.XXXXXXXX)
trap 'rm -f "$d"/*; rmdir "$d"' EXIT
TMPDIR=$(cd "$d";pwd);export TMPDIR
sed 's/deficit>10/deficit>8/g;s@inside/2<20@inside/2<22@g' ../c5-h56-k4/base.cpp > "$d/base.cpp"
sed 's/targetC=56-/targetC=55-/' ../c5-h56-k4/fast.cpp > "$d/fast.cpp"
(cd "$d";sha256sum -c ../SOURCE.sha256)
g++ -O3 -march=native -std=c++17 "$d/fast.cpp" -o "$d/fast"
"$d/fast" 5 2 > "$d/RESULTS.txt"
diff -u RESULTS.txt "$d/RESULTS.txt"
