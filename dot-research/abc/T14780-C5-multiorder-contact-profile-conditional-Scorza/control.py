#!/usr/bin/env python3
"""Exact ordinary contact-profile witnesses from full real orthogonal complements."""
from fractions import Fraction as F
from itertools import combinations
from math import lcm
import json
Z=(0,)*4;ONE=(1,0,0,0)
def add(x,y):return tuple(a+b for a,b in zip(x,y))
def sub(x,y):return tuple(a-b for a,b in zip(x,y))
def sc(x,c):return tuple(a*c for a in x)
def conj(x):return (x[0],-x[1],-x[2],-x[3])
def mul(x,y):
 a,b,c,d=x;e,f,g,h=y
 return (a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e)
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def qnorm(x):return dot(x,x)
def norm(v):return sum(map(qnorm,v))
def qs(xs):
 s=Z
 for x in xs:s=add(s,x)
 return s
def inner(v,w):return qs(mul(conj(x),y) for x,y in zip(v,w))
def tensor(v,z):
 ell=len(v);D=norm(v)
 A=[[sub(sc(mul(x,conj(y)),F(1,D)),sc(ONE,F(1,ell) if i==j else 0)) for j,y in enumerate(v)] for i,x in enumerate(v)]
 B=[sc(mul(x,conj(z)),F(1,D)) for x in v]
 return A,B
def tnorm(X):
 A,B=X;return sum(qnorm(x) for row in A for x in row)+2*norm(B)
def tsub(X,Y):
 A,B=X;C,D=Y;return ([[sub(x,y) for x,y in zip(row,col)] for row,col in zip(A,C)],[sub(x,y) for x,y in zip(B,D)])
def nullspace(A):
 A=[list(map(F,row)) for row in A];h=len(A);w=len(A[0]);r=0;piv=[]
 for j in range(w):
  k=next((k for k in range(r,h) if A[k][j]),None)
  if k is None:continue
  A[r],A[k]=A[k],A[r];p=A[r][j];A[r]=[x/p for x in A[r]]
  for k in range(h):
   if k!=r and A[k][j]:
    z=A[k][j];A[k]=[x-z*y for x,y in zip(A[k],A[r])]
  piv.append(j);r+=1
  if r==h:break
 B=[]
 for j in range(w):
  if j in piv:continue
  v=[F(0)]*w;v[j]=F(1)
  for i,p in enumerate(piv):v[p]=-A[i][j]
  D=lcm(*(x.denominator for x in v))
  B.append([int(x*D) for x in v])
 return B
def normals(U,T,a):
 m=len(U[0]);E=[tuple(int(i==j) for i in range(4)) for j in range(a)]
 A=[]
 for i in T:
  cols=[mul(conj(x),e) for x in U[i] for e in E]
  A.extend([[q[k] for q in cols] for k in range(a)])
 B=nullspace(A);assert len(B)==a*(m-len(T))
 N=[[(tuple(v[j*a:(j+1)*a])+tuple([0]*(4-a))) for j in range(m)] for v in B]
 assert all(inner(U[i],nn)==Z for i in T for nn in N)
 return N
def center(N):
 ell=len(N[0])-1;B=0;WW=0
 HA=[[Z for j in range(ell)] for i in range(ell)];HB=[Z]*ell
 for nn in N:
  w,b=nn[:-1],nn[-1];B+=qnorm(b);WW+=norm(w)
  for i in range(ell):
   for j in range(ell):HA[i][j]=add(HA[i][j],mul(w[i],conj(w[j])))
   HB[i]=add(HB[i],mul(w[i],conj(b)))
 assert B>0
 for i in range(ell):HA[i][i]=sub(HA[i][i],sc(ONE,F(WW,ell)))
 C=([[sc(x,-F(1,B)) for x in row] for row in HA],[sc(x,-F(1,B)) for x in HB])
 rho=F(B,2);c0=F(ell-1,ell);c=F(WW,ell)-rho*c0
 R2=tnorm(C)-c/rho
 return C,R2,rho
