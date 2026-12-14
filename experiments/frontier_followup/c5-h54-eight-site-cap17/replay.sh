#!/bin/sh
set -eu
cd "$(dirname "$0")"
d=$(mktemp -d); trap 'rm -rf "$d"' EXIT
for mode in lower upper; do
  g++ -std=c++17 -march=native -O3 -I../c5-h55-k4-exterior32 "$mode.cpp" -o "$d/$mode"
done
for s in 1 2 3 4 5 6 7; do "$d/lower" "$s"; done > "$d/lower.log"
for s in 2 5 6 7; do "$d/upper" "$s" 18; done > "$d/upper.log"
for s in 2 6 7; do "$d/upper" "$s" 17; done >> "$d/upper.log"
cat "$d/lower.log" "$d/upper.log" > "$d/out"
diff -u COUNTS.txt "$d/out"
