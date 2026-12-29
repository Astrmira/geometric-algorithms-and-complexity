"""Exact rational interval certificate for local slack positivity at the published family optimum."""
from fractions import Fraction as F
from itertools import permutations
from math import isqrt
from dataclasses import dataclass
@dataclass(frozen=True)
class I:
 l:F; h:F
 def __add__(a,b):
  b=iv(b);return I(a.l+b.l,a.h+b.h)
 __radd__=__add__
 def __neg__(a):return I(-a.h,-a.l)
 def __sub__(a,b):return a+-iv(b)
 def __rsub__(a,b):return iv(b)+-a
 def __mul__(a,b):
  b=iv(b);v=[a.l*b.l,a.l*b.h,a.h*b.l,a.h*b.h];return I(min(v),max(v))
 __rmul__=__mul__
 def __truediv__(a,b):
  b=iv(b);assert b.l*b.h>0
  return a*I(1/b.h,1/b.l)
 def __rtruediv__(a,b):return iv(b)/a
 def __pow__(a,n):
  assert int(n)==n and n>=0
  res=iv(1)
  for i in range(n):res=res*a
  return res
 def root(a):
  assert a.l>0
  D=10**30
  lo=isqrt((D*D*a.l)//1);hi=isqrt((D*D*a.h)//1)+1
  return I(F(lo,D),F(hi,D))
 def report(a):
  D=10**8
  return [str(F((D*a.l)//1,D)),str(F(-((-D*a.h)//1),D))]
def iv(a):return a if isinstance(a,I) else I(F(a),F(a))
N=8
class A:
 def __init__(self,v,d=None):self.v=iv(v);self.d=tuple(map(iv,d)) if d is not None else (iv(0),)*N
 def __add__(a,b):
  b=ad(b);return A(a.v+b.v,[x+y for x,y in zip(a.d,b.d)])
 __radd__=__add__
 def __neg__(a):return A(-a.v,[-x for x in a.d])
 def __sub__(a,b):return a+-ad(b)
 def __rsub__(a,b):return ad(b)+-a
 def __mul__(a,b):
  b=ad(b);return A(a.v*b.v,[x*b.v+a.v*y for x,y in zip(a.d,b.d)])
 __rmul__=__mul__
 def __truediv__(a,b):
  b=ad(b);return A(a.v/b.v,[(x*b.v-a.v*y)/(b.v*b.v) for x,y in zip(a.d,b.d)])
 def __rtruediv__(a,b):return ad(b)/a
 def __pow__(a,n):
  res=ad(1)
  for j in range(n):res=res*a
  return res
def ad(a):return a if isinstance(a,A) else A(a)
def det(M):
 n=len(M);z=0
 for p in permutations(range(n)):
  sg=(-1)**sum(p[i]>p[j] for i in range(n) for j in range(i+1,n));v=sg
  for i in range(n):v=v*M[i][p[i]]
  z=z+v
 return z
def pol(k):return 116*k**4-648*k**3+360*k**2-92*k+9
# Source theorem isolates the unique admissible root in (0,1); this code verifies the bracket.
kl=F(2000725687015717,10**16);kh=F(2000725687015720,10**16)
assert pol(kl)*pol(kh)<0
k=I(kl,kh)
M=(-232*k**3+1238*k*k-318*k+67)/140
Z=M*M*(2*M*M-2*M*k+k*k-k)/((M-k)**2*(2*M-1))
omega=(Z-1-k)/2
u=k-omega*omega;Q0=u.root();AA=M-k
kap=(M*M-AA*(Z-M))/(AA*M*(1-M))
v=2*k+omega*(1+k)
p=-1/AA;x=-(AA-omega)/(u+(AA-omega)**2);y=Q0/(u+(AA-omega)**2)
z=-(1+omega)/(u+(1+omega)**2);w=Q0/(u+(1+omega)**2)
d=(1-k)*Q0/v;B=(1+omega-kap*(1-k)/2)/Q0;C=((1+omega)**2+kap*v)/u
assert AA.l>0 and (1-M).l>0 and (Z-M).l>0 and v.l>0 and (C-B*B).l>0 and p.h<-1 and y.l>0 and w.l>0 and d.l>0
data=[p,x,y,z,w,d,B,C]
m=-p/(p+1)
# Extend dependent-coordinate automatic differentiation with all three positive splitting parameters.
ix=[0,2,5,6,7,8,9,10]
vals=[*data,iv(0),iv(0),iv(0)]
p,x,y,z,w,d,B,C,e,a,b=[A(v,[int(i==j) for j in ix]) for i,v in enumerate(vals)]
m=ad(m)
P=[(-1,e),(p,0),(x,y),(-a,-a*m*e),(z,w),(z+b,w+b*d),(0,0)]
qs=[(0,1,2,4),(0,3,4,5),(2,3,4,6),(1,2,4,5),(3,4,5,6),(0,1,2,5),(0,4,5,6),(2,3,5,6)]
def calc(q,BB,CC):
 rows=[]
 for i in q:
  X,Y=P[i]
  if i==3 and 6 in q:rows.append([-1,-m*e,a*(1+2*BB*m*e+CC*m*m*e*e),0])
  elif i==5 and 4 in q:rows.append([1,d,2*(z+BB*w+(BB*z+CC*w)*d)+b*(1+2*BB*d+CC*d*d),0])
  else:rows.append([X,Y,X*X+2*BB*X*Y+CC*Y*Y,1])
 return det(rows)
active=[-calc(q,B,C) if j in [3,4] else calc(q,0,1) for j,q in enumerate(qs)]
assert all(c.v.l<=0<=c.v.h for c in active)
obj=(1+C)**2/(C-B*B)
Jt=[[c.d[i] for c in active[:5]] for i in range(5)]
den=det(Jt)
assert den.l>0
out=[];lams=[]
for j in range(5):
 mat=[[obj.d[i] if k==j else Jt[i][k] for k in range(5)] for i in range(5)]
 coeff=det(mat)/den
 assert coeff.l>0
 lams.append(coeff);out.append(coeff.report())
cost=[]
for j in range(5,8):
 c=-sum(lam*a.d[j] for lam,a in zip(lams,active[:5]))
 assert c.l>0
 cost.append(c.report())
extra=[[ (active[k+5].d[j]-active[k].d[j]).report() for j in range(5,8)] for k in range(3)]
import json
print(json.dumps(dict(root=[str(kl),str(kh)],parameters=[a.report() for a in data],m=m.v.report(),jacobianDet=den.report(),slackDerivatives=out,splitParameterDerivatives=cost,extraRowDerivativeDifferences=extra),indent=2))
