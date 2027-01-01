#!/usr/bin/env python3
"""Two genuinely inequivalent Lorentz quadric charts with exact real ordinary r-balls."""
from fractions import Fraction as F
from itertools import combinations
from math import lcm
import random,json
def mat(m):return [[F(0)]*m for _ in range(m)]
def add(A,B,c=1):return [[a+c*b for a,b in zip(x,y)] for x,y in zip(A,B)]
def sc(A,c):return [[c*a for a in x] for x in A]
def inner(A,B):return sum(a*b for x,y in zip(A,B) for a,b in zip(x,y))
def outer(u):return [[a*b for b in u] for a in u]
def normq(M,w):
 m=len(M);return sum(w[i][j]*(M[i][i]*M[j][j]-M[i][j]**2) for i in range(m) for j in range(i+1,m))
def pol(A,B,w):return (normq(add(A,B),w)-normq(A,w)-normq(B,w))/2
def solve(A,b):
 A=[list(map(F,row))+[F(x)] for row,x in zip(A,b)];n=len(A)
 for i in range(n):
  j=next((j for j in range(i,n) if A[j][i]),None);assert j is not None
  A[i],A[j]=A[j],A[i];v=A[i][i];A[i]=[x/v for x in A[i]]
  for j in range(n):
   if j!=i and A[j][i]:
    z=A[j][i];A[j]=[x-z*y for x,y in zip(A[j],A[i])]
 return tuple(row[-1] for row in A)
def nullspace(U):
 A=[list(map(F,u)) for u in U];n=len(A);m=len(A[0]);r=0;piv=[]
 for j in range(m):
  i=next((i for i in range(r,n) if A[i][j]),None)
  if i is None:continue
  A[r],A[i]=A[i],A[r];v=A[r][j];A[r]=[x/v for x in A[r]]
  for i in range(n):
   if i!=r and A[i][j]:
    z=A[i][j];A[i]=[x-z*y for x,y in zip(A[i],A[r])]
  piv.append(j);r+=1
  if r==n:break
 V=[]
 for j in range(m):
  if j in piv:continue
  v=[F(0)]*m;v[j]=F(1)
  for i,p in enumerate(piv):v[p]=-A[i][j]
  D=lcm(*(x.denominator for x in v));V.append(tuple(int(x*D) for x in v))
 return V,r
def dot(u,v):return sum(x*y for x,y in zip(u,v))
def diff(u,v):return tuple(x-y for x,y in zip(u,v))
def gn(x,G):return sum(x[i]*x[j]*G[i][j] for i in range(len(x)) for j in range(len(x)))
def stock(m,n,seed):
 R=random.Random(seed);U=[]
 while len(U)<n:
  v=(1,)+tuple(R.randint(-8,8) for _ in range(m-1))
  if v in U:continue
  # Generic vector independence incl pole for any <=m-1; exact rank check.
  pole=(0,)*(m-1)+(1,)
  if any(nullspace(list(T)+[v])[1]!=len(T)+1 for T in combinations(U,min(m-1,len(U)))):continue
  if any(nullspace(list(T)+[v,pole])[1]!=len(T)+2 for T in combinations(U,min(m-2,len(U)))):continue
  U.append(v)
 return U
def bank(m,eps,U):
 n=len(U);d=m*(m+1)//2-2
 w=[[F(1)]*m for i in range(m)];w[0][1]=w[1][0]=1+eps
 h=mat(m);h[0][0]=1;e=mat(m);e[-1][-1]=1
 assert normq(h,w)==normq(e,w)==0 and pol(h,e,w)==F(1,2)
 basis=[]
 for i in range(1,m-1):
  B=mat(m);B[i][i]=1;B[0][0]=-1;B[-1][-1]=-w[0][i];basis.append(B)
 for i,j in combinations(range(m),2):
  B=mat(m);B[i][j]=B[j][i]=1;basis.append(B)
 assert len(basis)==d
 assert all(pol(B,h,w)==pol(B,e,w)==0 for B in basis)
 G=[[-pol(B,C,w) for C in basis] for B in basis]
 # Exact LDL positivity.
 A=[row[:] for row in G]
 for k in range(d):
  p=A[k][k];assert p>0
  for i in range(k+1,d):
   for j in range(k+1,d):A[i][j]-=A[i][k]*A[k][j]/p
 X=[];D=[]
 for u in U:
  M=outer(u);a=2*pol(M,e,w);b=2*pol(M,h,w);assert a>0 and normq(M,w)==0
  Z=add(add(M,h,-a),e,-b)
  x=tuple(F(Z[i][i],a) for i in range(1,m-1))+tuple(F(Z[i][j],a) for i,j in combinations(range(m),2))
  assert gn(x,G)==-normq(Z,w)/(a*a)==b/a
  X.append(x);D.append(a)
 counts=[];powerchecks=0
 for s in range(1,m):
  cnt=0
  for T in combinations(range(n),s):
   V,r=nullspace([U[i] for i in T]);assert r==s and len(V)==m-s
   N=mat(m)
   for v in V:N=add(N,outer(v))
   rho=inner(N,e);A0=inner(N,h);L=[inner(N,B) for B in basis]
   assert rho>0
   center=solve(G,[-l/(2*rho) for l in L])
   R2=gn(center,G)-A0/rho;assert R2>=0
   pp=[]
   for u,x,a in zip(U,X,D):
    val=F(sum(dot(v,u)**2 for v in V),a)
    p=gn(diff(x,center),G)-R2
    assert p*rho==val;pp.append(p)
   assert all(p==0 if i in T else p>0 for i,p in enumerate(pp))
   mar=min(p for i,p in enumerate(pp) if i not in T)/2
   assert R2+mar>0 and all(p-mar<0 if i in T else p-mar>0 for i,p in enumerate(pp))
   powerchecks+=n;cnt+=1
  counts.append(cnt)
 assert (w[0][1]*w[2][3]==w[0][2]*w[1][3])==(eps==0)
 return {'m':m,'eps':str(eps),'d':d,'n':n,'contact_counts':counts,'powers':powerchecks}
if __name__=='__main__':
 for m in (4,5):
  U=stock(m,m+3,11537+m)
  print('STOCK '+json.dumps(U,separators=(',',':')))
  for eps in (F(0),F(1,2),F(1,3)):
   print('CHECK '+json.dumps(bank(m,eps,U),separators=(',',':')))
 print('PASS')
