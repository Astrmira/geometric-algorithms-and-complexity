#!/usr/bin/env python3
"""Rebuild exact blocking formula from complete rank-propagation screen rows, without solving."""
import json,hashlib,sys
from pathlib import Path
import central_h3_bridge_optional_rank as L
m=json.load(open('central-h3-deficit3-bridge-optional.json'))
cases=[tuple(map(int,l.split()[1:])) for l in open('central-h3-deficit3-prop.out') if l.startswith('case ')]
assert len(cases)==8044==len(set(cases))
tr={i:L.T.index(sum(1<<(3*(z%3)+z//3) for z in range(9) if t>>z&1)) for i,t in enumerate(L.T)}
def trans(ms):return sum(1<<tr[i] for i in range(20) if ms>>i&1)
def swap(r):A,B,Z,M,O=r;return trans(B),trans(A),trans(Z),trans(M),trans(O)
assert set(cases)=={swap(r) for r in cases}
cases=[r for r in cases if r<=swap(r)]
assert [list(c) for c in cases]==m['cases'] and len(cases)==4024
nv,C,G,N,P=L.generate(True,0,3);sel=[]
for A,B,Z,M,O in cases:
 nv+=1;sel.append(nv);mask=[]
 for p in L.pts:
  kind,i=p
  yes=(O>>i&1) if kind=='W' else (Z>>i&1) if kind=='I' else (M>>i&1) if kind=='M' else ((A if kind=='S' else B)>>i&1 and not(Z>>i&1))
  mask.append(bool(yes));C.append((-nv,P[p] if yes else -P[p]))
 assert sum(mask)==21
C.append(tuple(sel))
res=m['residualIds'];assert len(res)==1858==len(set(res)) and all(0<=i<len(sel) for i in res)
assert [list(cases[i]) for i in res]==m['residualCases']
for j in res:C.append((-sel[j],))
p=Path(sys.argv[1])
with p.open('w') as f:
 print('p cnf',nv,len(C),file=f)
 for c in C:print(*c,0,file=f)
H=hashlib.sha256(p.read_bytes()).hexdigest()
assert nv==m['vars'] and len(C)==m['clauses'] and H==m['sha']
print('EXACT MATCH',nv,len(C),H,'retained',len(res))
