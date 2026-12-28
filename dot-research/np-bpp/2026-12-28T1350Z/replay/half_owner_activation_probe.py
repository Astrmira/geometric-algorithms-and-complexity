import json,hashlib,sys,collections
import numpy as np
from scipy.sparse import csr_matrix
from scipy.optimize import linprog
raw=open(sys.argv[1],'rb').read();assert hashlib.sha256(raw).hexdigest()=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e'
R=np.array(json.loads(raw)['rows']);N=len(R);mp=json.load(open(sys.argv[2]));vt=np.asarray(mp['material_types']);rt=np.asarray(mp['row_types']);Q=np.asarray(mp['quotient_rows']);d=len(Q);assert np.all(np.sort(vt[R],axis=1)==np.sort(Q[rt],axis=1));assert np.all(np.bincount(vt)==24) and np.all(np.bincount(rt)==24)
A=csr_matrix((np.ones(3*d),(np.repeat(np.arange(d),3),Q.ravel())),shape=(d,d));b=np.ones(d);out=[]
for seed in [103,211,307,401,503,601,701,809,907,1009,1103,1201,1301,1409,1511,1601]:
 c=np.random.default_rng(seed).standard_normal(N);cq=np.bincount(vt,weights=c,minlength=d);ans=linprog(-cq,A_eq=A,b_eq=b,bounds=(0,1),method='highs',options={'time_limit':15.0});assert ans.success
 x=np.rint(2*ans.x).astype(int);assert np.max(np.abs(ans.x-x/2))<1e-8 and np.all(x[Q].sum(axis=1)==2);F=np.flatnonzero(x==1);I0=np.flatnonzero(x==0);q=len(F)//2;assert len(F)%2==0
 deg=np.zeros(d,dtype=int);zero_edges=[];fractional_rows=0
 for r in Q:
  z=[i for i in r if x[i]==0]
  if len(z)==1:deg[z[0]]+=1;fractional_rows+=1
  else:assert len(z)==2;zero_edges.append(z)
 assert fractional_rows==3*q
 Z=sorted(I0,key=lambda i:(-deg[i],i));S=set(Z[:q]);assert all(deg[i]>0 for i in S);miss=fractional_rows-sum(deg[i] for i in S);B=sum(3-deg[i] for i in I0 if deg[i]>0);assert B%3==0 and miss<=2*B//3
 y=(x==2).astype(int);y[list(S)]=1;assert y.sum()==d//3
 crossing=sum((a in S)!=(b in S) for a,b in zero_edges);inside=sum(a in S and b in S for a,b in zero_edges);sums=y[Q].sum(axis=1);D=int(np.count_nonzero(sums%2==0));assert D==miss+crossing==2*miss-2*inside and D<=2*miss
 rs=y[vt[R]].sum(axis=1);assert int(np.count_nonzero(rs%2==0))==24*D and y[vt].sum()==N//3
 row={'seed':seed,'fractional_types':len(F),'activated_zero_types':q,'mixed_boundary_b':int(B),'missed':int(miss),'crossing':int(crossing),'inside':int(inside),'raw_D_parity':24*D,'raw_D_all':int(np.count_nonzero(rs!=1)),'raw_weight':int(y[vt].sum()),'bound_raw_2miss':48*int(miss)};out.append(row); print(json.dumps(row),flush=True)
open(sys.argv[3],'w').write(json.dumps({'scope':'actual verified repeat quotient 16 fixed support points; deterministic top fractional-owner degree activation and physical parity check; no target data','raw_sha256':hashlib.sha256(raw).hexdigest(),'records':out},indent=2)+'\n')
