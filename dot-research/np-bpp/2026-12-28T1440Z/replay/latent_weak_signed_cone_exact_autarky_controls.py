# Known linear autarky, exact rational witness acceptance (LP candidates only).
# Any accepted nonzero coordinates satisfy every touched actual clause; we never infer absence from float LP.
import sys,json,collections,random,math
from fractions import Fraction
import numpy as np
from scipy.optimize import linprog
from scipy.sparse import lil_matrix
D=json.load(open(sys.argv[1]));prior=json.load(open(sys.argv[2]));out=[]
for F,R in zip(D['formulas'],prior['records']):
 if R['status']=='exact_strict_cone_YES':continue
 C=[tuple(c) for c in F['clauses']];n=max(abs(l) for c in C for l in c);rng=random.Random(F['seed']+100);x={};steps=[];lpcount=0
 for depth in range(n):
  if not C:break
  V=sorted({abs(l) for c in C for l in c});idx={v:i for i,v in enumerate(V)};m=len(C);A=lil_matrix((m,len(V)))
  for j,c in enumerate(C):
   for l in c:A[j,idx[abs(l)]]=-1 if l>0 else 1
  A=A.tocsr();y=[Fraction(0)]*len(V);good=0;covered=lambda v:sum(any(v[idx[abs(l)]] for l in c) for c in C)
  # Deterministic predeclared objectives; no absence inference if certificate not found.
  objectives=[]
  for q in range(12):objectives.append([rng.choice((-1,1)) for _ in V])
  for i in range(len(V)):
   for s in (-1,1):objectives.append([s if j==i else 0 for j in range(len(V))])
  for obj in objectives:
   if covered(y)==len(C):break
   if sum(bool(t) for t in obj)==1:
    i=next(i for i,t in enumerate(obj) if t)
    if y[i]:continue
   z=linprog(c=obj,A_ub=A,b_ub=np.zeros(m),bounds=[(-1,1)]*len(V),method='highs');lpcount+=1
   if not z.success or max(abs(v) for v in z.x)<1e-9:continue
   a=[Fraction(float(v)).limit_denominator(10**6) for v in z.x]
   if any(sum((a[idx[abs(l)]] if l>0 else -a[idx[abs(l)]]) for l in c)<0 for c in C):continue
   if not any(not b and t for b,t in zip(y,a)):continue
   k=next(k for k in range(1,len(V)+2) if all(not(b or t) or b+k*t for b,t in zip(y,a)))
   y=[b+k*t for b,t in zip(y,a)];good+=1
  fixed={v:int(y[idx[v]]>0) for v in V if y[idx[v]]};touched=[c for c in C if any(abs(l) in fixed for l in c)]
  if not touched:break
  assert all(any(abs(l) in fixed and bool(fixed[abs(l)])==(l>0) for l in c) for c in touched)
  # exact conic certificate with denominator cleared (arbitrary precision integer).
  den=math.lcm(*(a.denominator for a in y));iv=[int(a*den) for a in y];assert all(sum(iv[idx[abs(l)]]*(1 if l>0 else -1) for l in c)>=0 for c in C)
  steps.append({'variables':V,'integer_vector':[str(t) for t in iv],'touched_rows':len(touched),'fixed_variables':len(fixed),'exact_witnesses_combined':good});x.update(fixed);C=[c for c in C if not any(abs(l) in fixed for l in c)]
 if not C:
  for i in range(1,n+1):x.setdefault(i,0)
  assert all(any(bool(x[abs(l)])==(l>0) for l in c) for c in F['clauses']);status='exact_YES_autarky'
 else:status='remaining_UNKNOWN'
 out.append({'seed':F['seed'],'status':status,'LP_proposals':lpcount,'remaining_clauses':len(C),'steps':steps,'partial_assignment':x})
 print(F['seed'],status,lpcount,[s['touched_rows'] for s in steps],len(C),flush=True)
open(sys.argv[3],'w').write(json.dumps({'scope':'known linear autarky exact nonnegative signed row certificate, finite controls no general, failed exact candidate UNKNOWN','records':out},indent=2)+'\n')
