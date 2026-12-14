#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
for s in r34.cpp p34.cpp "$f/c5-h56-four-packing-star/cell.cpp";do
 g++ -std=c++17 -O3 -march=native -I"$f/c5-h55-k4-exterior32" "$s" -o "$d/$(basename "$s" .cpp)"
done
for e in 36 35 34;do
 "$d/r34" "$e" >"$d/cores" 2>>"$d/log"
 "$d/p34" "$e" <"$d/cores" >"$d/full" 2>"$d/progress"
 tail -1 "$d/full" >>"$d/log"
 sed '$d' "$d/full" >>"$d/post"
done
diff -u SURVIVORS.txt "$d/post"
"$d/cell" <"$d/post" >"$d/cells"
sed 's/len(ge)==66/len(ge)==67/' "$f/c5-h54-joint-unsplit-cell-link/starlink.py" >"$d/test.py"
python3 -B "$d/test.py" "$d/post" "$d/cells" >>"$d/log"
diff -u COUNTS.txt "$d/log"
