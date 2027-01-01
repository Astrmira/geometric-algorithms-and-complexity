from fractions import Fraction as F
from math import isqrt
import json
S=10**70
class I:
 def __init__(self,a,b=None,raw=False):
  if raw:self.lo,self.hi=int(a),int(b)
  else:
   a=F(a);b=F(a if b is None else b)
   self.lo=a.numerator*S//a.denominator
   self.hi=-((-b.numerator*S)//b.denominator)
 def __add__(x,y):
  if not isinstance(y,I):y=I(y)
  return I(x.lo+y.lo,x.hi+y.hi,True)
 __radd__=__add__
 def __neg__(x):return I(-x.hi,-x.lo,True)
 def __sub__(x,y):return x+-y if isinstance(y,I) else x+-I(y)
 def __rsub__(x,y):return I(y)+-x
 def __mul__(x,y):
  if not isinstance(y,I):y=I(y)
  q=[a*b for a in (x.lo,x.hi) for b in (y.lo,y.hi)]
  return I(min(q)//S,-((-max(q))//S),True)
 __rmul__=__mul__
 def __truediv__(x,y):
  if not isinstance(y,I):y=I(y)
  assert y.lo*y.hi>0
  q=[F(S*a,b) for a in (x.lo,x.hi) for b in (y.lo,y.hi)]
  a,b=min(q),max(q)
  return I(a.numerator//a.denominator,-((-b.numerator)//b.denominator),True)
 def sqrt(x):
  assert x.lo>=0
  return I(isqrt(x.lo*S),isqrt(x.hi*S)+1,True)
 def frac(x):return (F(x.lo,S),F(x.hi,S))
 def str(x):return [str(F(x.lo,S)),str(F(x.hi,S))]
 def small(x,m=12):
  p=10**m
  lo=x.lo*p//S;hi=-((-x.hi*p)//S)
  return [str(F(lo,p)),str(F(hi,p))]
def atan_small(x,K=100):
 s=F(0)
 for j in range(K):s+=(-1)**j*x**(2*j+1)/(2*j+1)
 err=x**(2*K+1)/(2*K+1)
 return I(min(s,s+(-1)**K*err),max(s,s+(-1)**K*err))
PI=16*atan_small(F(1,5))-4*atan_small(F(1,239))
assert PI.lo>3*S and PI.hi<4*S
# Taylor with Lagrange bound <= x^(2K)/(2K)!. Interval multiplication outward.
def cos(x,K=60):
 y=x*x;t=I(1);s=t
 for j in range(1,K):
  t=-t*y/(2*j*(2*j-1));s=s+t
 t=-t*y/(2*K*(2*K-1));err=max(abs(t.lo),abs(t.hi))
 return I(s.lo-err,s.hi+err,True)

import sys,itertools as it
def sin(x,K=60):
 y=x*x;t=x;s=t
 for j in range(1,K):
  t=-t*y/(2*j*(2*j+1));s=s+t
 t=-t*y/(2*K*(2*K+1));err=max(abs(t.lo),abs(t.hi))
 return I(s.lo-err,s.hi+err,True)
def dot(a,b):return sum((x*y for x,y in zip(a,b)),I(0))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def d3(a,b,c):return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def orth(rows):return tuple(((-1)**j)*d3(*[r[:j]+r[j+1:] for r in rows]) for j in range(4))
def sign(x):assert x.lo>0 or x.hi<0;return 1 if x.lo>0 else -1
def abslower(x):return min(abs(x.lo),abs(x.hi))
N=53;k=20;u=8;v=3
Q=[cos(2*PI*min(j,N-j)/N) for j in range(N)];Q[0]=I(1)
R=[sin(2*PI*(j if j<=N//2 else j-N)/N) for j in range(N)];R[0]=I(0)
a=F(3,5);b=F(4,5)
def ip(j):return a*a*Q[j%N]+b*b*Q[k*j%N]
G11=2*(1-ip(u));G22=2*(1-ip(v));G12=1-ip(u)-ip(v)+ip(u-v);D=G11*G22-G12*G12
s=(G11*G22-G12*G22)/(2*D);t=(G11*G22-G12*G11)/(2*D);al=[1-s-t,s,t]
rho2=al[0]+al[1]*ip(u)+al[2]*ip(v);rho=rho2.sqrt()
C=[(a*Q[j],a*R[j],b*Q[k*j%N],b*R[k*j%N]) for j in range(N)]
T=[(j,(j+u)%N,(j+v)%N) for j in range(N)]+[((j+u+v)%N,(j+v)%N,(j+u)%N) for j in range(N)]
P=[tuple(sum((w*C[i][q] for w,i in zip(al,t)),I(0)) for q in range(4)) for t in T]
pole=[F(j,5854142) for j in (5851561,142721,99179,2581)];P.append(tuple(x*rho for x in pole))
inp=json.loads(sys.stdin.read());tet=[tuple(z) for z in inp["tetra"]];six=[tuple(z) for z in inp["six"]]
six2={tuple(j for j,t in enumerate(T) if i in t):i for i in range(N)}
assert set(six)==set(six2) and len(tet)==len(set(tet)) and len(tet)==652
Faces=tet+six;Ridges={};mins=None;checks=0;capchecks=0;ridgechecks=0;minridge=None
for f in tet:
 assert len(f)==4
 w=orth([sub(P[i],P[f[0]]) for i in f[1:]])
 h=[]
 for j in range(len(P)):
  if j in f:continue
  x=dot(w,sub(P[j],P[f[0]]));h.append(sign(x));m=abslower(x);mins=m if mins is None else min(mins,m);checks+=1
 assert len(set(h))==1
 Ridges[f]=set(it.combinations(f,3))
for f in six:
 i=six2[f];r=[]
 for j in range(len(P)):
  if j in f:continue
  x=rho2-dot(C[i],P[j]);assert x.lo>0;capchecks+=1
 for tt in it.combinations(f,3):
  a,b,c=tt;n=orth([sub(P[b],P[a]),sub(P[c],P[a]),C[i]])
  signs=[]
  for j in f:
   if j in tt:continue
   x=dot(n,sub(P[j],P[a]));signs.append(sign(x));m=abslower(x);minridge=m if minridge is None else min(minridge,m);ridgechecks+=1
  if len(set(signs))==1:r.append(tt)
 assert len(r)==8
 Ridges[f]=set(r)
ad={}
for face,R0 in Ridges.items():
 for e in R0:ad.setdefault(e,[]).append(face)
assert all(len(x)==2 for x in ad.values())
g={face:set() for face in Faces}
for f1,f2 in ad.values():g[f1].add(f2);g[f2].add(f1)
seen={Faces[0]};q=[Faces[0]]
for f in q:
 for f1 in g[f]:
  if f1 not in seen:seen.add(f1);q.append(f1)
assert len(seen)==len(Faces)
print(json.dumps({"vertices":len(P),"facets":len(Faces),"tetra":len(tet),"six":len(six),"ridge_triangles":len(ad),"tetra_support_strict_checks":checks,"six_outside_strict_checks":capchecks,"six_internal_ridge_sign_checks":ridgechecks,"min_tetra_det_lower":str(F(mins,S)),"min_ridge_det_lower":str(F(minridge,S)),"dual_connected":True,"ridge_counts_two":True},sort_keys=True))
