#!/usr/bin/env python3
"""Predeclared raw-only P_abs diagnostic on verified 1680 x 24 quotient.
Usage: python script.py RAW_JSON QUOTIENT_MAP_JSON MAP_MANIFEST_JSON VERIFIED_RANK_RESULT_JSON
Only actual rows, quotient maps and existing raw rank/hash. No source labels.
Numerical eigenvectors are a finite diagnostic, not exact eigenvalue certificates.
"""
import os
os.environ.setdefault('OPENBLAS_NUM_THREADS','4')
os.environ.setdefault('OMP_NUM_THREADS','4')
import json,hashlib,time,math,sys
import numpy as np
from scipy.linalg import eigh
start=time.time()
rawp,mapp,manifestp,verifiedp=sys.argv[1:5]
manifest=json.load(open(manifestp))
mb=open(mapp,'rb').read(); rb=open(rawp,'rb').read()
assert hashlib.sha256(mb).hexdigest()==manifest['sha256']
verified=json.load(open(verifiedp))
assert hashlib.sha256(rb).hexdigest()==verified['raw_sha256']
m=json.loads(mb);raw=np.asarray(json.loads(rb)['rows'],dtype=np.int64)
R=np.asarray(m['quotient_rows'],dtype=np.int64);V=np.asarray(m['material_types'],dtype=np.int64);T=np.asarray(m['row_types'],dtype=np.int64)
n=len(R);N=len(raw);d=448
assert n==1680 and N==40320
assert R.shape==(n,3) and raw.shape==(N,3) and len(V)==N and len(T)==N
assert np.all(np.bincount(V,minlength=n)==24)
assert np.all(np.bincount(T,minlength=n)==24)
assert len(set(tuple(sorted(x)) for x in R))==n
assert np.all(np.bincount(R.ravel(),minlength=n)==3)
assert np.all(np.bincount(raw.ravel(),minlength=N)==3)
assert np.array_equal(np.sort(V[raw],axis=1),np.sort(R[T],axis=1))
A=np.zeros((n,n),dtype=np.float64);A[np.arange(n)[:,None],R]=1
eig,K0=eigh(A.T@A,subset_by_index=[0,d],driver='evr',check_finite=False)
K=K0[:,:d]
K=K-K.mean(axis=0)
K,_=np.linalg.qr(K,mode='reduced')
assert np.linalg.norm(A@K,ord='fro')<1e-4
P=K@K.T+np.ones((n,n))/n
w=np.abs(P);np.fill_diagonal(w,0)
deg=w.sum(axis=1);L=np.diag(deg)-w
def counts(x,physical=True):
 x=np.asarray(x,dtype=np.int8)
 k=x[R].sum(axis=1)
 out=dict(W=int(x.sum()),B=int(np.count_nonzero(k!=1)),D=int(np.count_nonzero(k%2==0)),rows_hist=np.bincount(k,minlength=4).tolist())
 if physical:
  y=x[V]; z=y[raw].sum(axis=1)
  assert np.array_equal(z,k[T])
  out['physical']=dict(W=int(y.sum()),B=int(np.count_nonzero(z!=1)),D=int(np.count_nonzero(z%2==0)),rows_hist=np.bincount(z,minlength=4).tolist())
  assert all(out['physical'][name]==24*out[name] for name in ['W','B','D'])
 return out
def trim(x):
 x=x.copy();delta=n//3-int(x.sum())
 idx=np.flatnonzero(x==0 if delta>0 else x==1)
 x[idx[:abs(delta)]]=1 if delta>0 else 0
 assert int(x.sum())==n//3
 return x
def canonical(f):
 j=int(np.argmax(np.abs(f)))
 return f if f[j]>=0 else -f
