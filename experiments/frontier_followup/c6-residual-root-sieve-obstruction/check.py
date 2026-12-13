from math import factorial,comb,prod
from itertools import combinations
import sympy as S
d=4;q=13
def hh(T,k):
 h=[1]+[0]*k
 for x in T:
  for j in range(1,k+1):h[j]+=x*h[j-1]
 return h
def mul(p,r,P):
 a=[0]*(len(p)+len(r)-1)
 for i,x in enumerate(p):
  for j,y in enumerate(r):a[i+j]=(a[i+j]+x*y)%P
 return a
for k in range(4):
 L=factorial(k+2)*prod(comb(d+i-1,i)*q**i for i in range(1,k+2))
 p=int(S.nextprime(L+1));R=[];rows=[];allsets=list(combinations(range(1,q+1),d))
 for T in allsets:
  h=hh(T,k+1)
  if S.Matrix([*rows,h[:k+1]]).rank()>len(rows):rows.append(h[:k+1]);R.append(-h[k+1])
  if len(rows)==k+1:break
 a=[int(x%p) for x in S.Matrix(rows).inv_mod(p)*S.Matrix(R)]+[1]
 exact=[]
 for T in allsets:
  h=hh(T,k+1);f=[0]*(d-1)+a;D=[1]
  for x in T:D=mul(D,[-x,1],p)
  for i in range(d+k,d-1,-1):
   A=f[i]%p
   for j in range(d+1):f[i-d+j]=(f[i-d+j]-A*D[j])%p
  ok=sum(x*y for x,y in zip(a,h))%p==0
  assert ok==(f[d-1]==0)
  if ok:exact.append((T,h))
 X=S.Matrix([h for T,h in exact]);v=X.nullspace()[0];t=S.symbols('t')
 cut=S.Poly(sum(c*comb(d+i-1,i)*t**i for i,c in enumerate(v)),t).real_roots()
 col=lambda j:sum(bool(r<j) for r in cut)
 assert all(len({col(x) for x in T})>=2 for T,h in exact)
 print(k,p,len(allsets),len(exact),X.rank(),len({col(x) for x in range(1,q+1)}))
