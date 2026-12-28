import json,hashlib,sys,time
import numpy as np
from scipy.sparse import csr_matrix
from scipy.sparse.linalg import lsmr
records=[]
for p,sha in [(sys.argv[1],'245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e'),(sys.argv[2],'4ae62e8f2bd788be4d8485967abdd5bd16a1f826376d510137a0188631a83502')]:
 raw=open(p,'rb').read();assert hashlib.sha256(raw).hexdigest()==sha;R=np.array(json.loads(raw)['rows']);N=len(R);assert N==40320 and np.all(np.bincount(R.ravel(),minlength=N)==3)
 A=csr_matrix((np.ones(3*N),(np.repeat(np.arange(N),3),R.ravel())),shape=(N,N));
 for seed in [103,211,307,401]:
  g=np.random.default_rng(seed).standard_normal(N);start=time.monotonic();s=lsmr(A.T,g,atol=1e-10,btol=1e-10,maxiter=3000);z=g-A.T@s[0];ids=np.argsort(-z,kind='stable')[:N//3];y=np.zeros(N,dtype=int);y[ids]=1;rs=y[R].sum(axis=1);D=int(np.count_nonzero(rs%2==0));Da=int(np.count_nonzero(rs!=1));assert y.sum()==N//3 and D<=Da
  rec={'raw_sha256':sha,'seed':seed,'seconds':time.monotonic()-start,'lsmr_stop':int(s[1]),'iterations':int(s[2]),'projected_constraint_residual_l2':float(np.linalg.norm(A@z)),'projected_norm':float(np.linalg.norm(z)),'raw_D':D,'raw_D_all':Da,'raw_weight':int(y.sum())};records.append(rec);print(json.dumps(rec),flush=True);open(sys.argv[3],'w').write(json.dumps({'scope':'two archived physical stocks, approximate sparse least-squares kernel projection, no quotient or target data, four fixed Gaussian top-k directions each, verified physical row counts only','records':records},indent=2)+'\n')
