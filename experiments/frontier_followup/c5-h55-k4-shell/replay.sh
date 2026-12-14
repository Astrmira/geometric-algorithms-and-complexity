#!/bin/sh
set -eu
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
d=$(mktemp -d ./.work.XXXXXXXX)
trap 'rm -f "$d"/*; rmdir "$d"' EXIT
TMPDIR=$(cd "$d";pwd);export TMPDIR
for f in small outer attach;do g++ -O3 -march=native -std=c++17 "$f.cpp" -o "$d/$f";done
for u in 1 2 3;do for z in $(seq 0 "$u");do "$d/small" "$u" "$z";done;done > "$d/SMALL.txt"
diff -u SMALL.txt "$d/SMALL.txt"
"$d/outer" 33 > "$d/e33" 2>"$d/log"
tail -1 "$d/log" | diff -u COUNT.txt -
(cd "$d"; sha256sum -c ../STREAMS.sha256)
"$d/attach" 33 < "$d/e33" > "$d/RESULTS.txt" 2>"$d/al"
diff -u RESULTS.txt "$d/RESULTS.txt"
grep '^SURVIVOR ' "$d/RESULTS.txt" | python3 -B ../c5-h55-linking-cap/link.py > "$d/pass" 2> "$d/links"
test ! -s "$d/pass"
diff -u LINKS.txt "$d/links"
python3 -B audit.py | diff -u AUDIT.txt -
