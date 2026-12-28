# Fixed first prior local SATLIB SAT/NO pair (labels not used by certificate acquisition).
# Disjoint exact stress supports block strict cone after fewer row deletions than stress count.
import tarfile,re,hashlib,json,sys,collections,math
import numpy as np
from scipy.optimize import linprog
from sympy import Matrix
from sympy.polys.matrices import DomainMatrix
base=sys.argv[1];out=[];prime=1000003
for name,member in [('uf50-218.tar.gz','uf50-01.cnf'),('uuf50-218.tar.gz','UUF50.218.1000/uuf50-01.cnf')]:
 with tarfile.open(base+'/'+name) as t:raw=t.extractfile(member).read()
 C=[];n=None
 for line in raw.decode().splitlines():
  if not line or line[0] in 'c%0':continue
  if line.startswith('p '):n=int(line.split()[2]);continue
  vals=[int(x) for x in line.split()];
  if vals and vals[-1]==0:C.append(vals[:-1])
 assert n==50 and len(C)==218 and all(len(c)==3 and len(set(map(abs,c)))==3 for c in C);m=len(C)
 A=[[0]*n for c in C]
 for j,c in enumerate(C):
  for l in c:A[j][abs(l)-1]=1 if l>0 else -1
 rec={'source_sha256':hashlib.sha256(raw).hexdigest(),'filename':member,'n':n,'m':m,'clauses':C,'groups':[]}
 # Fixed odd/even division (no tuning). Exact stress on a group proposed by max min LP.
 for parity in [0,1]:
  ids=list(range(parity,m,2));k=len(ids);af=np.asarray([A[j] for j in ids],dtype=float)
  ae=np.concatenate([np.vstack([af.T,np.ones(k)]),np.zeros((n+1,1))],axis=1);ineq=np.concatenate([-np.eye(k),np.ones((k,1))],axis=1)
  z=linprog(np.r_[np.zeros(k),-1],A_ub=ineq,b_ub=np.zeros(k),A_eq=ae,b_eq=np.r_[np.zeros(n),1],bounds=[(0,None)]*(k+1),method='highs');r={'parity':parity,'status':'UNKNOWN','LP_status':z.status,'numeric_margin':float(z.x[-1]) if z.success else None}
  if z.success:
   # If strict positive margin unavailable, attempt exact rational kernel on positive numerical support.
   support=[j for j,v in zip(ids,z.x[:k]) if v>1e-10];piv={};basis=[]
   for j in support:
    v=[x%prime for x in A[j]]
    for i,w in sorted(piv.items()):
     if v[i]:c=v[i];v=[(a-c*b)%prime for a,b in zip(v,w)]
    i=next((i for i,x in enumerate(v) if x),None)
    if i is not None:
     c=pow(v[i],-1,prime);piv[i]=[a*c%prime for a in v];basis.append(j)
   # Full rank subset permits exact residual cancellation. Otherwise do not infer.
   if basis:
    keys=sorted(piv);q={j:round(z.x[ids.index(j)]*10**12) for j in support};res=[-sum(q[j]*A[j][i] for j in support) for i in range(n)];B=Matrix([[A[j][i] for i in keys] for j in basis]).T
    num,den=DomainMatrix.from_Matrix(B).solve_den(DomainMatrix.from_Matrix(Matrix([res[i] for i in keys])));den=int(den);v={j:a*den for j,a in q.items()}
    for j,u in zip(basis,num.to_Matrix()):v[j]+=int(u)
    if den<0:v={j:-a for j,a in v.items()}
    if min(v.values())>=0 and any(v.values()) and all(sum(v[j]*A[j][i] for j in v)==0 for i in range(n)):
     v={j:a for j,a in v.items() if a};g=math.gcd(*v.values());v={j:a//g for j,a in v.items()};r.update(status='exact_stress',support=len(v),integer_stress={j:str(a) for j,a in v.items()})
  rec['groups'].append(r)
 rec['strict_backdoor_deletion_lower_bound']=sum(r['status']=='exact_stress' for r in rec['groups']);out.append(rec);print(member,[(r['status'],r.get('support'),r['numeric_margin']) for r in rec['groups']],rec['strict_backdoor_deletion_lower_bound'],flush=True)
open(sys.argv[2],'w').write(json.dumps({'scope':'fixed prior SATLIB two source cases; disjoint exact stress supports certify strict-cone deletion lower bound only; no SAT/NO inference','records':out},indent=2)+'\n')
