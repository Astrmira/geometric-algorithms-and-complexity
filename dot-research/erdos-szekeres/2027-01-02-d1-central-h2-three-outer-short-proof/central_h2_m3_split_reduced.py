#!/usr/bin/env python3
import time,json,hashlib
from pathlib import Path
from pysat.solvers import Solver
fn=Path('central-h2-m3res-global.cnf');s=fn.read_text().splitlines();_,_,n,m=s[0].split();n=int(n);m=int(m);C=[tuple(map(int,l.split()[:-1])) for l in s[1:]];assert len(C)==m
sel=list(C[-1]);assert len(sel)==6 and sel==list(range(n-5,n+1))
def reduce(s):
 A=[0]*(n+1);units=[]
 def put(l):
  v=1 if l>0 else -1;a=A[abs(l)]
  if a:return a==v
  A[abs(l)]=v;units.append(l);return True
 put(s)
 R=C
 while 1:
  old=len(units);R1=[]
  for c in R:
   z=[];sat=False
   for l in c:
    t=A[abs(l)]*(1 if l>0 else -1)
    if t>0:sat=True;break
    if not t:z.append(l)
   if sat:continue
   if not z:return units,[[]]
   if len(z)==1:
    assert put(z[0]);continue
   R1.append(z)
  R=R1
  if len(units)==old:break
 return units,R
out=[]
for i,s in enumerate(sel):
 t=time.time();units,R=reduce(s);name=f'central-h2-m3split-{i}'
 fn=Path(name+'.cnf')
 with fn.open('w') as f:
  print('p cnf',n,len(R),file=f)
  for c in R:print(*c,0,file=f)
 h=hashlib.sha256(fn.read_bytes()).hexdigest()
 print(i,len(units),len(R),h,time.time()-t,flush=True)
 with Solver(name='cadical300',bootstrap_with=R,with_proof=True) as x:
  ans=x.solve();st=x.accum_stats()
  if ans:raise RuntimeError(('SAT',i))
  p=x.get_proof()
 Path(name+'.drat').write_text('\n'.join(p)+'\n');Path(name+'.units.json').write_text(json.dumps(units,separators=(',',':')))
 a=dict(id=i,selector=s,vars=n,clauses=len(R),sha=h,units=len(units),proof=len(p),stats=st)
 out.append(a);print('UNSAT',a,time.time()-t,flush=True)
Path('central-h2-m3split.json').write_text(json.dumps(out,separators=(',',':')))
