#!/usr/bin/env python3
import time,json,hashlib,sys
from pathlib import Path
from pysat.solvers import Solver
from central_h2_optional_rank import generate,pts,SS,VV,I,W,T
mmin=int(sys.argv[1]) if len(sys.argv)>1 else 4;mmax=int(sys.argv[2]) if len(sys.argv)>2 else 6
t=time.time();nv,C,G,L,P=generate(True,mmin,mmax);print('base',nv,len(C),time.time()-t,flush=True)
res=[];blocks=[];complete=False
with Solver(name='cadical300',bootstrap_with=C) as s:
 while s.solve():
  M=set(x for x in s.get_model() if x>0);mask=[int(P[i] in M) for i in pts];res.append(mask)
  b=tuple((-P[i] if P[i] in M else P[i]) for i in pts);blocks.append(b);s.add_clause(b)
  if len(res)%25==0:print('residual',len(res),time.time()-t,flush=True)
  if len(res)>=50000:break
 else:complete=True
print('complete',complete,'residual',len(res),time.time()-t,flush=True)
name='central-h2-optional-residual-%d-%d'%(mmin,mmax)
M=dict(residual=res,complete=complete,pts=pts,mmin=mmin,mmax=mmax)
Path(name+'.json').write_text(json.dumps(M,separators=(',',':')))
if complete:
 C+=blocks;fn=Path(name+'.cnf')
 with fn.open('w') as f:
  print('p cnf',nv,len(C),file=f)
  for c in C:print(*c,0,file=f)
 h=hashlib.sha256(fn.read_bytes()).hexdigest()
 with Solver(name='cadical300',bootstrap_with=C,with_proof=True) as s:
  ans=s.solve();assert not ans;proof=s.get_proof()
 Path(name+'.drat').write_text('\n'.join(proof)+'\n')
 M.update(vars=nv,clauses=len(C),sha=h,proof=len(proof));Path(name+'.json').write_text(json.dumps(M,separators=(',',':')))
 print('CNF',nv,len(C),h,'proof',len(proof),flush=True)
