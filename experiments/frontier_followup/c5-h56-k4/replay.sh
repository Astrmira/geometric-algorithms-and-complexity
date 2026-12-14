#!/bin/sh
set -eu
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
d=$(mktemp -d ./.work.XXXXXXXX)
trap 'rm -f "$d"/*; rmdir "$d"' EXIT
TMPDIR=$(cd "$d"; pwd)
export TMPDIR
for f in small fast outer attach;do g++ -O3 -march=native -std=c++17 "$f.cpp" -o "$d/$f";done
(
 "$d/fast" 6 0 > "$d/six"
) &
s=$!
(
 for u in 2 3;do for z in $(seq 0 "$u");do "$d/small" "$u" "$z";done;done
 for u in 4 5;do for z in $(seq 0 $((6-u)));do "$d/fast" "$u" "$z";done;done
) > "$d/twofive" &
l=$!
(
 for e in 33 34 35 36;do
  "$d/outer" "$e" > "$d/$e.txt" 2>"$d/$e.log"
  tail -1 "$d/$e.log" >> "$d/COUNTS.txt"
  "$d/attach" "$e" < "$d/$e.txt" >> "$d/RESULTS.txt" 2>"$d/a$e.log"
 done
) &
h=$!
wait "$h"
wait "$s"
wait "$l"
cat "$d/twofive" "$d/six" > "$d/SMALL.txt"
for f in SMALL.txt COUNTS.txt RESULTS.txt;do diff -u "$f" "$d/$f";done
(cd "$d"; sha256sum -c ../STREAMS.sha256)
python3 -B audit.py > "$d/AUDIT.txt"
diff -u AUDIT.txt "$d/AUDIT.txt"
p=../c5-h56-four-packing-star
cat SMALL.txt RESULTS.txt | python3 -B "$p/iso.py" > "$d/reps"
diff -u REPS.txt "$d/reps"
g++ -std=c++17 -O3 "$p/cell.cpp" -o "$d/cell"
"$d/cell" < "$d/reps" > "$d/cells"
python3 -B star2.py "$d/reps" "$d/cells" > "$d/star"
diff -u STAR.txt "$d/star"
