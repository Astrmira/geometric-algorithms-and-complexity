import json,hashlib,sys,time,os
import numpy as np
from scipy.sparse import csr_matrix
from scipy.optimize import linprog
from fractions import Fraction
p=sys.argv[1]; raw=open(p,'rb').read(); assert hashlib.sha256(raw).hexdigest()=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e'
R=np.asarray(json.loads(raw)['rows'],dtype=np.int64); N=len(R); assert R.shape==(N,3) and N%3==0 and np.all(np.diff(np.sort(R,axis=1),axis=1)>0); assert len(set(map(tuple,np.sort(R,axis=1))))==N and np.all(np.bincount(R.ravel(),minlength=N)==3)
A=csr_matrix((np.ones(3*N),(np.repeat(np.arange(N),3),R.ravel())),shape=(N,N)); b=np.ones(N)
# Preregistered objective seeds, no use of previous target/alias/source or result.
records=[]
for seed in [103,211,307,401]:
 rng=np.random.default_rng(seed); c=rng.standard_normal(N); start=time.monotonic()
 ans=linprog(-c,A_eq=A,b_eq=b,bounds=(0,1),method='highs',options={'time_limit':45.0,'dual_feasibility_tolerance':1e-8,'primal_feasibility_tolerance':1e-8})
 out={'seed':seed,'status':int(ans.status),'message':ans.message,'seconds':time.monotonic()-start}
 if ans.x is not None:
  x=ans.x; out.update({'float_max_residual':float(np.max(np.abs(A@x-b))),'float_energy':float(np.dot(x,1-x)), 'float_support':float(np.dot(c,x-1/3)), 'integer_count_tol1e8':int(np.count_nonzero(np.minimum(x,1-x)<=1e-8))})
  # Conservative bounded-denominator exact verification; never use approximate feasibility as proof.
  v=[Fraction(float(t)).limit_denominator(1000000) for t in x]; good=all(0<=t<=1 for t in v) and all(v[a]+v[b]+v[d]==1 for a,b,d in R)
  out['exact_rational_recovery']=bool(good)
  if good:
   E=sum(t*(1-t) for t in v); out['energy_exact']=str(E);out['energy_per_N']=float(E/N);out['max_denominator']=max(t.denominator for t in v)
 records.append(out);print(json.dumps(out),flush=True)
 open(sys.argv[2],'w').write(json.dumps({'N':N,'raw_sha256':hashlib.sha256(raw).hexdigest(),'method':'raw LP support probes; fixed four Gaussian objectives; no target or source data; no fixedgap claim','records':records},indent=2)+'\n')
