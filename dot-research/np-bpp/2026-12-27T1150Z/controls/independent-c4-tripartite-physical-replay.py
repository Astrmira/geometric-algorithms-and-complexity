"""Independent exact base-stock verification. Requires SymPy."""
import json
from pathlib import Path
from collections import Counter
from sympy import Matrix
p = next(Path(__file__).parent.glob("c4-benign-native-actual-directed-tripartite*control.json"))
d = json.loads(p.read_text())
n, rows, mats = d["N"], d["rows"], d["materials"]
assert len(rows)==n and len({tuple(sorted(r)) for r in rows})==n
assert all(len(set(r))==3 for r in rows)
assert Counter(v for r in rows for v in r)=={v:3 for v in range(n)}
pairs=Counter(tuple(sorted((u,v))) for r in rows for i,u in enumerate(r) for v in r[i+1:])
assert len(pairs)==450 and max(pairs.values())==1
basis={}
for r in rows:
    w=sum(1<<v for v in r)
    while w:
        b=w.bit_length()-1
        if b in basis:w^=basis[b]
        else:basis[b]=w;break
assert len(basis)==136
F=[[sig*(int(v==k)-int(u==k)) for k in range(15)] for u,v,sig in mats]
assert all(sum(F[v][k] for v in r)==0 for k in range(15) for r in rows)
assert Matrix(F).rank()==14
for word in d["words"]:
    w=set(word["selected"])
    assert len(w)==50 and all(sum(v in w for v in r)==1 for r in rows)
print("PASS: 150 distinct proper rows, 450 unique pairs, degree3, GF2 rank136, real rank136 by verified 14 independent gradients, 450 exact-one row checks.")