def verify(B):
 a,m,U=B['a'],B['m'],[[tuple(q) for q in u] for u in B['U']];n=len(U)
 X=[tensor(u[:-1],u[-1]) for u in U];counts=[];total=0
 for s in range(1,m):
  count=0
  for T in combinations(range(n),s):
   N=normals(U,T,a);C,R2,rho=center(N);assert R2>=0
   pp=[]
   for u,x in zip(U,X):
    val=sum(qnorm(inner(nn,u)) for nn in N)/F(norm(u[:-1]))
    power=tnorm(tsub(x,C))-R2
    assert val==rho*power;pp.append(power)
   assert all(v==0 if i in T else v>0 for i,v in enumerate(pp))
   mar=min(v for i,v in enumerate(pp) if i not in T)/2
   assert R2+mar>0 and all(v-mar<0 if i in T else v-mar>0 for i,v in enumerate(pp))
   count+=1;total+=n
  counts.append(count)
 return {'a':a,'m':m,'n':n,'contact_size_counts':counts,'powers':total}
STOCKS=json.loads('[{"a":1,"m":3,"U":[[[1,0,0,0],[2,0,0,0],[-2,0,0,0]],[[1,0,0,0],[5,0,0,0],[0,0,0,0]],[[1,0,0,0],[0,0,0,0],[3,0,0,0]],[[1,0,0,0],[-4,0,0,0],[2,0,0,0]],[[1,0,0,0],[3,0,0,0],[-1,0,0,0]],[[1,0,0,0],[-1,0,0,0],[3,0,0,0]]]},{"a":2,"m":3,"U":[[[1,0,0,0],[0,-1,0,0],[-2,7,0,0]],[[1,0,0,0],[-4,6,0,0],[-4,6,0,0]],[[1,0,0,0],[-6,3,0,0],[1,2,0,0]],[[1,0,0,0],[0,-3,0,0],[-5,7,0,0]],[[1,0,0,0],[-2,7,0,0],[2,-7,0,0]],[[1,0,0,0],[1,2,0,0],[-4,7,0,0]],[[1,0,0,0],[2,6,0,0],[-6,-1,0,0]],[[1,0,0,0],[-1,4,0,0],[-6,7,0,0]],[[1,0,0,0],[4,0,0,0],[2,0,0,0]]]},{"a":4,"m":3,"U":[[[1,0,0,0],[7,7,0,-6],[-2,4,-4,-3]],[[1,0,0,0],[5,-3,-6,7],[3,4,7,6]],[[1,0,0,0],[7,-2,5,-7],[2,2,7,7]],[[1,0,0,0],[-7,7,-3,6],[2,5,-5,3]],[[1,0,0,0],[-6,2,6,0],[0,5,-3,4]],[[1,0,0,0],[6,-3,6,-4],[1,0,-4,3]],[[1,0,0,0],[-5,7,-2,5],[5,-1,1,4]],[[1,0,0,0],[-7,-2,0,-4],[-3,7,5,-1]],[[1,0,0,0],[4,-1,-3,-3],[-3,-1,1,-7]],[[1,0,0,0],[-2,1,0,7],[-7,4,1,7]],[[1,0,0,0],[4,5,0,2],[-6,3,7,-2]],[[1,0,0,0],[-7,2,3,0],[4,-1,1,4]],[[1,0,0,0],[-1,7,4,-7],[0,4,-4,-4]],[[1,0,0,0],[2,0,-7,-1],[6,-2,-1,-4]],[[1,0,0,0],[5,-2,-5,0],[4,-3,5,5]]]},{"a":1,"m":4,"U":[[[1,0,0,0],[5,0,0,0],[6,0,0,0],[-7,0,0,0]],[[1,0,0,0],[-2,0,0,0],[-7,0,0,0],[0,0,0,0]],[[1,0,0,0],[7,0,0,0],[1,0,0,0],[4,0,0,0]],[[1,0,0,0],[-7,0,0,0],[2,0,0,0],[-2,0,0,0]],[[1,0,0,0],[-6,0,0,0],[-4,0,0,0],[7,0,0,0]],[[1,0,0,0],[-5,0,0,0],[-2,0,0,0],[5,0,0,0]],[[1,0,0,0],[6,0,0,0],[-4,0,0,0],[4,0,0,0]],[[1,0,0,0],[-5,0,0,0],[-5,0,0,0],[2,0,0,0]],[[1,0,0,0],[2,0,0,0],[4,0,0,0],[3,0,0,0]],[[1,0,0,0],[6,0,0,0],[-1,0,0,0],[-2,0,0,0]]]},{"a":2,"m":4,"U":[[[1,0,0,0],[-7,-1,0,0],[2,-7,0,0],[6,1,0,0]],[[1,0,0,0],[-1,-7,0,0],[0,1,0,0],[7,-7,0,0]],[[1,0,0,0],[6,7,0,0],[-1,7,0,0],[7,-4,0,0]],[[1,0,0,0],[2,-7,0,0],[1,-1,0,0],[-6,5,0,0]],[[1,0,0,0],[4,2,0,0],[-5,5,0,0],[-5,3,0,0]],[[1,0,0,0],[2,-1,0,0],[3,-4,0,0],[0,2,0,0]],[[1,0,0,0],[6,6,0,0],[5,6,0,0],[7,6,0,0]],[[1,0,0,0],[1,3,0,0],[4,5,0,0],[1,-5,0,0]],[[1,0,0,0],[2,-5,0,0],[2,6,0,0],[6,6,0,0]],[[1,0,0,0],[-2,3,0,0],[3,-1,0,0],[4,-3,0,0]],[[1,0,0,0],[6,-5,0,0],[-3,4,0,0],[3,-1,0,0]],[[1,0,0,0],[-6,-2,0,0],[-5,-2,0,0],[-7,-5,0,0]],[[1,0,0,0],[7,5,0,0],[3,-4,0,0],[1,5,0,0]]]},{"a":4,"m":4,"U":[[[1,0,0,0],[-5,-1,2,1],[5,-6,-3,3],[2,-5,-4,-3]],[[1,0,0,0],[-3,5,7,-7],[-6,4,6,3],[0,-7,4,-5]],[[1,0,0,0],[0,2,2,0],[-1,-3,0,0],[5,2,-4,0]],[[1,0,0,0],[-7,3,1,-5],[-1,-2,1,-6],[2,-3,4,4]],[[1,0,0,0],[-6,0,5,-5],[-3,7,5,4],[5,1,0,-5]],[[1,0,0,0],[-5,-3,0,-1],[-6,-7,-5,5],[0,4,4,-7]],[[1,0,0,0],[3,6,-4,3],[7,-7,7,-4],[-6,2,2,-7]],[[1,0,0,0],[-6,-3,-1,2],[2,-7,0,-3],[-7,0,-7,-3]],[[1,0,0,0],[-3,-6,1,1],[7,5,4,-3],[-3,6,2,-1]],[[1,0,0,0],[4,-3,-3,0],[-6,3,-2,-6],[-4,-4,-1,-7]],[[1,0,0,0],[1,-4,2,5],[3,-7,-6,-5],[4,-7,-5,-1]],[[1,0,0,0],[-7,4,3,-2],[5,2,-3,7],[1,3,-4,-1]]]},{"a":1,"m":5,"U":[[[1,0,0,0],[-2,0,0,0],[3,0,0,0],[4,0,0,0],[-3,0,0,0]],[[1,0,0,0],[-7,0,0,0],[-3,0,0,0],[5,0,0,0],[-7,0,0,0]],[[1,0,0,0],[2,0,0,0],[-6,0,0,0],[7,0,0,0],[1,0,0,0]],[[1,0,0,0],[7,0,0,0],[-1,0,0,0],[-4,0,0,0],[-2,0,0,0]],[[1,0,0,0],[-4,0,0,0],[-4,0,0,0],[-5,0,0,0],[3,0,0,0]],[[1,0,0,0],[3,0,0,0],[7,0,0,0],[-6,0,0,0],[6,0,0,0]],[[1,0,0,0],[2,0,0,0],[3,0,0,0],[2,0,0,0],[4,0,0,0]],[[1,0,0,0],[3,0,0,0],[3,0,0,0],[7,0,0,0],[-6,0,0,0]],[[1,0,0,0],[0,0,0,0],[-4,0,0,0],[7,0,0,0],[1,0,0,0]],[[1,0,0,0],[1,0,0,0],[4,0,0,0],[3,0,0,0],[1,0,0,0]],[[1,0,0,0],[-7,0,0,0],[7,0,0,0],[-7,0,0,0],[2,0,0,0]],[[1,0,0,0],[-3,0,0,0],[1,0,0,0],[-2,0,0,0],[-2,0,0,0]]]}]')
if __name__=='__main__':
 for B in STOCKS:print('CHECK '+json.dumps(verify(B),separators=(',',':')))
 print('PASS')
