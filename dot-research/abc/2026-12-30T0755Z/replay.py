#!/usr/bin/env python3
"""Direct algebraic boundary-intersection and exact strict trace controls.
Requires sympy only for degree-four root counting and generalized eigenvalues.
All shape matrices and site coordinates are rational.
"""
from sympy import Matrix,Rational as R,Poly,symbols,oo,simplify,sqrt,diag
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
T0=Matrix([[1,R(1,3)],[R(1,5),R(3,2)]])
R1=Matrix([[R(3,5),-R(4,5)],[R(4,5),R(3,5)]])
R2=Matrix([[R(5,13),-R(12,13)],[R(12,13),R(5,13)]])
R3=Matrix([[R(8,17),-R(15,17)],[R(15,17),R(8,17)]])
T=[T0,T0*R1*diag(2,3)]
T.append(T[-1]*R2*diag(R(3,2),2));T.append(T[-1]*R3*diag(2,4))
def spec(M):
 C=M*M.T;tr=C.trace();det=C.det();D=sqrt(tr*tr-4*det)
 return simplify((tr-D)/2),simplify((tr+D)/2)
z=symbols('z');U=Matrix([1-z*z,2*z]);DD=1+z*z
def intersects(M,c):
 N=M.inv();v=N*(U-DD*c)
 p=Poly((v.dot(v)-DD*DD).expand(),z)
 infinity=bool((N*(Matrix([-1,0])-c)).dot(N*(Matrix([-1,0])-c))==1)
 if p.is_zero:return None,0
 distinct=p.sqf_part().count_roots(-oo,oo)
 return int(distinct)+int(infinity),p.degree()
shifts=[Matrix(v) for v in [(0,0),(R(1,3),R(-1,2)),(1,1),(2,0),(0,4),(-7,1),(R(4,5),R(-5,4)),(R(13,7),R(11,8))]]
counts=Counter()
for i,j in combinations(range(len(T)),2):
 M=T[i].inv()*T[j];a,b=spec(M)
 assert simplify(a*a-b).is_nonnegative is True
 for c in shifts:
  k,d=intersects(M,c);assert k is not None and k<=2
  counts[k]+=1
 print('chain pair',i,j,'generalized eigenvalues',a,b,'8 rational translations exact quartic roots <=2')
print('rotated anisotropic chain intersection count histogram',dict(counts))
tangent=[]
for i,j,rot,A,B in ((0,1,R1,2,3),(2,3,R3,2,4)):
 M=T[i].inv()*T[j]
 for c in [rot*Matrix([A+1,0]),rot*Matrix([A-1,0]),rot*Matrix([0,B-1])]:
  k,d=intersects(M,c);assert k==1;tangent.append((i,j,k,d))
print('exact internal/external tangent (including curvature equality)',tangent)
assert intersects(Matrix.eye(2),Matrix([0,0]))[0] is None
assert intersects(diag(1,2),Matrix([0,R(1,2)]))[0]==4
print('coincident control and incomparable four-crossing control exact')
def norm2(p):return p[0]**2+p[1]**2
def sub(p,q):return p[0]-q[0],p[1]-q[1]
def dot(p,q):return p[0]*q[0]+p[1]*q[1]
def sg(x):return (x>0)-(x<0)
def sign_radical(a,b,d):
 if not b:return sg(a)
 if not a:return sg(b)
 if sg(a)==sg(b):return sg(a)
 z=a*a-b*b*d
 if not z:return 0
 return sg(a) if z>0 else sg(b)
def fixed_traces(mat,P):
 X=[tuple(map(F,mat.inv()*Matrix(p))) for p in P]
 n=len(P);out={0};paircenters=0
 for i,x in enumerate(X):
  vals=[norm2(sub(p,x))-1 for p in X]
  assert all(vals);out.add(sum(1<<j for j,v in enumerate(vals) if v<0))
  # One-boundary extrema of the center circle, canonical trace support.
  for s in (-1,1):
   c=(x[0]+s,x[1]);vals=[norm2(sub(p,c))-1 for p in X]
   assert all(vals[j] for j in range(n) if j!=i)
   k=sum(1<<j for j,v in enumerate(vals) if j!=i and v<0)
   out.update((k,k|(1<<i)))
 for i,j in combinations(range(n),2):
  a,b=X[i],X[j];d=sub(b,a);D=norm2(d)
  assert D and D!=4
  if D>4:continue
  mid=((a[0]+b[0])/2,(a[1]+b[1])/2);v=(-d[1],d[0]);H=(1-D/4)/D
  for s in (-1,1):
   m=0
   for k,p in enumerate(X):
    if k in (i,j):continue
    f=sub(p,mid);a0=norm2(f)+D*H-1;b0=-2*s*dot(f,v)
    ss=sign_radical(a0,b0,H);assert ss
    if ss<0:m|=1<<k
   out.update((m,m|(1<<i),m|(1<<j),m|(1<<i)|(1<<j)));paircenters+=1
 return out,paircenters
def area(P,i,j,k):
 a,b,c=P[i],P[j],P[k]
 d=sub(b,a);e=sub(c,a);return d[0]*e[1]-d[1]*e[0]
def crossing(P,e,f):
 if len(set(e+f))!=4:return False
 return area(P,*e,f[0])*area(P,*e,f[1])<0 and area(P,*f,e[0])*area(P,*f,e[1])<0
P=[(-R(71,13),R(17,11)),(-R(22,7),-R(24,13)),(R(9,11),R(24,7)),(R(16,13),-R(21,11)),(R(31,11),R(27,17)),(-R(15,17),R(13,11)),(R(45,11),-R(4,13)),(-R(41,17),R(7,13)),(R(18,17),R(4,7)),(R(7,13),-R(17,13)),(-R(23,11),-R(1,17)),(R(39,17),-R(31,13))]
assert all(area(P,*q) for q in combinations(range(len(P)),3))
families=[];un=set();pairsall=set()
for i,M in enumerate(T):
 out,nc=fixed_traces(M,P);families.append(out);un|=out
 ps={tuple(j for j in range(len(P)) if m>>j&1) for m in out if m.bit_count()==2}
 pairsall|=ps
 print('shape',i,'actual pair center vertices',nc,'total strict traces',len(out),'shallow cumulative',[sum(m.bit_count()<=k for m in out) for k in range(1,5)])
assert all(not crossing(P,e,f) for e,f in combinations(pairsall,2))
assert len(pairsall)<=3*len(P)-6
print('all rotated chain shapes actual total',len(un),'shallow cumulative',[sum(m.bit_count()<=k for m in un) for k in range(1,5)],'pair edges',len(pairsall),'all exclusive pair chords noncrossing')