# Fixed kernel Rayleigh eigenline, central threshold scan on numeric values.
ke,ku=eigh(K.T@L@K,subset_by_index=[0,1],driver='evr',check_finite=False)
f=canonical(K@ku[:,0]);f*=np.sqrt(n)/np.linalg.norm(f)
lo,hi=math.pi/12,math.pi/4
br=[lo,hi]
for v in f:
 if abs(v)<=np.sqrt(2):
  z=math.acos(max(-1,min(1,float(v)/math.sqrt(2))))
  if v<0: z-=2*math.pi/3
  if lo<z<hi:br.append(z)
br=sorted(set(br))
best=None
for i,(a,b) in enumerate(zip(br,br[1:])):
 if a>=b:continue
 q=(a+b)/2
 x=((f>math.sqrt(2)*math.cos(q))|(f<math.sqrt(2)*math.cos(q+2*math.pi/3))).astype(np.int8)
 c=counts(x,False);key=(c['B'],abs(c['W']-n//3),i)
 if best is None or key<best[0]:best=(key,x.copy(),q)
assert best is not None
xk=best[1];lk=trim(xk)
kernel=dict(eigenvalues=ke.tolist(),rayleigh=float(f@L@f/n),eigen_residual=float(np.linalg.norm(K.T@(L@f-ke[0]*f))),Af_norm=float(np.linalg.norm(A@f)),energy_mean_abs=float(np.abs(A@(f*f)-3).mean()),threshold_intervals=len(br)-1,threshold=float(best[2]),bound_D_fraction=min(1.,108*float(ke[0])),raw=counts(xk),legal=counts(lk),selected_ids=np.flatnonzero(lk).tolist())
# Fixed full-projector Fiedler sweep, median two sign parts, all strict value levels.
fe,fu=eigh(L,subset_by_index=[0,2],driver='evr',check_finite=False)
z=canonical(fu[:,1]);z=z-z.mean();med=float(np.median(z));bestc=None;scanned=0
for sign in (1,-1):
 g=np.maximum(0,sign*(z-med))
 order=np.argsort(-g,kind='stable');chosen=np.zeros(n,dtype=np.int8);cut=0.0;W=0;pos=0
 while pos<n and g[order[pos]]>0:
  val=g[order[pos]];end=pos+1
  while end<n and g[order[end]]==val:end+=1
  for v in order[pos:end]:
   cut+=deg[v]-2*float(w[v]@chosen)
   chosen[v]=1;W+=1
  pos=end
  if W>n//2:continue
  scanned+=1
  cexact=float(w[np.ix_(chosen.astype(bool),~chosen.astype(bool))].sum())
  assert abs(cut-cexact)<1e-7*max(1,cexact)
  key=(cexact/W,scanned)
  if bestc is None or key<bestc[0]:bestc=(key,chosen.copy(),cexact)
assert bestc is not None
xc=bestc[1];lc=trim(xc)
full=dict(eigenvalues=fe.tolist(),rayleigh=float(z@L@z/(z@z)),eigen_residual=float(np.linalg.norm(L@z-fe[1]*z)),Delta=float(deg.max()),cheeger_bound=float(np.sqrt(max(0,2*deg.max()*fe[1]))),cut=float(bestc[2]),ratio=float(bestc[0][0]),cuts_scanned=scanned,conditional_ratio_pass=bool(bestc[0][0]<.5),raw=counts(xc),legal=counts(lc),selected_ids=np.flatnonzero(lc).tolist())
res=dict(predeclared=True,no_source_labels=True,raw_sha256=hashlib.sha256(rb).hexdigest(),map_sha256=hashlib.sha256(mb).hexdigest(),n=n,N=N,fiber=24,certified_real_dim=d,gram_null_eig_min=float(eig[0]),gram_null_eig_max=float(eig[d-1]),gram_positive_eig_min=float(eig[d]),AK_fro=float(np.linalg.norm(A@K)),P_ones_err=float(np.linalg.norm(P@np.ones(n)-np.ones(n))),P_idempotence_probe=float(np.linalg.norm(P@K-K)),quotient_cover_verified=True,kernel=kernel,full=full,runtime_seconds=time.time()-start)
print(json.dumps(res,sort_keys=True))
