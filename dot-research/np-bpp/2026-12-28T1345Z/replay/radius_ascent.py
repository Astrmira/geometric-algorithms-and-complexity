import json,hashlib,sys,time
import numpy as np
from scipy.sparse import csr_matrix
from scipy.optimize import linprog
from fractions import Fraction
raw=open(sys.argv[1],'rb').read();assert hashlib.sha256(raw).hexdigest()=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e'
R=np.array(json.loads(raw)['rows']);N=len(R);mp=json.load(open(sys.argv[2]));vt=np.asarray(mp['material_types']);rt=np.asarray(mp['row_types']);Q=np.asarray(mp['quotient_rows']);d=len(Q);assert np.all(np.sort(vt[R],axis=1)==np.sort(Q[rt],axis=1));mult=np.bincount(vt);assert np.all(mult==24) and np.all(np.bincount(rt)==24)
A=csr_matrix((np.ones(3*d),(np.repeat(np.arange(d),3),Q.ravel())),shape=(d,d));b=np.ones(d);rec=[]
def solve(c):
 ans=linprog(-np.asarray(c,dtype=float),A_eq=A,b_eq=b,bounds=(0,1),method='highs',options={'time_limit':15.0,'dual_feasibility_tolerance':1e-8,'primal_feasibility_tolerance':1e-8})
 if not ans.success:return None
 x=[Fraction(float(t)).limit_denominator(1000000) for t in ans.x]
 if not all(0<=z<=1 for z in x) or not all(x[i]+x[j]+x[k]==1 for i,j,k in Q):return None
 return x
def energy(x):return sum(int(m)*v*(1-v) for m,v in zip(mult,x))
for seed in [103,211,307,401,503,601,701,809,907,1009,1103,1201,1301,1409,1511,1601]:
 rng=np.random.default_rng(seed);c=np.bincount(vt,weights=rng.standard_normal(N),minlength=d);x=solve(c);assert x is not None
 path=[str(energy(x))];end='cap';maxden=max(v.denominator for v in x)
 for it in range(30):
  # exact centered support direction from current true rational point
  obj=[int(m)*(v-Fraction(1,3)) for m,v in zip(mult,x)];y=solve(obj)
  if y is None:end='unverified';break
  # exact nondecrease requirement; numerical LP optimum status alone is not a proof
  e=energy(y)
  if e>=energy(x):end='no_strict_improvement';break
  assert sum(v*(w-z) for v,w,z in zip(obj,y,x))>=0
  x=y;path.append(str(e));maxden=max(maxden,max(v.denominator for v in x))
 assert all(x[vt[a]]+x[vt[b]]+x[vt[c]]==1 for a,b,c in R)
 out={'seed':seed,'energy_path':path,'termination':end,'max_denominator':maxden,'raw_rows_verified':N};rec.append(out);print(json.dumps(out),flush=True);open(sys.argv[3],'w').write(json.dumps({'N':N,'raw_sha256':hashlib.sha256(raw).hexdigest(),'scope':'verified repeated quotient only; fixed seeds; exact centered linear-support ascent, strict verified energy improvements; no target data or global optimality','records':rec},indent=2)+'\n')
