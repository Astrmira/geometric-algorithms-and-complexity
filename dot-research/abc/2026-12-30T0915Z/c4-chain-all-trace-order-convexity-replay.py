#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
from sympy import Matrix,Rational as R,diag,sqrt
# Exact four-site free-scale gap in an increasing summand chain.
S=[(F(6,5),F(4,5)),(F(2),F(2)),(F(3),F(4)),(F(8),F(7))]
for (a,b),(c,d) in zip(S,S[1:]):
 assert c/d**2<=a/b**2 and d/c**2<=b/a**2
for j,(a,b) in enumerate(S):
 rho=(a/b)**2;K=a*a
 if j==0:
  assert 1<K<rho;print('shape',a,b,'true strict horizontal pair at center zero')
 elif j==1:
  assert rho==1 and K==4;print('shape',a,b,'weak free-only Radon circle normalized radius²',F(1,4))
 elif j==2:
  assert rho<1;print('shape',a,b,'free strict pair impossible')
 else:
  assert rho>1
  mx=(rho+1)**2/4
  assert mx/K<F(1,4)<1
  print('shape',a,b,'free trace returns but normalized maximum',mx/K,'below earlier barrier 1/4')
# Actual exact center arrangement of rotated summand-chain prototypes.
T0=Matrix([[1,R(1,3)],[R(1,5),R(3,2)]])
R1=Matrix([[R(3,5),-R(4,5)],[R(4,5),R(3,5)]])
R2=Matrix([[R(5,13),-R(12,13)],[R(12,13),R(5,13)]])
R3=Matrix([[R(8,17),-R(15,17)],[R(15,17),R(8,17)]])
T=[T0,T0*R1*diag(2,3)]
T.append(T[-1]*R2*diag(R(3,2),2));T.append(T[-1]*R3*diag(2,4))
T.append(T[-1]*R1*diag(R(3,2),2));T.append(T[-1]*R2*diag(2,3))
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
states=[fixed_traces(M,P)[0] for M in T];masks=set.union(*states);intervals=[]
for m in masks:
 I=[i for i,U in enumerate(states) if m in U]
 assert I==list(range(I[0],I[-1]+1));intervals.append((I[0],I[-1],m))
print('actual 6 rotated comparable shapes, 12-point stock strict trace counts',[len(x) for x in states],'total intervals',len(intervals),'all consecutive')
rem=intervals[:];sel=[];dis=[]
while rem:
 q=min(rem,key=lambda t:t[1]);p=q[1];sel.append(p);dis.append(q)
 rem=[I for I in rem if not I[0]<=p<=I[1]]
assert all(any(a<=i<=b for i in sel) for a,b,m in intervals)
assert all(b<c for (a,b,m),(c,d,z) in zip(dis,dis[1:]))
# independently brute-force minimum over all subsets of the 6 available shapes.
best=next(k for k in range(1,len(T)+1) if any(all(any(a<=i<=b for i in C) for a,b,m in intervals) for C in combinations(range(len(T)),k)))
assert best==len(sel)==len(dis)
print('exact interval greedy palette',sel,'disjoint certificate count',len(dis),'brute optimum',best)
