#!/bin/sh
set -eu
d=$(mktemp -d ./.work.XXXXXXXX)
trap 'rm -f "$d"/*; rmdir "$d"' EXIT
for f in small five outer attach;do g++ -O3 -std=c++17 "$f.cpp" -o "$d/$f";done
for u in 2 3 4;do
 for z in $(seq 0 "$u");do
  if [ $((u+z)) -le 5 ];then "$d/small" "$u" "$z" >> "$d/SMALL.txt";fi
 done
done
"$d/five" 5 0 >> "$d/SMALL.txt"
diff -u SMALL.txt "$d/SMALL.txt"
for e in 33 34 35 36;do
 "$d/outer" "$e" > "$d/$e.txt" 2>"$d/$e.log"
 tail -1 "$d/$e.log" >> "$d/COUNTS.txt"
 "$d/attach" "$e" < "$d/$e.txt" >> "$d/RESULTS.txt" 2>"$d/a$e.log"
done
for f in COUNTS.txt RESULTS.txt;do diff -u "$f" "$d/$f";done
(cd "$d"; sha256sum -c ../STREAMS.sha256)
python3 -B audit.py > "$d/AUDIT.txt"
diff -u AUDIT.txt "$d/AUDIT.txt"
