# Predeclared first exact-zero-cone source control. Try one deleted original clause; locks make it SAT.
# Strict positive margin candidate only; exact integer check accepted; failure UNKNOWN.
import sys,json,itertools,numpy as np
from scipy.optimize import linprog
from scipy.sparse import lil_matrix,csr_matrix,vstack
D=json.load(open(sys.argv[1]));F=D['formulas'][int(sys.argv[3])];C=F['clauses'];n=max(abs(l) for c in C for l in c);m=len(C);A=lil_matrix((m,n+1));obj=[0]*n+[-1]
for j,c in enumerate(C):
 for l in c:A[j,abs(l)-1]=-1 if l>0 else 1
 A[j,n]=1
A=A.tocsr();attempts=0;best=0;result=None
for r,c in enumerate(C):
 base=A[[j for j in range(m) if j!=r]]
 for vals in itertools.product((0,1),repeat=3):
  if not any(bool(v)==(l>0) for l,v in zip(c,vals)):continue
  locks=lil_matrix((3,n+1))
  for i,(l,v) in enumerate(zip(c,vals)):locks[i,abs(l)-1]=-1 if v else 1;locks[i,n]=1
  z=linprog(c=obj,A_ub=vstack((base,locks.tocsr())),b_ub=np.zeros(m+2),bounds=[(-1,1)]*n+[(0,3)],method='highs');attempts+=1
  if not z.success:continue
  best=max(best,float(z.x[-1]));y=np.rint(z.x[:n]*10**9).astype(np.int64).tolist()
  if any(sum(y[abs(l)-1]*(1 if l>0 else -1) for l in s)<=0 for j,s in enumerate(C) if j!=r):continue
  if any(y[abs(l)-1]*(1 if v else -1)<=0 for l,v in zip(c,vals)):continue
  w=[int(a>=0) for a in y];assert all(any(bool(w[abs(l)-1])==(l>0) for l in s) for s in C)
  result={'deleted_clause':r,'pin_values':vals,'integer_vector':y,'word':w,'minimum_kept_margin':min(sum(y[abs(l)-1]*(1 if l>0 else -1) for l in s) for j,s in enumerate(C) if j!=r)};break
 if result:break
 if (r+1)%40==0:print('checked',r+1,'attempts',attempts,flush=True)
out={'seed':F['seed'],'status':'exact_YES_one_clause_geometric_backdoor' if result else 'one_clause_strict_method_UNKNOWN','LP_proposals':attempts,'best_numeric_margin':best,'certificate':result};open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n');print({k:v for k,v in out.items() if k!='certificate'},flush=True)
