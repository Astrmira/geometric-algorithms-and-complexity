# Predeclared 4 seeds each at n=420,840,1680. Same degree/sign ratio; pure source-only,
# numerical LP proposals accepted by exact integer certificates. Not hardness or asymptotic probability.
import random,itertools,collections,sys,json,numpy as np
from scipy.optimize import linprog
from scipy.sparse import lil_matrix
out=[];banks=[]
for n in [420,840,1680]:
 for j in range(4):
  seed=9441000+n+j;r=random.Random(seed);stub=[v for v in range(1,n+1) for _ in range(5)];m=5*n//3;attempt=0
  while True:
   attempt+=1;r.shuffle(stub);S=[tuple(stub[i:i+3]) for i in range(0,len(stub),3)]
   if all(len(set(c))==3 for c in S) and len({tuple(sorted(c)) for c in S})==m:break
  typ=[1]*(2*n//7)+[2]*(5*n//7);r.shuffle(typ);occ=collections.defaultdict(list)
  for a,c in enumerate(S):
   for b,v in enumerate(c):occ[v].append((a,b))
  C=[list(c) for c in S]
  for v,oc in sorted(occ.items()):
   r.shuffle(oc);minor=typ[v-1];sign=r.choice((-1,1))
   for a,b in oc[:minor]:C[a][b]*=sign
   for a,b in oc[minor:]:C[a][b]*=-sign
  A=lil_matrix((m,n+1))
  for i,c in enumerate(C):
   for l in c:A[i,abs(l)-1]=-1 if l>0 else 1
   A[i,n]=1
  z=linprog(c=[0]*n+[-1],A_ub=A.tocsr(),b_ub=np.zeros(m),bounds=[(-1,1)]*n+[(0,3)],method='highs');rec={'n':n,'m':m,'seed':seed,'permutation_attempts':attempt,'numeric_margin':float(z.x[-1]) if z.success else None}
  if z.success:
   y=np.rint(z.x[:n]*10**8).astype(np.int64).tolist();mn=min(sum(y[abs(l)-1]*(1 if l>0 else -1) for l in c) for c in C)
   if mn>0:
    x=[int(v>=0) for v in y];assert all(any(bool(x[abs(l)-1])==(l>0) for l in c) for c in C);rec.update(status='exact_strict_cone_YES',min_integer_margin=mn,integer_vector=y,word=x)
   else:rec['status']='UNKNOWN'
  else:rec['status']='UNKNOWN'
  out.append(rec);banks.append({'seed':seed,'clauses':C});print({k:v for k,v in rec.items() if k not in ('integer_vector','word')},flush=True)
open(sys.argv[1],'w').write(json.dumps({'scope':'fixed multiscale pure source-only controls; no generic inference','records':out,'formulas':banks},separators=(',',':'))+'\n')
