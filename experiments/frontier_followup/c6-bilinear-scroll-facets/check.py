from fractions import Fraction as F
from itertools import combinations
from random import Random
import math
p=65521
V=((0,0),(1,0),(0,1),(1,1))
D=[(i,j) for i in range(3) for j in range(3)]
def detmod(A):
 A=[list(x) for x in A];d=1
 for j in range(len(A)):
  i=next((i for i in range(j,len(A)) if A[i][j]%p),None)
  if i is None:return 0
  if i!=j:A[i],A[j]=A[j],A[i];d=-d
  a=A[j][j]%p;d=d*a%p;v=pow(a,-1,p)
  for i in range(j+1,len(A)):
   q=A[i][j]*v%p
   for k in range(j+1,len(A)):A[i][k]=(A[i][k]-q*A[j][k])%p
 return d%p
def minors(P):
 T=[[1,u,v,u*v] for u,v in P];n=0
 for k in (2,3,4):
  for ix in combinations(range(13),k):
   for js in combinations(range(1,4),k-1):
    if not detmod([[T[i][j] for j in (0,)+js] for i in ix]):return 0
    n+=1
 return n
def feats(x,z,y,t):
 assert math.isqrt(x)**2==x
 Y=y+t*math.isqrt(x)
 return [1,Y]+[x**i*z**j for i,j in D if i+j]+[Y*x**i*z**j for i,j in V[1:]]
def solve(A,b):
 M=[list(map(F,v))+[F(w)] for v,w in zip(A,b)];n=len(A)
 for j in range(n):
  i=next(i for i in range(j,n) if M[i][j]);M[i],M[j]=M[j],M[i]
  v=M[j][j];M[j]=[w/v for w in M[j]]
  for i in range(n):
   if i!=j:
    q=M[i][j];M[i]=[a-q*b for a,b in zip(M[i],M[j])]
 return [u[-1] for u in M]
def y_of(o,x,z):return sum(a*x**i*z**j for a,(i,j) in zip(o,V))
rng=Random(635);points=[];options=[(0,2,-3,1),(73,-1,3,2)];ct=0
for o in options:
 while True:
  P=[(rng.randrange(2,100)**2,rng.randrange(2,999)) for _ in range(13)];n=minors(P)
  if n and all(y_of(o,x,z)!=y_of(c,x,z) for x,z in P for c in options if c!=o):break
 points.extend((x,z,y_of(o,x,z)) for x,z in P);ct+=n
points.append((4,10,-53));q=max(max(x,z) for x,z,y in points);t=F(1,10*q)
U=[feats(*v,t) for v in points]
for m,o in enumerate(options):
 idx=list(range(13*m,13*m+13));A=[U[i] for i in idx]
 assert len(A[0])==13
 S=[(a[1]-y_of(o,x,z))**2-t**2*x for a,(x,z,y) in zip(U,points)]
 assert all(v==0 if i in idx else v>F(1,2) for i,v in enumerate(S))
 G=[sum(z*z for z in a[2:]) for a in U]
 h=solve(A,[G[i] for i in idx]);e=[g-sum(x*y for x,y in zip(h,a)) for a,g in zip(U,G)]
 b=max(1,max(map(abs,e)));lam=F(1,(1+math.ceil(b))*3)
 X=[(a[1],*tuple(lam*z for z in a[2:])) for a in U]
 f=solve([[1,*X[i]] for i in idx],[sum(z*z for z in X[i]) for i in idx])
 r=[sum(z*z for z in x)-sum(u*v for u,v in zip(f,(1,*x))) for x in X]
 assert all(v==s+lam**2*e0 for v,s,e0 in zip(r,S,e))
 assert all(v==0 if i in idx else v>F(1,4) for i,v in enumerate(r))
 for x,v in zip(X,r):
  w=sum(t*t for t in x);u=tuple(2*t/(1+w) for t in x)+(F(w-1,w+1),)
  assert sum(t*t for t in u)==1
  z=1-u[-1]
  assert 1+u[-1]-f[0]*z-sum(x*y for x,y in zip(f[1:],u[:-1]))==z*v
 print('facet',m,'checks',len(r),'dim',len(X[0])+1)
print('valid projected minors',ct,'sites',len(points))
