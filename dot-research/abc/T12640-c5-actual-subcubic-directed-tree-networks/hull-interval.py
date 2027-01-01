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
N=13;k=5;u=2;v=3
Q=[cos(2*PI*min(j,N-j)/N) for j in range(N)];Q[0]=I(1)
R=[sin(2*PI*(j if j<=N//2 else j-N)/N) for j in range(N)];R[0]=I(0)
a=F(21,29);b=F(20,29)
def ip(j):return a*a*Q[j%N]+b*b*Q[k*j%N]
G11=2*(1-ip(u));G22=2*(1-ip(v));G12=1-ip(u)-ip(v)+ip(u-v);D=G11*G22-G12*G12
s=(G11*G22-G12*G22)/(2*D);t=(G11*G22-G12*G11)/(2*D);al=[1-s-t,s,t]
rho2=al[0]+al[1]*ip(u)+al[2]*ip(v);rho=rho2.sqrt()
C=[(a*Q[j],a*R[j],b*Q[k*j%N],b*R[k*j%N]) for j in range(N)]
T=[(j,(j+u)%N,(j+v)%N) for j in range(N)]+[((j+u+v)%N,(j+v)%N,(j+u)%N) for j in range(N)]
P=[tuple(sum((w*C[i][q] for w,i in zip(al,t)),I(0)) for q in range(4)) for t in T]

import itertools as it,sys
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(t,a):return tuple(t*x for x in a)
def cross(a,b):return tuple(a[(j+1)%3]*b[(j+2)%3]-a[(j+2)%3]*b[(j+1)%3] for j in range(3))

assert all(a.lo>F(1,5)*S for a in al)
capgap=[];contact=0
for j,T0 in enumerate(T):
 for i in range(N):
  g=rho2-dot(P[j],C[i])
  if i in T0:assert g.lo<=0<=g.hi;contact+=1
  else:assert g.lo>F(1,5)*S;capgap.append(g.lo)
def sph(x):
 q=dot(x,x);return mul(I(1)/(1+q),(*mul(2,x),q-1))
pole=sph(tuple(I(F(j,50)) for j in (19,-6,99)))
pg=[]
for c in C:
 d=rho-dot(c,pole);assert d.lo>F(1,20)*S;pg.append(d.lo)
def chart(port):
 w=sub(P[port],(I(0),I(0),I(0),rho));den=dot(w,w);assert den.lo>0
 def H(x):return sub(x,mul(2*dot(w,x)/den,w))
 CC=[H(x) for x in C];PP=[H(x) for x in P]
 X={j:mul(I(1)/(rho-x[3]),x[:3]) for j,x in enumerate(PP) if j!=port}
 a0,b0=T[port][:2];W=cross(CC[a0][:3],CC[b0][:3])
 return H,X,W
Ch=[chart(q) for q in range(2*N)]
mp=[];ma=[]
for H,X,w in Ch:
 for i,j in it.combinations(X,2):
  z=sub(X[i],X[j]);c=cross(z,w);g=dot(c,c);h=dot(z,w)
  assert g.lo>F(1,500)*S and (h.lo>F(1,400)*S or h.hi<-F(1,400)*S)
  mp.append(g.lo);ma.append(min(abs(h.lo),abs(h.hi)))
def Fin(x):
 assert (1-x[3]).lo>0;return mul(I(1)/(1-x[3]),x[:3])
np2=[]
for q,r in it.permutations(range(2*N),2):
 if set(T[q])&set(T[r]):continue
 A,X,W=Ch[q];B,Y,V=Ch[r]
 d=sub(Fin(A(B(sph(add(Y[q],V))))),X[r]);c=cross(d,W);g=dot(c,c);assert g.lo>F(1,20)*S;np2.append(g.lo)
patterns={}
for L in it.combinations(range(2*N),3):
 if len(set(sum((list(T[j]) for j in L),[])))!=9:continue
 k0=sum(j<N for j in L);patterns.setdefault(str(k0),list(L))
assert len(patterns)==4

BB=[mul(I(1)/rho,x) for x in P]+[pole]
inp=json.loads(sys.stdin.read());tet=[tuple(f) for f in inp['tetra']];non=[tuple(f) for f in inp['selected']]
assert len(tet)==92 and len(set(tet))==92 and set(non)=={tuple(j for j,t in enumerate(T) if i in t) for i in range(N)}
Fs=tet+non;adj={};cnt=[0,0,0];mins=[None,None,None]
for f in Fs:
 n=orth([sub(BB[j],BB[f[0]]) for j in f[1:4]])
 ss=[];typ=int(len(f)>4)
 for j in range(len(BB)):
  if j in f:continue
  z=dot(n,sub(BB[j],BB[f[0]]));sg=sign(z);ss.append(sg);cnt[typ]+=1;m=abslower(z);mins[typ]=m if mins[typ] is None else min(m,mins[typ])
 assert len(set(ss))==1
 if len(f)==4:rr=list(it.combinations(f,3))
 else:
  rr=[]
  for r in it.combinations(f,3):
   a,b,c=r;nn=orth([sub(BB[b],BB[a]),sub(BB[c],BB[a]),n]);ss=[]
   for j in f:
    if j in r:continue
    z=dot(nn,sub(BB[j],BB[a]));ss.append(sign(z));cnt[2]+=1;m=abslower(z);mins[2]=m if mins[2] is None else min(m,mins[2])
   if len(set(ss))==1:rr.append(r)
  assert len(rr)==2*len(f)-4
 for r in rr:adj.setdefault(r,[]).append(f)
assert all(len(x)==2 for x in adj.values())
edges={e for r in adj for e in it.combinations(r,2)}
print(json.dumps({"hull_f_vector":[len(BB),len(edges),len(adj),len(Fs)],"tetra":len(tet),"six":len(non),"pole_facets":sum(26 in f for f in tet),"support_checks":cnt,"min_det_lowers":[str(F(x,S)) for x in mins],"contacts":contact,"strict_cap_gaps":len(capgap),"strict_pole_gaps":len(pg),"port_pairs":len(mp),"disjoint_ordered_ports":len(np2)},sort_keys=True))
