#!/bin/sh
set -eu
cd "$(dirname "$0")"
f=${FRONTIER:-..}
d=$(mktemp -d);trap 'rm -rf "$d"' EXIT
for x in cp32 gf qf;do
 src="$f/c5-h54-tight33/$x.cpp"
 if [ "$x" = qf ];then src=qf.cpp;fi
 g++ -std=c++17 -O3 -march=native -I"$f/c5-h54-eight-site-one-clique" -I"$f/c5-h55-k4-exterior32" "$src" -o "$d/$x"
done
"$d/cp32" >"$d/rosters" 2>"$d/seeds"
test "$(wc -l <"$d/rosters")" -eq 400921
head -n 385000 "$d/rosters" >"$d/first"
tail -n +385001 "$d/rosters" >"$d/last"
for x in first last;do
 "$d/qf" 32 <"$d/$x" >"$d/$x.res" 2>"$d/progress"
 tail -1 "$d/$x.res" >>"$d/out"
 sed '$d' "$d/$x.res" >> "$d/e32"
done
"$d/gf" <"$d/e32" >"$d/left32" 2>>"$d/out"
sed 's/ *$//' "$d/out" | diff -u COUNTS.txt -
test ! -s "$d/left32"
python3 -B - "$f/c5-h55-linking-cap" "$d/e32" <<'PY'
import sys
sys.path.insert(0,sys.argv[1])
from link import consistent
n=0
for line in open(sys.argv[2]):
    tag,*m=line.split()
    H=list(map(int,m))
    assert tag=="SURVIVOR" and len(H)==16 and sum(x.bit_count() for x in H)==108
    assert all(0<=H[i]<65536 and (H[i]>>i&1)==0 and all((H[i]>>j&1)==(H[j]>>i&1) for j in range(16)) for i in range(16))
    assert not consistent(H)
    n+=1
assert n==65
print("original-link",n,0)
PY
