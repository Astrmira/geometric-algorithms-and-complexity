#!/bin/sh
set -eu
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
d=$(mktemp -d ./.tmp.XXXXXXXX)
trap 'rm -f "$d"/*; rmdir "$d"' EXIT
TMPDIR=$(cd "$d";pwd)
export TMPDIR
p=../c5-h56-four-packing-star
for f in outer extend "$p/cell";do g++ -O3 -march=native -std=c++17 "$f.cpp" -o "$d/${f##*/}";done
for e in 36 35 34;do
 "$d/outer" "$e" > "$d/$e.txt" 2> "$d/$e.log"
 tail -1 "$d/$e.log" >> "$d/COUNTS.txt"
 "$d/extend" "$e" < "$d/$e.txt" > "$d/ext$e"
 tail -1 "$d/ext$e" >> "$d/COUNTS.txt"
 python3 -B "$p/iso.py" < "$d/ext$e" > "$d/reps$e"
 python3 -B link.py < "$d/reps$e" >> "$d/REPS.txt" 2>> "$d/COUNTS.txt"
done
(cd "$d";sha256sum -c ../STREAMS.sha256)
diff -u COUNTS.txt "$d/COUNTS.txt"
diff -u REPS.txt "$d/REPS.txt"
"$d/cell" < "$d/REPS.txt" > "$d/cells"
python3 -B star2.py "$d/REPS.txt" "$d/cells" > "$d/STAR.txt"
diff -u STAR.txt "$d/STAR.txt"
