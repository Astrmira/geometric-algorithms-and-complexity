#!/usr/bin/env python3
import time,json,hashlib
from pathlib import Path
from pysat.solvers import Solver
from central_h2_optional_rank import generate,pts,SS,VV,I,W,T
cats=[]
for l in open('central_m3_categories.out'):
 if l.startswith('cat '):cats.append(tuple(map(int,l.split()[1:])))
t=time.time();nv,C,G,L,P=generate(True,3,3);print('base',nv,len(C),time.time()-t,flush=True)
sel=[]
for m,z,ds,dv,count in cats:
 nv+=1;sel.append(nv)
 for p in pts:
  kind,i=p
  yes=(m>>i&1) if kind=='W' else (z>>i&1) if kind=='I' else not ((ds if kind=='S' else dv)>>i&1 or z>>i&1)
  C.append((-nv,P[p] if yes else -P[p]))
C.append(tuple(sel));baseN=len(C)
print('categories',len(cats),'clauses',baseN,flush=True)
res=[]
with Solver(name='cadical300',bootstrap_with=C) as s:
 while s.solve():
  M=set(x for x in s.get_model() if x>0);j=next(i for i,v in enumerate(sel) if v in M)
  res.append(j);s.add_clause([-sel[j]])
  if len(res)%10==0:print('residual',len(res),time.time()-t,flush=True)
print('done residual',len(res),'excluded',len(cats)-len(res),time.time()-t,flush=True)
for j in res:C.append((-sel[j],))
fn=Path('central-h2-m3cats-full.cnf')
with fn.open('w') as f:
 print('p cnf',nv,len(C),file=f)
 for c in C:print(*c,0,file=f)
h=hashlib.sha256(fn.read_bytes()).hexdigest()
with Solver(name='cadical300',bootstrap_with=C,with_proof=True) as s:
 ans=s.solve();assert not ans;proof=s.get_proof()
Path('central-h2-m3cats-full.drat').write_text('\n'.join(proof)+'\n')
M=dict(vars=nv,clauses=len(C),sha=h,allCats=len(cats),residualIds=res,residualCats=[cats[j] for j in res],excludedCats=[cats[j] for j in range(len(cats)) if j not in res],proof=len(proof))
Path('central-h2-m3cats-result.json').write_text(json.dumps(M,separators=(',',':')))
print('CNF',nv,len(C),h,'proof',len(proof),flush=True)
