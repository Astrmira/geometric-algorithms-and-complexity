import json,hashlib,sys,time
import numpy as np
from scipy.sparse import csr_matrix
from scipy.optimize import linprog
from fractions import Fraction
raw=open(sys.argv[1],'rb').read(); assert hashlib.sha256(raw).hexdigest()=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e'
R=np.asarray(json.loads(raw)['rows'],dtype=np.int64);N=len(R); mp=json.load(open(sys.argv[2])); vt=np.asarray(mp['material_types']);rt=np.asarray(mp['row_types']); Q=np.asarray(mp['quotient_rows']);d=len(Q);assert d==1680 and len(vt)==len(rt)==N and np.all(np.sort(vt[R],axis=1)==np.sort(Q[rt],axis=1)); mult=np.bincount(vt,minlength=d);assert np.all(mult==24) and np.all(np.bincount(rt,minlength=d)==24)
A=csr_matrix((np.ones(3*d),(np.repeat(np.arange(d),3),Q.ravel())),shape=(d,d)); b=np.ones(d);records=[]
for seed in [103,211,307,401,503,601,701,809,907,1009,1103,1201,1301,1409,1511,1601]:
 rng=np.random.default_rng(seed);c=rng.standard_normal(N);cq=np.bincount(vt,weights=c,minlength=d);start=time.monotonic();ans=linprog(-cq,A_eq=A,b_eq=b,bounds=(0,1),method='highs',options={'time_limit':15.0,'dual_feasibility_tolerance':1e-8,'primal_feasibility_tolerance':1e-8});out={'seed':seed,'status':int(ans.status),'seconds':time.monotonic()-start,'message':ans.message}
 if ans.x is not None:
  x=ans.x;v=[Fraction(float(t)).limit_denominator(1000000) for t in x];good=all(0<=t<=1 for t in v) and all(v[a]+v[b]+v[e]==1 for a,b,e in Q)
  out.update({'float_residual_max':float(np.max(np.abs(A@x-b))),'exact_recovery':good,'float_energy_per_N':float(np.dot(mult,x*(1-x))/N),'support':float(np.dot(cq,x-1/3)),'integer_types_tol1e8':int(np.count_nonzero(np.minimum(x,1-x)<=1e-8))})
  if good:
   # Full raw rational row check, not only quotient.
   assert all(v[vt[a]]+v[vt[b]]+v[vt[e]]==1 for a,b,e in R)
   E=sum(int(m)*t*(1-t) for m,t in zip(mult,v));out['energy_exact']=str(E);out['energy_per_N']=float(E/N);out['max_denominator']=max(t.denominator for t in v)
 records.append(out);print(json.dumps(out),flush=True);open(sys.argv[3],'w').write(json.dumps({'raw_sha256':hashlib.sha256(raw).hexdigest(),'N':N,'quotient_dimension':d,'scope':'actual raw repeat subspace via previously archived verified map; 16 fixed Gaussian raw support directions; exact row replay; no target or fixedgap claim','records':records},indent=2)+'\n')
