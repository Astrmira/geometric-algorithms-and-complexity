#!/usr/bin/env python3
# Exact standalone replay (standard library only).
from fractions import Fraction as F
from itertools import combinations
import json
W="ABCADACEBECDE"
T=[0,1,2,3,5,7,8,9,10,13,14,15,17]
R=[[0,0,1,837312],[1,1,0,1122345],[1,1,2,22880],[2,2,0,2269680],[3,0,2,3222912],[3,0,3,736533],[4,3,0,1808247],[5,0,3,403515],[6,2,1,981936],[6,2,3,967792],[7,4,1,1253595],[8,1,4,2355472],[9,4,1,427854],[9,4,2,3185056],[10,2,4,2211440],[11,3,4,678888],[12,4,3,379295]]
P=[[0,0,0,0],[768,1528,485,42],[775,1234,517,64],[471,898,506,87],[408,2289,0,133]]
def runs(s):
 return ''.join(x for i,x in enumerate(s) if i==0 or x!=s[i-1])
labels=sorted(set(W));assert len(labels)==5
assert W==runs(W) and all(x<y for x,y in zip(T,T[1:]))
projections={a+b:runs(''.join(x for x in W if x in (a,b))) for a,b in combinations(labels,2)}
assert max(map(len,projections.values()))==4
bal=[[0]*4 for _ in labels]
A=[[F(0)]*17 for _ in range(17)]
for j,(i,k,l,w) in enumerate(R):
 assert w>0 and k!=l and W[i]==labels[k]
 for d in range(4):
  v=T[i]**d;bal[k][d]+=w*v;bal[l][d]-=w*v
  if k:A[4*(k-1)+d][j]=F(v)
  if l:A[4*(l-1)+d][j]=-F(v)
 A[16][j]=F(1)
assert not any(map(any,bal))
def inverse(M):
 n=len(M);a=[list(r)+[F(i==j)for j in range(n)]for i,r in enumerate(M)]
 det=F(1)
 for i in range(n):
  j=next(j for j in range(i,n)if a[j][i])
  if i!=j:a[i],a[j]=a[j],a[i];det=-det
  z=a[i][i];det*=z;a[i]=[x/z for x in a[i]]
  for j in range(n):
   if j!=i:
    z=a[j][i];a[j]=[x-z*y for x,y in zip(a[j],a[i])]
 return det,[r[n:]for r in a]
det,B=inverse(A);assert det
assert all(sum(B[i][j]*A[j][k]for j in range(17))==int(i==k)for i in range(17)for k in range(17))
Wgt=[r[3]for r in R];total=sum(Wgt)
assert all(sum(A[i][j]*Wgt[j]for j in range(17))== (total if i==16 else 0)for i in range(17))
C=[]
for a in range(17):
 z=F(0)
 for j,(i,k,l,w) in enumerate(R):
  for d in range(1,4):
   q=(B[a][4*(k-1)+d] if k else 0)-(B[a][4*(l-1)+d] if l else 0)
   z+=abs(q)*d*(abs(T[i])+1)**(d-1)*F(w,Wgt[a])
 C.append(z)
eps=F(1,300000)
assert 3*eps*max(C)<1
# Chronological sample points in the other realization are i-6.
M=[]
for i,x in enumerate(W):
 t=i-6;v=[sum(p[d]*t**d for d in range(4))for p in P]
 k=labels.index(x)
 M.append(min(v[k]-v[j]for j in range(5)if j!=k))
assert min(M)>0
print(json.dumps({"word":W,"sample_times":T,"pair_projections":projections,"certificate_rows":len(R),"coefficient_balance":bal,"weight_sum":total,"minor_det":str(det),"max_relative_perturbation_coefficient":str(max(C)),"robust_epsilon":str(eps),"equal_times":[i-6 for i in range(13)],"equal_time_coefficients":P,"equal_time_margins":M,"equal_time_min":min(M)},indent=2))
