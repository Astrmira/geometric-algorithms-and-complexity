# Fixed source-only first exact zero cone benchmark. LP candidate with one positive q coordinate;
# exact rational acceptance and true coverage, optional exact residual2SAT. Failure UNKNOWN.
import json,sys,collections,itertools
from fractions import Fraction as Q
import numpy as np
from scipy.optimize import linprog
from scipy.sparse import lil_matrix
D=json.load(open(sys.argv[1]));F=D['formulas'][7];assert F['seed']==9208108;C=F['clauses'];n=168;m=len(C);A=lil_matrix((m,2*n));cnt=collections.Counter(l for c in C for l in c)
for j,c in enumerate(C):
 for l in c:A[j,abs(l)-1]=1 if l>0 else -1;A[j,n+abs(l)-1]=1
A=A.tocsr();records=[];bestcov=0;witness=None
# exact 2SAT via SCC on residual clauses
# Boolean assignment true iff positive literal. Unit propagation and graph SCC reachability.
def solve2(rows,remaining):
 V=sorted(remaining);idx={v:i for i,v in enumerate(V)};G=[[] for _ in range(2*len(V))];H=[[] for _ in G]
 def ni(l):return 2*idx[abs(l)]+int(l<0)
 for r in rows:
  if not r:return None
  if len(r)>2:return None
  a=ni(r[0]);b=ni(r[-1]);
  for u,v in [(a^1,b),(b^1,a)]:G[u].append(v);H[v].append(u)
 vis=set();order=[]
 def dfs(u):
  if u in vis:return
  vis.add(u)
  for v in G[u]:dfs(v)
  order.append(u)
 for i in range(len(G)):dfs(i)
 comp={};k=0
 def rev(u):
  if u in comp:return
  comp[u]=k
  for v in H[u]:rev(v)
 for i in reversed(order):
  if i not in comp:rev(i);k+=1
 if any(comp[2*i]==comp[2*i+1] for i in range(len(V))):return None
 x={v:int(comp[2*i]>comp[2*i+1]) for i,v in enumerate(V)}
 if not all(any(bool(x[abs(l)])==(l>0) for l in r) for r in rows):
  x={v:1-b for v,b in x.items()}
 assert all(any(bool(x[abs(l)])==(l>0) for l in r) for r in rows);return x
for i in range(n):
 bounds=[(None,None)]*n+[(1,1) if j==i else (None,0) for j in range(n)];obj=[0]*(2*n)
 z=linprog(c=obj,A_eq=A,b_eq=[0]*m,bounds=bounds,method='highs');r={'variable':i+1,'LP_status':z.status,'exact_rational':False}
 if z.success:
  a=[Q(float(v)).limit_denominator(10**6) for v in z.x];p=a[:n];q=a[n:]
  if q[i]==1 and all(q[j]<=0 for j in range(n) if j!=i) and all(sum((p[abs(l)-1] if l>0 else -p[abs(l)-1])+q[abs(l)-1] for l in c)==0 for c in C):
   r['exact_rational']=True;yplus=[u+v for u,v in zip(p,q)];yminus=[u-v for u,v in zip(p,q)];cov=sum(any((yplus[abs(l)-1] if l>0 else yminus[abs(l)-1])!=0 for l in c) for c in C);r['covered_rows']=cov;bestcov=max(bestcov,cov)
   if cov==m:
    # Compatible signs fixed. Unassigned both-false variables; one positive mismatch index is branched.
    fx={};both=[]
    for j,(u,v) in enumerate(zip(yplus,yminus)):
     if not u and not v:continue
     if u*v<0:
      if u>0:both.append(j+1)
      continue
     fx[j+1]=int((u or v)>0)
    assert set(both)<={i+1}
    for x in itertools.product((0,1),repeat=len(both)):
     fixed={**fx,**dict(zip(both,x))};res=[]
     for c in C:
      if any(abs(l) in fixed and bool(fixed[abs(l)])==(l>0) for l in c):continue
      res.append(tuple(l for l in c if abs(l) not in fixed))
     y=solve2(res,set(range(1,n+1))-set(fixed))
     if y is not None:
      word={**fixed,**y};assert all(any(bool(word[abs(l)])==(l>0) for l in c) for c in C);witness={'S':[i+1],'p':[str(t) for t in p],'q':[str(t) for t in q],'assignment':word};break
 records.append(r)
 if witness:break
out={'source_seed':F['seed'],'n':n,'m':m,'status':'exact_SAT_one_sided_split_backdoor' if witness else 'UNKNOWN','LP_candidates':len(records),'numerical_feasible':sum(r['LP_status']==0 for r in records),'exact_rational_candidates':sum(r['exact_rational'] for r in records),'maximum_covered_rows_of_proposed_candidates':bestcov,'records':records,'witness':witness};open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n');print({k:v for k,v in out.items() if k not in ('records','witness')})
