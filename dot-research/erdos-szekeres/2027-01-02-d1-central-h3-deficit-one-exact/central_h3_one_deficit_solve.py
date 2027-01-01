#!/usr/bin/env python3
import time,json,hashlib
from pathlib import Path
from pysat.solvers import Solver
import central_h3_reduced_rank as G
fn=Path('central-h3-reduced-0-6-light.cnf');s=fn.read_text().splitlines();_,_,n,m=s[0].split();n=int(n);m=int(m);C=[tuple(map(int,l.split()[:-1])) for l in s[1:]];assert len(C)==m;del s
P={p:i+1 for i,p in enumerate(G.pts)};assert len(P)==46
cases=json.load(open('central-h3-one-deficit-cases.json'))['reps']
def restrict(row):
 A,B,Z,M,W=map(set,(row[k] for k in ('A','B','Z','M','W')))
 R=[]
 for d in G.E:R.append((P['W',d] if d in W else -P['W',d],))
 for d in G.D:R.append((P['W',d] if d in Z else -P['W',d],));R.append((P['M',d] if d in M else -P['M',d],))
 for side,types,occ in [('S',G.S,A),('V',G.V,B)]:
  for d in types:
   if d not in occ:R.extend([(-P[side,d],),(-P['W',d],)])
   else:R.append((P[side,d],P['W',d]))
 return R
def reduce(R):
 A=[0]*(n+1);units=[]
 def put(l):
  v=1 if l>0 else -1;a=A[abs(l)]
  if a:return a==v
  A[abs(l)]=v;units.append(l);return True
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
for i,row in enumerate(cases):
 t=time.time();Q=restrict(row);units,R=reduce(C+Q);name=f'central-h3-one-deficit-{i}'
 fn=Path(name+'.cnf')
 with fn.open('w') as f:
  print('p cnf',n,len(R),file=f)
  for c in R:print(*c,0,file=f)
 h=hashlib.sha256(fn.read_bytes()).hexdigest()
 Path(name+'.units.json').write_text(json.dumps(units,separators=(',',':')))
 a=dict(id=i,case=row,restrictions=Q,vars=n,clauses=len(R),sha=h,units=len(units))
 print(i,len(units),len(R),h,time.time()-t,flush=True)
 with Solver(name='glucose4',bootstrap_with=R,with_proof=True) as x:
  ans=x.solve();a['stats']=x.accum_stats();a['sat']=ans
  if ans:
   Path(name+'.model.json').write_text(json.dumps(x.get_model()));print('SAT',i,a['stats'],time.time()-t,flush=True)
  else:
   p=x.get_proof();Path(name+'.drat').write_text('\n'.join(p)+'\n');a['proof']=len(p);print('UNSAT',i,a['stats'],len(p),time.time()-t,flush=True)
 out.append(a);Path('central-h3-one-deficit-results.json').write_text(json.dumps(out,separators=(',',':')))
