#!/usr/bin/env python3
import json,time,hashlib,sys
from pathlib import Path
from pysat.solvers import Solver
import central_h3_bridge_optional_rank as L
d=int(sys.argv[1]) if len(sys.argv)>1 else 2
cases=[tuple(map(int,l.split()[1:])) for l in open(f'central-h3-deficit{d}-prop.out') if l.startswith('case ')]
assert len(cases)==len(set(cases))
# Mirror exact category set, retain one representative.
tr={i:L.T.index(sum(1<<(3*(z%3)+z//3) for z in range(9) if t>>z&1)) for i,t in enumerate(L.T)}
def trans(m):return sum(1<<tr[i] for i in range(20) if m>>i&1)
def swap(r):A,B,Z,M,O=r;return trans(B),trans(A),trans(Z),trans(M),trans(O)
assert set(cases)=={swap(r) for r in cases}
cases=[r for r in cases if r<=swap(r)]
t=time.time();nv,C,G,N,P=L.generate(True,0,d);sel=[]
for A,B,Z,M,O in cases:
 nv+=1;sel.append(nv);mask=[]
 for p in L.pts:
  kind,i=p
  yes=(O>>i&1) if kind=='W' else (Z>>i&1) if kind=='I' else (M>>i&1) if kind=='M' else ((A if kind=='S' else B)>>i&1 and not(Z>>i&1))
  mask.append(bool(yes));C.append((-nv,P[p] if yes else -P[p]))
 assert sum(mask)==21
C.append(tuple(sel));print('CAT CNF',len(cases),nv,len(C),time.time()-t,flush=True)
res=[];name=f'central-h3-deficit{d}-bridge-optional'
with Solver(name='cadical300',bootstrap_with=C) as x:
 while x.solve():
  T=set(l for l in x.get_model() if l>0);j=next(i for i,v in enumerate(sel) if v in T)
  res.append(j);x.add_clause([-sel[j]])
  if len(res)%10==0:print('res',len(res),time.time()-t,flush=True)
  Path(name+'.progress.json').write_text(json.dumps(res))
print('EXHAUSTIVE',len(res),'excluded',len(cases)-len(res),time.time()-t,flush=True)
for j in res:C.append((-sel[j],))
p=Path(name+'.cnf')
with p.open('w') as f:
 print('p cnf',nv,len(C),file=f)
 for c in C:print(*c,0,file=f)
H=hashlib.sha256(p.read_bytes()).hexdigest()
Path(name+'.json').write_text(json.dumps(dict(vars=nv,clauses=len(C),sha=H,cases=cases,residualIds=res,residualCases=[cases[j] for j in res]),separators=(',',':')))
with Solver(name='glucose4',bootstrap_with=C,with_proof=True) as x:
 ans=x.solve();assert not ans;proof=x.get_proof();print('PROOF',len(proof),x.accum_stats(),time.time()-t,flush=True);Path(name+'.drat').write_text('\n'.join(proof)+'\n')
