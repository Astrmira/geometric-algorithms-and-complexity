import sys,json,itertools,math,time,collections
from pathlib import Path
import numpy as np
from scipy.optimize import linprog,minimize
from scipy.spatial import HalfspaceIntersection
C=itertools.combinations
P0=json.load(open(Path(sys.argv[1])/'banks.json'))[0]['P'];P=np.array(P0,dtype=float)/1e14;n=len(P)
J4=list(C(range(n),4));J5=list(C(range(n),5));I4={J:i for i,J in enumerate(J4)};I5={J:i for i,J in enumerate(J5)}
D=set(json.loads(sys.argv[2]));M=json.loads(sys.argv[3])
A4=np.array([P[list(J)]for J in J4]);c=np.linalg.solve(2*(A4[:,1:]-A4[:,:1]),((A4[:,1:]**2-A4[:,:1]**2).sum(2))[:,:,None])[:,:,0]
r2=((c-A4[:,0])**2).sum(1);bs=(c*c).sum(1)-r2;pv=((P[:,None,:]-c[None,:,:])**2).sum(2)-r2[None,:]

records=json.loads(sys.argv[3]);h=collections.Counter();res=[]
for V,w,tag,z in records:
 if tag!='above-or-unresolved':continue
 W=[a for a in range(n)if a not in V];js=[I4[J]for J in C(W,4)];s=np.array([np.sign(pv[w,j])*(-1 if I5[tuple(sorted((*J4[j],w)))]in D else 1)for j in js])
 a=s[:,None]*np.column_stack((-2*c[js],np.ones(len(js))));b=s*bs[js];norm=np.linalg.norm(a,axis=1);a/=norm[:,None];b/=norm
 lp=linprog([0,0,0,0,-1],A_ub=np.column_stack((-a,np.ones(len(js)))),b_ub=b,bounds=[(None,None)]*4+[(None,1.)],method='highs');assert lp.success
 bound=[];duals=[]
 for v in np.vstack((np.eye(4),-np.eye(4))):
  q=linprog(v,A_ub=-a,b_ub=b,bounds=[(None,None)]*4,method='highs')
  bound.append(None if not q.success else q.fun)
  duals.append(None if not q.success else [js[j]for j in np.flatnonzero(-q.ineqlin.marginals>1e-10)])
 ub=[j for j,v in enumerate(bound)if v is None]
 if not ub:
  hs=HalfspaceIntersection(np.column_stack((-a,-b)),lp.x[:4]);gg=hs.intersections[:,3]-(hs.intersections[:,:3]**2).sum(1)
  tag='bounded';detail=[float(gg.min()),[js[j]for j in np.unique(np.concatenate(hs.dual_facets))],len(gg)]
 elif ub==[7]:
  # Only t upper unbounded, x bounded. Cap t at >sum max x^2.
  cap=sum(max(abs(bound[i]),abs(bound[i+4]))**2 for i in range(3))+1
  ac=np.vstack((a,[0,0,0,-1.]));bc=np.r_[b,cap]
  lc=linprog([0,0,0,0,-1],A_ub=np.column_stack((-ac,np.ones(len(ac)))),b_ub=bc,bounds=[(None,None)]*4+[(None,1.)],method='highs')
  if lc.success and lc.x[4]>0:
   hs=HalfspaceIntersection(np.column_stack((-ac,-bc)),lc.x[:4]);gg=hs.intersections[:,3]-(hs.intersections[:,:3]**2).sum(1);tag='t-ray';detail=[cap,float(gg.min()),[js[j]if j<len(js)else -1 for j in np.unique(np.concatenate(hs.dual_facets))],len(gg)]
  else:tag='t-above-cap';detail=[cap,lc.x.tolist()if lc.success else None]
 else:tag='unbounded-other';detail=ub
 print(V,w,tag,detail,flush=True);h[tag]+=1;res.append([V,w,tag,bound,duals,detail])
print('COUNTS',dict(h),flush=True);print('RAW',json.dumps(res,separators=(',',':')),flush=True)
