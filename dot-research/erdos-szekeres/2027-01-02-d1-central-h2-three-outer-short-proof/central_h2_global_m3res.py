#!/usr/bin/env python3
import time,json,hashlib
from pathlib import Path
from pysat.solvers import Solver
from central_h2_global_rank import generate,pts,S,V,D,E
M=json.load(open('central-h2-m3cats-result.json'));cats=M['residualCats']
t=time.time();nv,C,G,L,P=generate(False,3,3);print('base',nv,len(C),time.time()-t,flush=True)
sel=[]
for m,z,ds,dv,count in cats:
 nv+=1;sel.append(nv)
 for i in E:C.append((-nv,P['W',i] if m>>i&1 else -P['W',i]))
 for i in D:C.append((-nv,P['W',i] if z>>i&1 else -P['W',i]))
 for K,T,miss in [('S',S,ds),('V',V,dv)]:
  for i in T:
   if miss>>i&1:C.extend([(-nv,-P[K,i]),(-nv,-P['W',i])])
   else:C.append((-nv,P[K,i],P['W',i]))
C.append(tuple(sel))
fn=Path('central-h2-m3res-global.cnf')
with fn.open('w') as f:
 print('p cnf',nv,len(C),file=f)
 for c in C:print(*c,0,file=f)
h=hashlib.sha256(fn.read_bytes()).hexdigest();print('CNF',nv,len(C),h,time.time()-t,flush=True)
with Solver(name='cadical300',bootstrap_with=C,with_proof=True) as s:
 ans=s.solve();st=s.accum_stats();print('SAT' if ans else 'UNSAT',st,time.time()-t,flush=True)
 if ans:
  M=set(i for i in s.get_model() if i>0);print('PRESENT',[i for i in pts if P[i] in M],flush=True)
 else:
  proof=s.get_proof();Path('central-h2-m3res-global.drat').write_text('\n'.join(proof)+'\n')
  print('proof',len(proof),flush=True)
  Path('central-h2-m3res-global.json').write_text(json.dumps(dict(vars=nv,clauses=len(C),sha=h,proof=len(proof),cats=cats,stats=st),separators=(',',':')))
