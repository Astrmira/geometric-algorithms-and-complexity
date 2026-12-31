"""Exact general family; reconstruct every actual affine deletion and test every chord constraint."""
from fractions import Fraction as F
def stock(p):
 return [(i,i+1,0,0) for i in range(p-1)]+[(i+1,i,-1,-1) for i in range(p-1)]+[(p-1,0,1,2)]
def weights(n,k):
 if n-1<=k<2*n-2:
  i=k-(n-1);return [n-j if j<=i else 4*n-j for j in range(n)]
 return [n-j for j in range(n)]
nfit=0;chk=0
for p in range(2,14):
 A=stock(p);assert len(A)==2*p-1
 # Construct an explicit strict global dual using the long cycle plus downhill currents.
 # Choose reverse 2-cycle multipliers decreasing from 2 towards 1.
 C=[[0]*p for a in A]
 for j,(g,f,u,l) in enumerate(A):C[j][g]+=u;C[j][f]-=l
 T=[F(0) for _ in range(p)]
 for k in list(range(p-1))+[2*p-2]:
  for j in range(p):T[j]+=C[k][j]
 for i in range(p-1):
  t=2-F(i+1,p)
  for j in range(p):T[j]+=t*(C[i][j]+C[i+p-1][j])
 assert all(v==-F(1,p) for v in T)
 for k in range(len(A)):
  L=weights(p,k);beta=[F(0)]*p;eps=F(1,2*p)
  for step in range(p):
   for j,(g,f,u,l) in enumerate(A):
    if k!=j:beta[f]=min(beta[f],beta[g]+u*L[g]-l*L[f]-eps)
  assert all(beta[g]+u*L[g]-l*L[f]-beta[f]>=eps for j,(g,f,u,l) in enumerate(A) if j!=k)
  for omit in ('upper','lower'):
   Z=[]
   for j,(g,f,u,l) in enumerate(A):
    low=beta[f]+l*L[f];high=beta[g]+u*L[g]
    Z.append((high+low)/2 if j!=k else (low+1 if omit=='upper' else high-1))
   master=[(0,0),(0,1)]+[(j+1,(j+1)*z) for j,z in enumerate(Z)]
   assert len(master)==2*p+1
   imgs=[[(x,(F(y)-beta[f]*x)/L[f]) for x,y in master] for f in range(p)]
   for j,(g,f,u,l) in enumerate(A):
    x1,y1=imgs[g][j+2];x2,y2=imgs[f][j+2];assert x1==x2==j+1
    if j!=k or omit!='upper':assert y1/x1<u;chk+=1
    if j!=k or omit!='lower':assert y2/x2>l;chk+=1
   nfit+=1
print('p=2..13: exact negative dual = -1/p on every active frame; %d physical deletion fits; %d strict endpoint checks.'%(nfit,chk))
