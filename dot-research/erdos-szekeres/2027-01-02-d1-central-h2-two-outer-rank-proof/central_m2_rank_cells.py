#!/usr/bin/env python3
import itertools,json,hashlib,collections
from pathlib import Path
from pysat.solvers import Solver
T=[]
for m in range(512):
 if all(not(m>>(u*3+c)&1) or all(m>>(i*3+j)&1 for i in range(u+1) for j in range(c+1)) for u in range(3) for c in range(3)):T.append(m)
rect=lambda a,b:sum(1<<(u*3+c) for u in range(a) for c in range(b))
S=[i for i,t in enumerate(T) if not(t&~rect(3,2))];V=[i for i,t in enumerate(T) if not(t&~rect(2,3))];D=sorted(set(S)&set(V))
cats=[]
for l in open('central_m2.out'):
 if l.startswith('cat '):cats.append(tuple(map(int,l.split()[1:])))
def gen(cat,profile=False):
 m,missS,missV,*_=cat;W=[('W',i) for i in range(20) if m>>i&1]
 pools=[[('S',i) for i in S if not(missS>>i&1)]+W,[('V',i) for i in V if not(missV>>i&1)]+W]
 nv=0;C=[];R={};O={};G=collections.Counter();labels={}
 def var(k):
  nonlocal nv
  nv+=1;labels[nv]=k;return nv
 def add(g,c):C.append(tuple(sorted(set(c))));G[g]+=1
 def lt(i,j):return T[i[1]]!=T[j[1]] and not(T[j[1]]&~T[i[1]])
 for P in pools:
  for i,j in itertools.permutations(P,2):
   if not lt(i,j) or (i,j) in R:continue
   E=[]
   for z in range(9):
    if (T[i[1]]&~T[j[1]])>>z&1:E.append((z//3+1,z%3+1,var(('rank',i,j,z))))
   R[i,j]=E;add('onehot',[z[2] for z in E])
   for a,b in itertools.combinations(E,2):add('onehot',[-a[2],-b[2]])
  for i,j,k in itertools.permutations(P,3):
   if (i,j) not in R or (j,k) not in R or (i,j,k) in O:continue
   q=O[i,j,k]=var(('cup',i,j,k))
   for u,c,a in R[i,j]:
    for u2,c2,b in R[j,k]:
     if u<=u2:add('cup_rank',[-a,-b,-q])
     if c<=c2:add('cap_rank',[-a,-b,q])
 for w in W:
  for d in D:
   paths=[]
   for g,P in enumerate(pools):
    q=('SV'[g],d);A=[]
    for i,j in itertools.permutations(P,2):
     if (w,i,j) in O and (i,j,q) in O:A.append((O[w,i,j],O[i,j,q]))
    paths.append(A)
   for a,b in itertools.product(*paths):add('forbidden_convex7',list(a)+[-z for z in b])
 return nv,C,G,labels
if __name__=='__main__':
 results=[]
 for z,cat in enumerate(cats):
  nv,C,G,L=gen(cat);fn=Path('central-m2-rank-%02d.cnf'%z)
  with fn.open('w') as f:
   print('p cnf',nv,len(C),file=f)
   for c in C:print(*c,0,file=f)
  h=hashlib.sha256(fn.read_bytes()).hexdigest()
  with Solver(name='cadical300',bootstrap_with=C,with_proof=True) as s:
   ans=s.solve();st=s.accum_stats()
   if ans:Path('central-m2-rank-%02d.model.json'%z).write_text(json.dumps(s.get_model()))
   else:
    proof=s.get_proof();Path('central-m2-rank-%02d.drat'%z).write_text('\n'.join(proof)+'\n')
  R=dict(case=z,category=cat,vars=nv,clauses=len(C),groups=G,sha=h,sat=ans,stats=st)
  print(json.dumps(R),flush=True);results.append(R)
 Path('central-m2-rank-result.json').write_text(json.dumps(results,separators=(',',':')))
