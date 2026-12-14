from fractions import Fraction as F
from itertools import product
from math import factorial
def det(A, rows=False):
 A=[list(map(F,a))for a in A];ri=list(range(len(A)));piv=0;d=F(1)
 for i in range(len(A[0])):
  u=next((j for j in range(piv,len(A))if A[j][i]),None)
  if u is None:return [] if rows else F(0)
  if u!=piv:A[u],A[piv]=A[piv],A[u];ri[u],ri[piv]=ri[piv],ri[u];d=-d
  f=A[piv][i];d*=f;A[piv]=[x/f for x in A[piv]]
  for j in range(piv+1,len(A)):
   h=A[j][i]
   if h:A[j]=[a-h*b for a,b in zip(A[j],A[piv])]
  piv+=1
 return ri[:piv] if rows else d
for s in range(1,6):
 r=3*s+3
 P=[lambda x:0]+[lambda x,j=j,sg=sg:sg*x**j for j in range(s+1)for sg in (-1,1)]+[lambda x,j=j:x**j+x**(j+1)for j in range(s)]
 points=list(product(range(1,2*s+2),range(3)))
 S=[[t-p(x)for p in P]for x,t in points]
 A=[[m*m for m in v]for v in S];rho=max(abs(u)for v in S for u in v);M=rho*rho
 ix=det(A,True);B=[A[i]for i in ix]
 R=2*r*factorial(r)*(M+1)**r+1
 E=[[(F(-1,2)if (points[i][0]+j)%2 else F(1,2))*m/R for j,m in enumerate(S[i])]for i in ix]
 bd=det(B);ad=det([[v+e for v,e in zip(a,b)]for a,b in zip(B,E)])
 assert len(ix)==r and bd.denominator==1 and abs(bd)>=1 and abs(ad-bd)<F(1,2)
 print(s,r,len(points),rho,abs(int(bd)))
