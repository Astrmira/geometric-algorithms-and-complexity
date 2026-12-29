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
N=5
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

P=[(-1,0),(p,0),(x,y),(0,0),(z,w),(z,w),(0,0)]
from itertools import combinations,product
Q1=(iv(0),iv(1));Q2=(B,C)
def sg(v):
 v=iv(v);assert v.l*v.h>0
 return 1 if v.l>0 else -1
def area(t,D):
 rows=[]
 for i in t:
  if i==3 and 6 in t:rows.append([-1,0,0])
  elif i==5 and 4 in t:rows.append([*D,0])
  else:rows.append([*P[i],1])
 return iv(det(rows))
def de(q,D,Q):
 BB,CC=Q;rows=[]
 for i in q:
  X,Y=P[i]
  if i==3 and 6 in q:rows.append([-1,0,0,0])
  elif i==5 and 4 in q:rows.append([*D,2*(D[0]*(X+BB*Y)+D[1]*(BB*X+CC*Y)),0])
  else:rows.append([X,Y,X*X+2*BB*X*Y+CC*Y*Y,1])
 return iv(det(rows))
tris=list(combinations(range(7),3));qs=list(combinations(range(7),4))
fixed={(0,1,3):1,(0,1,6):1,(0,3,6):-1,(1,3,6):-1}
forms={}
for t in tris:
 if 4 in t and 5 in t:forms[t]=(area(t,(iv(1),iv(0))),area(t,(iv(0),iv(1))))
 elif t not in fixed:fixed[t]=sg(area(t,(iv(1),iv(0))))
def cross(q,sign):
 cc=[(-1)**i*sign[q[:i]+q[i+1:]] for i in range(4)]
 if sum(cc)!=0:return None
 return "/".join(sorted("".join(str(v) for v,h in zip(q,cc) if h==j) for j in (1,-1)))
def same_sign(q,D,positive=None):
 a,b=de(q,D,Q1),de(q,D,Q2);assert sg(a)==sg(b)
 if positive is not None:assert sg(a)==positive
 return [a.report(),b.report()]
# Obstructions involving first duplicated location only.
axis_cases=[((0,1,6),-1,(0,1,2,6)),((0,1,3),-1,(0,1,2,3)),((0,3,6),1,(0,2,3,6)),((1,3,6),1,(1,2,3,6))]
first=[]
for triple,sign,q in axis_cases:
 S=fixed|{triple:sign};cr=cross(q,S);assert cr is not None
 first.append(dict(triple=list(triple),sign=sign,crossing=cr,determinants=same_sign(q,(iv(1),d))))
assert p.h<-1
# The D3_y>0 case with 013 positive has divided 0136 determinant p(p+1) D3_y >0 in both metrics.
assert (p*(p+1)).l>0
# Four distinct thresholds of the second split direction. (345) and (456)
# have identical linear forms by cyclic permutation of rows at the same O.
threshold_tris=[[(0,4,5)],[(2,4,5)],[(3,4,5),(4,5,6)],[(1,4,5)]]
roots=[]
for ts in threshold_tris:
 aa,bb=forms[ts[0]]
 rr=-aa/bb
 for t in ts[1:]:
  a0,b0=forms[t];r0=-a0/b0;assert r0.l<=rr.h and rr.l<=r0.h
 roots.append(rr)
assert all(a.h<b.l for a,b in zip(roots,roots[1:])) and roots[-1].h<d.l
def slope_sign(sector,boundary=None,bits=None):
 S=dict(fixed)
 for j,ts in enumerate(threshold_tris):
  for t in ts:
   bsg=sg(forms[t][1])
   if boundary==j:S[t]=bits[t]
   else:S[t]=bsg if sector>j else -bsg
 return S
def checkcycle(S,cycle):
 edges={cross(q,S) for q in qs}
 assert all("/".join(sorted((a,b))) in edges for a,b in zip(cycle,cycle[1:]+cycle[:1]))
cyc1=["14","02","15","04","25"];cyc2=["25","34","56","23","46"]
qA=(0,3,4,5);qB=(0,1,4,5);qC=(3,4,5,6)
# Open sectors: fixed crossing signs.
assert cross(qA,slope_sign(0)) is not None
checkcycle(slope_sign(1),cyc1);checkcycle(slope_sign(2),cyc2)
assert cross(qB,slope_sign(3)) is not None
assert cross(qA,slope_sign(4)) is not None and cross(qC,slope_sign(4)) is not None
# Determinant signs on entire leftmost semi-infinite interval and middle bounded interval.
for Q in [Q1,Q2]:
 assert sg(de(qA,(iv(0),iv(1)),Q))<0
 assert sg(de(qA,(iv(1),roots[0]),Q))>0
 assert sg(de(qB,(iv(1),roots[2]),Q))>0
 assert sg(de(qB,(iv(1),roots[3]),Q))>0
# Right interval: at source d*=d, D_I(qA)=D_Q(qC)=0 by exact family identities.
assert sg(de(qC,(iv(0),iv(1)),Q1))>0
assert sg(de(qC,(iv(1),roots[3]),Q1))>0
assert sg(de(qC,(iv(0),iv(1)),Q2))<0
assert sg(de(qA,(iv(1),d),Q2))<0
# Boundary ties: allow arbitrary first-order sign resolutions for the zero areas.
n=0
for j,ts in enumerate(threshold_tris):
 for bits in product([-1,1],repeat=len(ts)):
  S=slope_sign(j,boundary=j,bits=dict(zip(ts,bits)))
  if j==0:
   if cross(qA,S) is not None:same_sign(qA,(iv(1),roots[0]),1)
   else:checkcycle(S,cyc1)
  elif j==1:
   edges={cross(q,S) for q in qs}
   def has(c):return all("/".join(sorted((a,b))) in edges for a,b in zip(c,c[1:]+c[:1]))
   assert has(cyc1) or has(cyc2)
  elif j==2:
   assert cross(qB,S) is not None;same_sign(qB,(iv(1),roots[2]),1)
  else:
   assert cross(qA,S) is not None;same_sign(qA,(iv(1),roots[3]),1)
  n+=1
# Vertical direction is the oriented limiting rightmost sector.
assert cross(qA,slope_sign(4)) is not None;same_sign(qA,(iv(0),iv(1)),-1)
import json
print(json.dumps(dict(thresholds=[x.report() for x in roots],targetDirectionSlope=d.report(),openSectors=5,boundaryResolutions=n,firstDirectionObstructions=first,oddCycles=[cyc1,cyc2],verticalExcluded=True),indent=2))
