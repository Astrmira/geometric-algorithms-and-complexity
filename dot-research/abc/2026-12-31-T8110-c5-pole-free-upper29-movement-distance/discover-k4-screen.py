import sys,json,itertools,math,time,collections
from pathlib import Path
import numpy as np
from scipy.optimize import linprog
C=itertools.combinations
P0=json.load(open(Path(sys.argv[1])/'banks.json'))[0]['P'];P=np.array(P0,dtype=float)/1e14;n=len(P)
J4=list(C(range(n),4));J5=list(C(range(n),5));I4={J:i for i,J in enumerate(J4)};I5={J:i for i,J in enumerate(J5)}
D=set(json.loads(sys.argv[2]));F=[set(J5[j])for j in D]
M=[J for J in C(range(n),4)if all(set(J)&T for T in F)];assert len(M)==54
A4=np.array([P[list(J)]for J in J4]);c=np.linalg.solve(2*(A4[:,1:]-A4[:,:1]),((A4[:,1:]**2-A4[:,:1]**2).sum(2))[:,:,None])[:,:,0]
r2=((c-A4[:,0])**2).sum(1);bs=(c*c).sum(1)-r2
pv=((P[:,None,:]-c[None,:,:])**2).sum(2)-r2[None,:]
res=[];h=collections.Counter()
for V in M:
 W=[i for i in range(n)if i not in V];js=[I4[J]for J in C(W,4)]
 for w in V:
  s=np.array([np.sign(pv[w,j])*(-1 if I5[tuple(sorted((*J4[j],w)))]in D else 1)for j in js]);assert np.all(s)
  marks=[j for j in js if I5[tuple(sorted((*J4[j],w)))]in D]
  a=s[:,None]*np.column_stack((-2*c[js],np.ones(len(js))));b=s*bs[js];norm=np.linalg.norm(a,axis=1);a/=norm[:,None];b/=norm
  if not marks:tag='original';z=None
  else:
   lp=linprog([0,0,0,0,-1],A_ub=np.column_stack((-a,np.ones(len(js)))),b_ub=b,bounds=[(None,None)]*4+[(None,1.)],method='highs')
   if not lp.success:tag='error';z=None
   elif lp.x[4]<=1e-9:tag='no-lift';z=[js[j]for j in np.flatnonzero(-lp.ineqlin.marginals>1e-10)]
   else:tag='lift';z=lp.x.tolist()
  res.append([list(V),w,tag,len(marks),z]);h[tag]+=1
print('COUNTS',dict(h),'sets rejected',len(set(tuple(V)for V,w,t,n,z in res if t=='no-lift')),flush=True)
print('RAW',json.dumps(res,separators=(',',':')),flush=True)
