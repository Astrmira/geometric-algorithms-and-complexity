#!/bin/sh
set -eu
cd "$(dirname "$0")"
sha256sum -c SHA256SUMS
w=$(mktemp -d "$PWD"/.tmp.XXXXXXXX)
trap 'rm -f "$w"/*;rmdir "$w"' EXIT
export TMPDIR="$w"
for x in middle paw isohigh; do g++ -O3 -march=native -std=c++17 "$x.cpp" -o "$w/$x";done
for j in 3 12 7 11 19 30;do "$w/middle" 17 "$j";done > "$w/MID"
"$w/paw" 17 39 > "$w/PAW"
"$w/isohigh" 18 > "$w/ISO18"
for i in MID PAW ISO18;do diff -u "$i.txt" "$w/$i";done
p=../c5-h55-linking-cap
grep -h '^SURVIVOR' MID.txt PAW.txt ISO18.txt | python3 -B "$p/link.py" > "$w/kept" 2>"$w/COUNTS"
if test -s "$w/kept";then
 g++ -O3 -std=c++17 ../c5-h56-four-packing-star/cell.cpp -o "$w/cell"
 "$w/cell" < "$w/kept" > "$w/cells"
 python3 -B "$p/star2.py" "$w/kept" "$w/cells" >>"$w/COUNTS"
fi
diff -u COUNTS.txt "$w/COUNTS"
