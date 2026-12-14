#!/bin/sh
set -eu
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
d=$(mktemp -d)
trap 'rm -rf "$d"' EXIT
for f in fast cell; do g++ -O3 -march=native -std=c++17 "$f.cpp" -o "$d/$f"; done
for i in 18 19 20 21; do "$d/fast" "$i" >>"$d/all"; done
grep '^triple ' "$d/all" | diff -u CHARTS.txt -
test "$(grep -c '^SURVIVOR ' "$d/all")" -eq 331
python3 -B iso.py <"$d/all" >"$d/reps"
diff -u REPS.txt "$d/reps"
"$d/cell" < REPS.txt > "$d/cells"
python3 -B euler.py REPS.txt "$d/cells" > "$d/results"
diff -u RESULTS.txt "$d/results"
