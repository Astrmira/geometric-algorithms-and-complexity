# Exact positive stress + full column rank proves signed cone is {0}; not a SAT NO certificate.
import json,sys,math,collections
import numpy as np
from scipy.optimize import linprog
from sympy import Matrix
from sympy.polys.matrices import DomainMatrix
D=json.load(open(sys.argv[1]));P=json.load(open(sys.argv[2]));out=[];p=1000003
for F,R in zip(D['formulas'],P['records']):
 if R['status']=='exact_strict_cone_YES':continue
 C=F['clauses'];n=max(abs(l) for c in C for l in c);m=len(C);A=[[0]*n for _ in C]
 for j,c in enumerate(C):
  for l in c:A[j][abs(l)-1]=1 if l>0 else -1
 af=np.asarray(A,dtype=float);Aeq=np.concatenate([np.vstack([af.T,np.ones(m)]),np.zeros((n+1,1))],axis=1);ineq=np.concatenate([-np.eye(m),np.ones((m,1))],axis=1)
 z=linprog(np.r_[np.zeros(m),-1],A_ub=ineq,b_ub=np.zeros(m),A_eq=Aeq,b_eq=np.r_[np.zeros(n),1],bounds=[(0,None)]*(m+1),method='highs')
 rec={'seed':F['seed'],'LP_status':z.status,'LP_positive_stress_margin':float(z.x[-1]) if z.success else None}
 piv={};ids=[]
 for j,r in enumerate(A):
  v=[x%p for x in r]
  for i,w in sorted(piv.items()):
   if v[i]:k=v[i];v=[(a-k*b)%p for a,b in zip(v,w)]
  i=next((i for i,x in enumerate(v) if x),None)
  if i is not None:
   k=pow(v[i],-1,p);piv[i]=[a*k%p for a in v];ids.append(j)
 rec.update(rank_mod_prime=len(ids),prime=p,pivot_original_rows=ids)
 if not z.success or z.x[-1]<=0 or len(ids)!=n:rec['status']='UNKNOWN';out.append(rec);continue
 q=[round(a*10**12) for a in z.x[:m]];res=[-sum(q[j]*A[j][i] for j in range(m)) for i in range(n)]
 B=Matrix([A[j] for j in ids]).T;num,den=DomainMatrix.from_Matrix(B).solve_den(DomainMatrix.from_Matrix(Matrix(res)));den=int(den);v=[int(q*den) for q in q];nn=[int(x) for x in num.to_Matrix()]
 for j,a in zip(ids,nn):v[j]+=a
 if den<0:v=[-a for a in v]
 g=math.gcd(*v);v=[a//g for a in v]
 if min(v)>0 and all(sum(v[j]*A[j][i] for j in range(m))==0 for i in range(n)):
  rec.update(status='exact_positive_stress_full_column_rank_cone_zero',positive_stress_integer=[str(a) for a in v],max_coefficient_bits=max(a.bit_length() for a in v),min_coefficient_bits=min(a.bit_length() for a in v))
 else:rec['status']='UNKNOWN'
 out.append(rec);print(F['seed'],rec['status'],len(ids),rec.get('max_coefficient_bits'),flush=True)
open(sys.argv[3],'w').write(json.dumps({'scope':'known linear autarky cone exact zero certificate, NO only for cone method not SAT','records':out},indent=2)+'\n')
