from fractions import Fraction as F
from itertools import combinations,product
import random,math
rng=random.Random(813)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def mul(a,z):return tuple(x*z for x in a)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def det(A):
 A=[list(map(F,row)) for row in A];n=len(A)
 if n==0:return F(1)
 v=F(1)
 for i in range(n):
  k=next((j for j in range(i,n) if A[j][i]),None)
  if k is None:return F(0)
  if k!=i:A[i],A[k]=A[k],A[i];v=-v
  p=A[i][i];v*=p
  for j in range(i+1,n):
   t=A[j][i]/p
   if t:
    for l in range(i+1,n):A[j][l]-=t*A[i][l]
  # Entries left of pivot are ignored.
 return v
def solve(A,b):
 n=len(A);V=[list(map(F,row))+[F(y)] for row,y in zip(A,b)]
 for i in range(n):
  k=next(j for j in range(i,n) if V[j][i]);V[i],V[k]=V[k],V[i];p=V[i][i];V[i]=[v/p for v in V[i]]
  for j in range(n):
   if j!=i:
    p=V[j][i]
    if p:V[j]=[x-p*y for x,y in zip(V[j],V[i])]
 return tuple(row[-1] for row in V)
def generic(v,B,d):
 if len(B)<d-1:
  # Independence of smaller subset via Gram determinant.
  L=B+[v];return det([[dot(a,b) for b in L] for a in L])!=0
 return all(det(list(I)+[v]) for I in combinations(B,d-1))
def perturb(v):
 return tuple(x+F(rng.randrange(-7,8),100000) for x in v)
def sample(v,B,d,extra=lambda w:True):
 for _ in range(10000):
    w=perturb(v)
    if generic(w,B,d) and extra(w):return w
 raise AssertionError('generic sample failure')
def positive_cone(v,L):
 return all(c>0 for c in solve(list(zip(*L)),v))
def hemi(D,d):
 reps=set();n=len(D)
 for I in combinations(range(n),d-1):
    V=[D[i] for i in I]
    u=tuple((-1)**j*det([row[:j]+row[j+1:] for row in V]) for j in range(d));assert any(u)
    G=[[dot(a,b) for b in V] for a in V]
    for ss in product((-1,1),repeat=d-1):
       coef=solve(G,ss);h=tuple(sum(x*v[j] for x,v in zip(coef,V)) for j in range(d))
       assert all(dot(h,v)==s for v,s in zip(V,ss))
       for sign in (-1,1):
          g=mul(u,sign)
          # Determine chamber from sign of the infinitesimal strict perturbation:
          # all nonincident dots nonzero; incident signs exactly ss.
          mask=0
          for j,v in enumerate(D):
             a=dot(g,v)
             if j in I:assert a==0;a=dot(h,v)
             else:assert a!=0
             if a<0:mask|=1<<j
          reps.add(mask)
 return reps

for d in (2,3,4):
 k=d-1;E=[];W=[]
 for j in range(k):
    e=tuple(F(1 if i==0 or j and i==j else 0) for i in range(d));E.append(e);W.append(e[:-1]+(F(1),))
 B=list(E);G=[]
 for t in range(k):
    L=[]
    for w in W:
       v=sample(w,B,d,lambda v:v[0]>0 and v[-1]>0);L.append(v);B.append(v)
    G.append(L)
 M=[]
 for e in E:
    v=tuple(e[i]+sum(w[i] for w in W) for i in range(d))
    L=[]
    for _ in range(k):
       p=sample(v,B,d,lambda p:p[0]>0 and p[-1]>0 and all(positive_cone(p,[e]+group) for group in G));L.append(p);B.append(p)
    M.append(L)
 D=E+[v for L in M for v in L]+[v for L in G for v in L];n=len(D);m=k+k*k
 assert all(det(list(I)) for I in combinations(D,d))
 assert all(positive_cone(v,[e]+group) for e,L in zip(E,M) for v in L for group in G)
 s=F(1,1000);epsilon=s**(2*m+3);B0=-s**(2*m+1);powers=[]
 for i,v in enumerate(D,1):
    rho=s**(2*i);q=epsilon*sum(x*x for x in v[:-1])+v[-1]**2
    powers.append(rho*q+B0*v[0])
 H=sum((p<0)<<i for i,p in enumerate(powers));assert all(p for p in powers)
 expect=(1<<k)-1 | (((1<<(n-m))-1)<<m);assert H==expect
 S=hemi(D,d);R={0}
 for mask in S:
    for a in range(n):
       for b in range(a,n):R.add(mask&(((1<<(b-a+1))-1)<<a))
 err=min((H^v).bit_count() for v in R);assert err==k
 print('d',d,'stock',n,'full rank tuples',math.comb(n,d),'positive cone tests',k**3,'hemisphere chambers',len(S),'interval masks',len(R),'actual hit mask',H,'exact min error',err,flush=True)
