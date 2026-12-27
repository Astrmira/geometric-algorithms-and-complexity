"""Exact replay of fixed 15-row nonzero-cohomology direct profile enumeration.
SymPy rational solve; does NOT execute a fixed-dimensional lattice backend.
"""
from pathlib import Path
from itertools import product
import json,sympy as S
P=Path(__file__).parent
d=json.loads(next(P.glob('*doily-control.json')).read_text())
raw=json.loads((P/d['rawSource']).read_text());R=raw['rows'];n=raw['n']
A=S.Matrix([[int(v in r) for v in range(n)] for r in R]);assert A.rank()==10
B=S.Matrix(d['B']);K=S.Matrix.hstack(*A.nullspace());assert (B*K).rank()==5
BI=B[d['info'],:];C=A.col_join(BI);assert C.rank()==n
allint=0;feasible=[]
for t in product(*(range(a,b+1) for a,b in d['ranges'])):
    sol=C.gauss_jordan_solve(S.Matrix([1]*n+list(t)))[0]
    if not all(x.q==1 for x in B*sol):continue
    allint+=1
    if all(0<=x<=1 for x in sol):
        assert all(x in (0,1) for x in sol)
        assert sum(sol)==5 and all(sum(sol[v] for v in r)==1 for r in R)
        feasible.append(t)
assert allint==80 and len(feasible)==6
assert set(feasible)=={tuple(x['info']) for x in d['coherent']}
print("PASS: d_R=d_coh=5, 80 integer-cycle profiles, six exact box-feasible words, 90 original-row checks.")
