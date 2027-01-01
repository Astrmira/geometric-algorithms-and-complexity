#!/bin/sh
set -eu
python3 - <<'PY'
p=[1]
for q,k in [([1,3,1],6),([1,2],8),([1,1],6)]:
 for _ in range(k):
  r=[0]*(len(p)+len(q)-1)
  for i,x in enumerate(p):
   for j,y in enumerate(q):r[i+j]+=x*y
  p=r
assert p[21]==18662592
print(p[21])
PY
for s in central_ideal_occupancy central_ideal_occupancy_v2 central_ideal_occupancy_v3 central_ideal_occupancy_v4
do
 c++ -O3 -std=c++17 "$s.cpp" -o "$s"
 "./$s" > "$s.replay.out"
 cmp "$s.out" "$s.replay.out"
done