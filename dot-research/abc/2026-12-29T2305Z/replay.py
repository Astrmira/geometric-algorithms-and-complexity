#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
import random
def D(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def mul(t,a):return t*a[0],t*a[1]
def add(a,b):return a[0]+b[0],a[1]+b[1]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def act(M,x):return tuple(dot(row,x) for row in M)
def strict(n,r):
 for i,j,k in combinations(range(n),3):
  a,b,c=r[i,j],r[i,k],r[j,k]
  q=(D(a,b),D(b,c),D(a,c))
  if not(q[0]*q[1]>0 and q[0]*q[2]>0):return False
 return True
def recover(U,V,A=((0,1),(0,2),(1,2))):
 a,b,c=A;u,v,w=[U[k] for k in A];x,y,z=[V[k] for k in A]
 alpha,beta=F(D(w,v),D(u,v)),F(D(u,w),D(u,v))
 gamma,delta=F(D(z,y),D(x,y)),F(D(x,z),D(x,y))
 assert gamma/alpha>0 and delta/beta>0
 X=mul(gamma/alpha,x);Y=mul(delta/beta,y)
 def t(p):return add(mul(F(D(p,v),D(u,v)),X),mul(F(D(u,p),D(u,v)),Y))
 col1,col2=t((1,0)),t((0,1))
 return ((col1[0],col2[0]),(col1[1],col2[1]))
def coord(U,e,A=((0,1),(0,2),(1,2))):
 a,b,c=A
 return D(U[a],U[c])*D(U[b],U[e]),D(U[b],U[c])*D(U[a],U[e])
def bad(U,V):return [e for e in U if D(coord(U,e),coord(V,e))]
def kappa_sum(T):
 return F(sum(x*x for row in T for x in row),abs(D(*T)))
rng=random.Random(432714)
cases=rescaled=neg=tests=0
for n in range(3,10):
 for j in range(30):
  while True:
   p=[(i*5+rng.randrange(5),rng.randrange(-350,351)) for i in range(n)]
   raw={(i,j):sub(p[j],p[i]) for i,j in combinations(range(n),2)}
   if strict(n,raw):break
  while True:
   M=tuple(tuple(rng.randrange(-10,11) for _ in range(2)) for _ in range(2))
   if D(*M)>0:break
  U={e:mul(F(rng.randrange(1,16),rng.randrange(1,19)),v) for e,v in raw.items()}
  V={e:mul(F(rng.randrange(1,16),rng.randrange(1,19)),act(M,v)) for e,v in raw.items()}
  T=recover(U,V)
  assert D(*T)>0 and bad(U,V)==[] and kappa_sum(M)==kappa_sum(T)
  for e in U:
   w=act(T,U[e])
   assert D(w,V[e])==0 and dot(w,V[e])>0
   W=dict(V);W[e]=mul(-1,W[e])
   assert bad(U,W)==[] and dot(w,W[e])<0
   neg+=1
  cases+=1;rescaled+=len(U)
  for e in U:
   if e in ((0,1),(0,2),(1,2)):continue
   v=V[e]
   for k in range(1,100):
    W=dict(V);W[e]=add(v,mul(F(1,2**k),(-v[1],v[0])))
    if strict(n,W):break
   else:raise AssertionError
   assert bad(U,W)==[e]
   tests+=1
for k in range(1,30):
 T=((F(k,7),0),(0,F(1,3)))
 kap=max(F(3*k,7),F(7,3*k))
 assert kappa_sum(T)==kap+1/kap
print('rational transformed stocks',cases,'independently rescaled edge-ray pairs',rescaled,'antiparallel sign controls',neg,'single-projective-equation failures',tests,'exact diagonal anisotropy controls',29)
