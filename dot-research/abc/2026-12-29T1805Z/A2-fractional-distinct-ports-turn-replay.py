#!/usr/bin/env python3
"""Exact verification of the relaxed C-port LP certificates, no optimizer used.
Usage: python -B A2-fractional-distinct-ports-turn-replay.py <repository-root> [certificate-json].
"""
from pathlib import Path
import sys
import json
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path.cwd()
sys.path.insert(0,str(root/"paper/geometric-transversals/checks"))
from verify_planar_assembly import *
p=Path(sys.argv[2]) if len(sys.argv)>2 else Path(__file__).with_name("A2-fractional-distinct-ports-turn-data.json")
DATA=json.loads(p.read_text(encoding="utf-8"))

from fractions import Fraction as F
import json
from collections import Counter

straight=local_rows("T")
live=local_rows("C")
rows,cols,ports,external=core_matrix("C",live,straight)
sites=template("C"); s=(-200,200); t0=(-100,-100);t2=(100,0)
a0={u for u in sites if u!=s and sq(u,t0)<=sq(s,t0)}
a2={u for u in sites if u!=s and sq(u,t2)<=sq(s,t2)}
assert (len(rows),len(cols),len(a0),len(a2))==(85,496,29,37)
assert rows[41][0]==s and sum(src==s for src,vs in rows)==1
# mandatory edges at s: the base unit from u is paid at port 0, that from v at 2.
patch=Patch(sites)
force={u for u in patch.square(s,150) if u!=s and sq(s,u) in (patch.nearest_sq(s),patch.nearest_sq(u))}
u=(-135,235);v=(-235,135)
assert force=={u,v}
assert u not in a0 and v not in a2
assert all(size(w)<=461 for w in a0|a2)
assert all(w not in live or size(w)<=461 for w in a0|a2)
extra={0:a0,2:a2}
new=[]
for e in cols:
    if e in ports: continue
    if s in e:
        for p in (0,1,2): new.append((e,p))
    else: new.append((e,-1))
for p,us in extra.items():
    for w in us:
        e=edge(s,w)
        if (e,p) not in new:
            new.append((e,p))
new.append((None,-2))
new=sorted(new,key=str)
rc=rows+[(s,tuple(a0)),(s,tuple(a2))]
A=[[0]*len(new) for _ in rc]
B=[[0,0] for _ in rc]
cs=[]
for j,(e,p) in enumerate(new):
    cs.append(F(1,2) if e in external else F(1))
    if e is None:
        A[-2][j]=A[-1][j]=1
        continue
    for i,(src,vs) in enumerate(rows):
        if src not in e:continue
        w=e[1] if e[0]==src else e[0]
        if w not in vs:continue
        if src==s and p!=1:continue
        A[i][j]=1
    if p in extra:
        w=e[1] if e[0]==s else e[0]
        A[-2 if p==0 else -1][j]=int(w in extra[p])
for i,(src,vs) in enumerate(rows):
    for k,e in enumerate(ports):
        if src in e and (e[1] if e[0]==src else e[0]) in vs:B[i][k]=1
assert (len(A),len(new))==(87,574)

def vec(terms,n):
    v=[F(0)]*n
    for i,x in terms:
        assert 0<=i<n and v[i]==0 and F(x)>0
        v[i]=F(x)
    return v
def dualcheck(rec):
    y=vec(rec["nonzero"],len(rc))
    for j in range(len(new)):
        assert sum(y[i]*A[i][j] for i in range(len(rc)))<=cs[j]
    p=[sum(y[i]*B[i][k] for i in range(len(rc)))for k in range(2)]
    assert p==list(map(F,rec["port"])) and sum(y)==F(rec["sum"])
    return sum(y),p
for rec in DATA["results"]:
    d=list(map(F,rec["d"]));x=vec(rec["primal"]["nonzero"],len(new))
    for i in range(len(rc)):
        assert sum(x[j]*A[i][j] for j in range(len(new)))+sum(d[k]*B[i][k] for k in range(2))>=1
    cost=sum(xj*cj for xj,cj in zip(x,cs))
    y,p=dualcheck(rec["dual"])
    assert cost==F(rec["primal"]["cost"])==y-sum(pj*dj for pj,dj in zip(p,d))
    assert cost==19-sum(d)/2
for rec in DATA["duals"]:
    cap=list(map(F,rec["cap"]));y,p=dualcheck(rec["dual"])
    assert all(pj<=cj for pj,cj in zip(p,cap))
C={(tuple(map(F,r["cap"]))):F(r["dual"]["sum"])for r in DATA["duals"]}
assert C[F(1,2),F(1,2)]==19
assert C[F(2,3),F(1,3)]==C[F(1,3),F(2,3)]==F(113,6)
print(json.dumps({"rows":len(rc),"columns":len(new),"primal_row_checks":len(DATA["results"])*len(rc),"dual_column_checks":(len(DATA["results"])+len(DATA["duals"]))*len(new),"fixed_cases":len(DATA["results"]),"cap_cases":len(DATA["duals"])}))
