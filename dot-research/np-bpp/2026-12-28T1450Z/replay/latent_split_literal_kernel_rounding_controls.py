# Numerical spectral diagnostics only; SAT words verified on actual source. No exact angle or generic claim.
import json,sys,collections,math
import numpy as np
from scipy.linalg import svd
D=json.load(open(sys.argv[1]));out=[]
forms=[D['formulas'][i] for i in [0,7,8,11,14]]
if len(sys.argv)>3:
 F=json.load(open(sys.argv[3]));forms += [{'seed':r['filename'],'clauses':r['clauses']} for r in F['records']]
for index,F in enumerate(forms):
 C=F['clauses'];n=max(abs(l) for c in C for l in c);m=len(C);M=np.zeros((m,2*n),dtype=np.int64);cnt=collections.Counter(l for c in C for l in c)
 for j,c in enumerate(C):
  for l in c:M[j,abs(l)-1+(n if l<0 else 0)]=1 if l>0 else -1
 # Exact modular rank lower bound, numerical rational rank estimate separate.
 p=1000003;A=M.copy()%p;k=0
 for j in range(2*n):
  z=np.flatnonzero(A[k:,j]);
  if not len(z):continue
  i=k+int(z[0]);A[[k,i]]=A[[i,k]];A[k]=(A[k]*pow(int(A[k,j]),-1,p))%p
  q=A[k+1:,j].copy();A[k+1:]=(A[k+1:]-q[:,None]*A[k])%p;k+=1
  if k==m:break
 _,S,V=svd(M.astype(float),full_matrices=True);r=int(np.sum(S>1e-9));Z=V[r:].T;dim=Z.shape[1];rec={'source':F['seed'],'n':n,'m':m,'rank_mod_prime_lower':k,'numerical_rank':r,'numerical_kernel_dim':dim}
 if not dim:rec['status']='split_kernel_empty_numeric';out.append(rec);continue
 norm=np.linalg.norm(Z,axis=1);valid=(norm[:n]>1e-8)&(norm[n:]>1e-8);theta=np.zeros(n);theta[valid]=np.arccos(np.clip(np.sum(Z[:n]*Z[n:],axis=1)[valid]/(norm[:n][valid]*norm[n:][valid]),-1,1));w=np.array([min(cnt[i+1],cnt[-i-1]) for i in range(n)]);rec.update(both_coord_active=int(valid.sum()),pair_mean_angle=float(np.mean(theta[valid])) if valid.any() else None,pair_loss_bound_numeric=float(np.dot(w,theta)/(2*np.pi)),raw_row_zero_functional_count=int(np.sum(np.all(np.abs(M@Z)<1e-9,axis=1))) if False else int(sum(not any(norm[abs(l)-1+(n if l<0 else 0)]>1e-8 for l in c) for c in C)))
 maj=np.array([int(cnt[i+1]>=cnt[-i-1]) for i in range(n)]);rng=np.random.default_rng(20261228+index);losses=[];mis=[];best=10**9;bestx=None
 for a in range(128):
  y=Z@rng.normal(size=dim);s=y[:n]>=0;t=y[n:]>=0
  # when one projected coordinate numerically zero, copy nonzero partner; both free default majority
  s[norm[:n]<1e-8]=t[norm[:n]<1e-8];t[norm[n:]<1e-8]=s[norm[n:]<1e-8]
  x=np.where(s==t,s,maj).astype(int);bad=sum(not any(bool(x[abs(l)-1])==(l>0) for l in c) for c in C);losses.append(bad);mis.append(int(np.sum(s!=t)))
  if bad<best:best=bad;bestx=x.tolist()
 assert best==sum(not any(bool(bestx[abs(l)-1])==(l>0) for l in c) for c in C);rec.update(status='measured_numeric_rounding_only',samples=128,minimum_actual_unsat=best,mean_actual_unsat=float(np.mean(losses)),mean_mismatches=float(np.mean(mis)),best_word=bestx,majority_unsat=sum(not any(bool(maj[abs(l)-1])==(l>0) for l in c) for c in C));out.append(rec);print({k:v for k,v in rec.items() if k!='best_word'},flush=True)
open(sys.argv[2],'w').write(json.dumps({'scope':'finite numerical split-literal kernel diagnostics; actual words verified; no SDP/rigorous angle bound, no hardness or generic result','records':out},indent=2)+'\n')
