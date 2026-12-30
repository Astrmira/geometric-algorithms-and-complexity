from fractions import Fraction as Q
from random import Random
from math import floor
from itertools import product
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def add(x,y):return [a+b for a,b in zip(x,y)]
def sub(x,y):return [a-b for a,b in zip(x,y)]
def mul(c,x):return [c*a for a in x]
def norm2(x):return dot(x,x)
def norm1(x):return sum(map(abs,x))
def H(v,x):return sub(x,mul(2*dot(v,x)/dot(v,v),v))
def R(x,V,W):return H(W,H(V,x))
def RT(x,V,W):return H(V,H(W,x))
def sph(t):
 s=norm2(t);return [(1-s)/(1+s)]+[2*x/(1+s) for x in t]
def iroot(n,p):
 lo=0;hi=1<<((n.bit_length()+p-1)//p+1)
 while lo+1<hi:
  m=(lo+hi)//2
  if m**p<=n:lo=m
  else:hi=m
 return lo
S=10**45
def rootI(x,p):
 z=(x.numerator*S**p)//x.denominator;m=iroot(z,p)
 return Q(m,S),Q(m+1,S)
def widths(A,p):
 d=len(A);a=A[0];s=min(Q(1),a);scale=Q(1) if a<=1 or p==0 else rootI(a,p)[1]
 return [Q(min(s,b/scale))/(100*d*d) for b in A]
rec_count=0;gram_checks=0
def rec(c,cols,l,free,s,K=1):
 global rec_count,gram_checks
 m=len(cols);w=cols[0];h=l[0]/(8*m)
 if m==1:
  j=free[0];x=floor(c[j]/h+Q(1,2))*h
  z=c[:];z[j]=x
  assert abs(x-c[j])<l[0]*abs(w[j]);rec_count+=1
  return z
 j=max(free,key=lambda i:abs(w[i]));assert w[j] and m*w[j]**2>=norm2(w)>=1
 c0=c[:];lo=c[j]-abs(w[j])*l[0]/4;hi=c[j]+abs(w[j])*l[0]/4
 plane=(floor(lo/h)+1)*h;assert lo<plane<hi
 t=(plane-c[j])/w[j];assert abs(t)<l[0]/4
 c1=add(c,mul(t,w));assert c1[j]==plane
 col2=[sub(v,mul(v[j]/w[j],w)) for v in cols[1:]]
 assert all(x[j]==0 for x in col2)
 # Check the expanding Gram property by rational LDL of (Gram - I), allowing zero pivots.
 def psd(A):
  A=[row[:] for row in A];n=len(A)
  for i in range(n):
   p=A[i][i];assert p>=0
   if p==0:
    assert all(A[i][j]==0 for j in range(i+1,n));continue
   for j in range(i+1,n):
    for k in range(i+1,n):A[j][k]-=A[j][i]*A[i][k]/p
  return True
 G=[[dot(u,v)-(1 if i==j else 0) for j,v in enumerate(col2)] for i,u in enumerate(col2)]
 assert psd(G);gram_checks+=1
 delta=Q(1,8*m*K);K1=K*(1+m*K)
 # operator norm upper via Frobenius norm; theoretical bound K1 may be huge
 assert psd([[(K1*K1 if i==j else 0)-dot(u,v) for j,v in enumerate(col2)] for i,u in enumerate(col2)])
 z=rec(c1,col2,[delta*v for v in l[1:]],[i for i in free if i!=j],s,K1)
 assert z[j]==plane;rec_count+=1
 return z
E=Q(1,20);L=Q(6)
def F(x):
 t=norm2(x)
 return t+E*x[0]**3+E*t*t
def grad(x):
 t=norm2(x);g=mul(2+4*E*t,x);g[0]+=3*E*x[0]**2;return g
def widths2(A):
 d=len(A);a=A[0];s=min(Q(1),a);scale=Q(1) if a<=1 else rootI(a,2)[1]
 return [Q(min(s,b/scale))/(100*d*d) for b in A]
def erodeF(x,A,r):
 u=[t/a for t,a in zip(x,A)];assert F(u)<=1
 delta=[w/a for w,a in zip(r,A)];eps=2*L*norm2(delta);assert eps<Q(1,4)
 u0=mul(1-eps,u);g=grad(u0)
 v=[-w if t>0 else w if t<0 else Q(0) for w,t in zip(delta,g)]
 z=add(u0,v)
 assert norm2(u0)<=1
 # Actual non-unconditional polynomial box: check every one of its vertices.
 for sign in product((-1,1),repeat=len(A)):
  y=add(z,[d*s for d,s in zip(delta,sign)]);assert norm2(y)<4 and F(y)<=1
 return [a*t for a,t in zip(A,z)]
rng=Random(56);banks=0;erosions=0;hits=0;caps=0;corner=0
for d in (2,3,4,6):
 for A0 in ([Q(1,3),Q(1,17),Q(1,101),Q(1,1000),Q(1,10000),Q(1,100000)],
             [Q(1),Q(1,2),Q(1,3),Q(1,100),Q(1,1000),Q(1,10000)],
             [Q(100),Q(10),Q(1),Q(1,10),Q(1,100),Q(1,1000)],
             [Q(1000000),Q(1000),Q(2),Q(1,10),Q(1,100),Q(1,1000)]):
  A=A0[:d];a=A[0];s=min(a,Q(1));r=widths2(A);P=[[Q(0)]*d]
  for i in range(d):
   for k in (-1,1):
    z=[Q(0)]*d;z[i]=Q(k)
    while F(z)>1:z=mul(Q(99,100),z)
    P.append(z)
  for _ in range(12):
   u=[Q(rng.randint(-12,12),10) for _ in range(d)]
   while F(u)>1:u=mul(Q(1,2),u)
   P.append(u)
  for u in P:
   assert F(u)<=1 and norm2(u)<=1
   # Lower support cap: exact q0=-e1, normal quadratic cap for test points.
   assert u[0]>=-1
   assert (u[0]+1)**2+sum(t*t for t in u[1:])<=3*(u[0]+1)
   caps+=1
   x=[a_i*t for a_i,t in zip(A,u)]
   z0=erodeF(x,A,r);assert norm2(sub(x,z0))<(s/Q(20))**2;erosions+=1;corner+=2**d
   V=[Q(rng.randint(-7,7)) for _ in range(d)];W=[Q(rng.randint(-7,7)) for _ in range(d)]
   if not norm2(V):V[0]=1
   if not norm2(W):W[0]=1
   U=[R([Q(i==j) for i in range(d)],V,W) for j in range(d)]
   point=sph([Q(rng.randint(-8,8),7) for _ in range(d-1)])
   C=sub(point,R(x,V,W));z_world=add(C,R(z0,V,W))
   hit=rec(z_world,U,[v/2 for v in r],list(range(d)),s,K=1)
   xx=RT(sub(hit,z_world),V,W)
   assert sum((xx[i]/(r[i]/2))**2 for i in range(d))<1
   u2=RT(sub(hit,C),V,W);assert F([v/a_i for v,a_i in zip(u2,A)])<1
   hits+=1
  banks+=1
 print("actual noncentral convex polynomial banks dimension",d)
# exact noncentrally symmetric shape: F(-e1)=1 but F(+e1)>1,
# and F's Hessian has global eigen lower >= 2-9E/4; on B2 norm <= 2+12E+48E<6.
assert F([Q(-1),Q(0)])==1 and F([Q(1),Q(0)])>1
assert 2-Q(9,4)*E>Q(4,3) and 2+60*E<6
print("noncentral polynomial bodies",banks,"cap controls",caps,"box erosions",erosions,"exact all-corner checks",corner,"actual recursive weak hits",hits,"section Gram checks",gram_checks)
print("PASS sharp smooth noncentral body weak-contact law controls")
