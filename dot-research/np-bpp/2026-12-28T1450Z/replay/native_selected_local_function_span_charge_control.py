# General local support-selected Boolean polynomial charge LP, not requiring a topology cycle.
# Input selected GF2 topological generator supports; arbitrary local bad-supported signed functions.
import json,sys,itertools,collections
from fractions import Fraction as Q
import numpy as np
from scipy.optimize import linprog
from scipy.sparse import lil_matrix
D=json.load(open(sys.argv[1]));R=json.load(open(sys.argv[2]));C=[tuple(c) for c in D['core_clauses']];S=[tuple(r['clauses']) for r in R['cycle']] if 'cycle' in R else list(map(tuple,R['generators']));assert D['raw_sha256']==R['raw_sha256']
V=[sorted({abs(l) for j in s for l in C[j]}) for s in S];vars=[];vi={};charges={};bad={};masks=set()
for i,(s,v) in enumerate(zip(S,V)):
 for a in range(1<<len(v)):
  x=dict((q,(a>>j)&1) for j,q in enumerate(v));bad[i,a]=tuple(j for j in s if not any(bool(x[abs(l)])==(l>0) for l in C[j]))
  if bad[i,a]:vi[i,a]=len(vars);vars.append(('f',i,a))
 for j in s:charges[i,j]=len(vars);vars.append(('u',i,j))
 for a in range(1,1<<len(v)):masks.add(tuple(q for j,q in enumerate(v) if a>>j&1))
mi={m:i for i,m in enumerate(sorted(masks))};obj=np.zeros(len(vars));eq=lil_matrix((len(mi),len(vars)),dtype=np.int64)
for i,v in enumerate(V):
 if (i,0) in vi:obj[vi[i,0]]=-1
 for a in range(1,1<<len(v)):
  mask=tuple(q for j,q in enumerate(v) if a>>j&1);r=mi[mask];b=a
  while True:
   if (i,b) in vi:eq[r,vi[i,b]]+=(-1)**((a.bit_count()-b.bit_count())%2)
   if not b:break
   b=(b-1)&a
ineq=[];ub=[]
for (i,a),j in vi.items():ineq.append({j:1,**{charges[i,q]:-1 for q in bad[i,a]}});ub.append(0)
for j in range(len(C)):ineq.append({idx:1 for (i,q),idx in charges.items() if q==j});ub.append(1)
A=lil_matrix((len(ineq),len(vars)),dtype=np.int64)
for i,a in enumerate(ineq):
 for j,c in a.items():A[i,j]=c
z=linprog(c=obj,A_eq=eq.tocsr(),b_eq=np.zeros(len(mi)),A_ub=A.tocsr(),b_ub=ub,bounds=[(None,None) if k=='f' else (0,None) for k,i,a in vars],method='highs',options={'time_limit':60});out={'raw_sha256':D['raw_sha256'],'supports':len(S),'variables':len(vars),'monomial_rows':len(mi),'local_inequalities':len(ineq),'LP_status':z.status,'numeric_bound':-z.fun if z.success else None,'status':'UNKNOWN'}
if z.success:
 x=[Q(float(t)).limit_denominator(10**6) for t in z.x];co=collections.defaultdict(Q);local=[]
 for i,(s,v) in enumerate(zip(S,V)):
  F=[x[vi[i,a]] if (i,a) in vi else Q(0) for a in range(1<<len(v))];
  for a,t in enumerate(F):assert (i,a) in vi or not t
  y=F[:]
  for k in range(len(v)):
   for a in range(1<<len(v)):
    if a>>k&1:y[a]-=y[a^(1<<k)]
  for a,t in enumerate(y):co[tuple(q for j,q in enumerate(v) if a>>j&1)]+=t
  if any(F):local.append({'S':s,'V':v,'F':[{'assignment':a,'value':str(t)} for a,t in enumerate(F) if t],'charges':{j:str(x[charges[i,j]]) for j in s if x[charges[i,j]]}})
 if all(not t for m,t in co.items() if m) and all(sum(c*x[j] for j,c in a.items())<=b for a,b in zip(ineq,ub)) and all(x[j]>=0 for j in charges.values()):out.update(status='exact_local_function_span_charge_certificate',beta=str(co[()]),local=local)
open(sys.argv[3],'w').write(json.dumps(out,indent=2)+'\n');print({k:v for k,v in out.items() if k!='local'})
