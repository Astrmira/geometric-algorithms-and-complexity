#!/usr/bin/env python3
import time,json,hashlib,sys
from pathlib import Path
from pysat.solvers import Solver
mmin=int(sys.argv[1]) if len(sys.argv)>1 else 4;mmax=int(sys.argv[2]) if len(sys.argv)>2 else 6
if 'dual' in sys.argv:from central_h2_dualglobal_rank import generate,pts,S,V,D,E
else:from central_h2_global_rank import generate,pts,S,V,D,E
M=json.load(open('central-h2-optional-residual-%d-%d.json'%(mmin,mmax)));assert M['complete']
CATS=[]
for mask in M['residual']:
 P={tuple(p) for p,v in zip(M['pts'],mask) if v}
 m=sum(1<<i for i in E if ('W',i) in P);z=sum(1<<i for i in D if ('I',i) in P)
 ds=sum(1<<i for i in S if ('S',i) not in P and ('I',i) not in P);dv=sum(1<<i for i in V if ('V',i) not in P and ('I',i) not in P)
 CATS.append((m,z,ds,dv))
assert len(set(CATS))==len(CATS)
t=time.time();nv,C,G,L,P=generate(False,mmin,mmax);print('base',nv,len(C),time.time()-t,flush=True)
sel=[]
for m,z,ds,dv in CATS:
 nv+=1;sel.append(nv)
 for i in E:C.append((-nv,P['W',i] if m>>i&1 else -P['W',i]))
 for i in D:C.append((-nv,P['W',i] if z>>i&1 else -P['W',i]))
 for K,T,miss in [('S',S,ds),('V',V,dv)]:
  for i in T:
   if miss>>i&1:C.extend([(-nv,-P[K,i]),(-nv,-P['W',i])])
   else:C.append((-nv,P[K,i],P['W',i]))
C.append(tuple(sel))
name='central-h2-global-residual-%d-%d-%s'%(mmin,mmax,'dual' if 'dual' in sys.argv else 'light')
fn=Path(name+'.cnf')
with fn.open('w') as f:
 print('p cnf',nv,len(C),file=f)
 for c in C:print(*c,0,file=f)
h=hashlib.sha256(fn.read_bytes()).hexdigest();print('CNF',nv,len(C),h,'cats',len(CATS),time.time()-t,flush=True)
with Solver(name='cadical300',bootstrap_with=C,with_proof=True) as s:
 ans=s.solve();st=s.accum_stats();print('SAT' if ans else 'UNSAT',st,time.time()-t,flush=True)
 if ans:
  M=set(i for i in s.get_model() if i>0);print('PRESENT',[i for i in pts if P[i] in M],flush=True);Path(name+'.model.json').write_text(json.dumps(list(M)))
 else:
  proof=s.get_proof();Path(name+'.drat').write_text('\n'.join(proof)+'\n')
  print('proof',len(proof),flush=True)
  Path(name+'.json').write_text(json.dumps(dict(vars=nv,clauses=len(C),sha=h,proof=len(proof),cats=CATS,stats=st),separators=(',',':')))
