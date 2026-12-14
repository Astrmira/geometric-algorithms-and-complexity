#!/bin/sh
set -eu
p=$1
w=$2
grep '^18 ' "$w/FOUR" > "$w/COUNTS"
(cd "$w";sha256sum FOUR) >> "$w/COUNTS"
python3 -B "$p/c5-h56-four-packing-star/iso.py" <"$w/FOUR" > "$w/reps"
(cd "$w";sha256sum reps) >> "$w/COUNTS"
python3 -B "$p/c5-h55-linking-cap/link.py" <"$w/reps" > "$w/kept" 2>> "$w/COUNTS"
if test -s "$w/kept";then
 g++ -O3 -std=c++17 "$p/c5-h56-four-packing-star/cell.cpp" -o "$w/cell"
 "$w/cell" < "$w/kept" > "$w/cells"
 python3 -B "$p/c5-h55-linking-cap/star2.py" "$w/kept" "$w/cells" >>"$w/COUNTS"
fi
