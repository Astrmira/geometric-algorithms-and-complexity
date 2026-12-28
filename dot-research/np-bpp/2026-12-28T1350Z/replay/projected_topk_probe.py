import json,hashlib,sys,time
import numpy as np
from scipy.sparse import csr_matrix
from scipy.linalg import eigh
raw=open(sys.argv[1],'rb').read();assert hashlib.sha256(raw).hexdigest()=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e'
R=np.array(json.loads(raw)['rows']);N=len(R);mp=json.load(open(sys.argv[2]));vt=np.asarray(mp['material_types']);rt=np.asarray(mp['row_types']);Q=np.asarray(mp['quotient_rows']);d=len(Q);assert np.all(np.sort(vt[R],axis=1)==np.sort(Q[rt],axis=1));assert np.all(np.bincount(vt)==24) and np.all(np.bincount(rt)==24)
A=csr_matrix((np.ones(3*d),(np.repeat(np.arange(d),3),Q.ravel())),shape=(d,d));start=time.monotonic();ev,V=eigh((A.T@A).toarray(),driver='evd');K=V[:,np.abs(ev)<1e-8];assert K.shape[1]>0 and np.max(np.abs(A@K))<1e-7;print(json.dumps({'numerical_kernel_rank':K.shape[1],'max_kernel_residual':float(np.max(np.abs(A@K))),'seconds':time.monotonic()-start}),flush=True)
lev=np.sum(K*K,axis=1);records=[]
for seed in [103,211,307,401,503,601,701,809,907,1009,1103,1201,1301,1409,1511,1601]:
 g=np.random.default_rng(seed).standard_normal(d);z=K@(K.T@g);ids=np.argsort(-z,kind='stable')[:d//3];y=np.zeros(d,dtype=int);y[ids]=1;s=R;rawsum=y[vt[R]].sum(axis=1);D=int(np.count_nonzero(rawsum%2==0));Dall=int(np.count_nonzero(rawsum!=1));h=y-1/3;dist=float(np.dot(h-K@(K.T@h),h-K@(K.T@h)));res=int(np.sum((rawsum-1)**2));assert y[vt].sum()==N//3;assert D<=Dall<=res and res<=9*24*dist+1e-6
 records.append({'seed':seed,'raw_D':D,'raw_D_all':Dall,'raw_residual_squared':res,'raw_weight':int(y[vt].sum()),'approx_raw_distance_squared':24*dist,'approx_radius_ratio_squared':1-24*dist/(2*N/9)});print(json.dumps(records[-1]),flush=True)
open(sys.argv[3],'w').write(json.dumps({'scope':'numerical kernel of verified repeated quotient only; fixed Gaussian top-k sorting; exact raw physical word and residual verification, no exact projector certificate or width inference','raw_sha256':hashlib.sha256(raw).hexdigest(),'numerical_nullity':int(K.shape[1]),'approx_sum_sqrt_leverage_raw':float(np.sqrt(24)*np.sqrt(lev).sum()),'records':records},indent=2)+'\n')
