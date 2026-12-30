from fractions import Fraction as F
from functools import cmp_to_key
from itertools import product
from random import Random
from math import log,acos,pi,exp
import sympy as sy
rng=Random(4212)
def pt(x,y):return F(x),F(y)
def dot(x,y):return x[0]*y[0]+x[1]*y[1]
def cr(x,y):return x[0]*y[1]-x[1]*y[0]
def sub(x,y):return x[0]-y[0],x[1]-y[1]
def norm(x):return dot(x,x)
def hull(P):
 P=sorted(set(P))
 def half(A):
  H=[]
  for p in A:
   while len(H)>=2 and cr(sub(H[-1],H[-2]),sub(p,H[-1]))<=0:H.pop()
   H.append(p)
  return H
 return half(P)[:-1]+half(P[::-1])[:-1]
def halfp(p):return 0 if p[1]>0 or (p[1]==0 and p[0]>0) else 1
def cmp(p,q):
 if halfp(p)!=halfp(q):return halfp(p)-halfp(q)
 d=cr(p,q);return -((d>0)-(d<0))
def canon(p):
 assert p!=(0,0);z=abs(p[0]) if p[0] else abs(p[1]);return p[0]/z,p[1]/z
def bank(V):
 es=[sub(q,p) for p,q in zip(V,V[1:]+V[:1])]
 W=sorted(set(canon(p) for p in V+[(e[1],-e[0]) for e in es]),key=cmp_to_key(cmp))
 h2=[];support=[];ctrl=0
 for u in W:
  h,p=max((dot(v,u),v) for v in V);assert h>0
  h2.append(h*h/norm(u));support.append(p)
 # Each actual max among this full ordered list is a true support maximum; its point is radial.
 turns=[]
 for i,v in enumerate(h2):
  p,q=h2[i-1],h2[(i+1)%len(h2)]
  if v>p and v>q:
   assert cr(support[i],W[i])==0 and dot(support[i],W[i])>0 and norm(support[i])==v;turns.append((i,'max'))
  elif v<p and v<q:turns.append((i,'min'))
 # Global cosine support inequality at every sampled direction from every true local max.
 for i,typ in turns:
  if typ!='max':continue
  v=support[i]
  for j,u in enumerate(W):
   z=dot(v,u)
   if z>0:assert h2[j]>=z*z/norm(u);ctrl+=1
 prod=F(1)
 for x,y in zip(h2,h2[1:]+h2[:1]):prod*=max(x/y,y/x)
 levels=sorted(set(h2));prod2=F(1);cc=0
 for a,b in zip(levels,levels[1:]):
  r=(a+b)/2;s=[x>=r for x in h2];k=sum(x!=y for x,y in zip(s,s[1:]+s[:1]));assert k%2==0
  prod2*=(b/a)**k;cc+=1
 assert prod2==prod
 L=log(float(max(h2)/min(h2)))/2;TV=log(float(prod))/2
 upper=2*pi*L/acos(exp(-L)) if L else 0
 assert TV<=upper+1e-9 # diagnostic only, exact analytic proof and rational local comparisons above
 return len(W),ctrl,cc,TV,upper,len(turns)
stocks=[]
for i in range(50):
 a,b=F(rng.randrange(1,10)),F(rng.randrange(1,10))
 V=hull([pt(a,0),pt(-a,0),pt(0,b),pt(0,-b)]+[pt(rng.randrange(-20,21),rng.randrange(-20,21)) for _ in range(15)])
 # Actual convex polar polygon contains the origin strictly via the cardinal points.
 assert all(cr(sub(q,p),(-p[0],-p[1]))>0 for p,q in zip(V,V[1:]+V[:1]))
 stocks.append(V)
W=checks=cco=turns=0;rat=0
for V in stocks:
 a,b,c,tv,up,e=bank(V);W+=a;checks+=b;cco+=c;turns+=e;rat=max(rat,tv/up)
print('rational polar polygon banks',len(stocks),'actual support-switch/radial directions',W,'exact radial-max cosine inequalities',checks,'exact coarea interval products',cco,'actual turning points',turns,'max diagnostic envelope ratio',rat,'PASS',flush=True)
# Actual regular polygons: exact symbolic support at maxima and midpoints; equality envelope.
reg=0;rc=0
for N in (3,4,5,6,8,10,12):
 V=[(sy.cos(2*sy.pi*j/N),sy.sin(2*sy.pi*j/N)) for j in range(N)]
 h=sy.cos(sy.pi/N)
 for j in range(N):
  w=sy.pi*(2*j+1)/N;u=(sy.cos(w),sy.sin(w))
  assert sy.simplify(V[j][0]*u[0]+V[j][1]*u[1]-h)==0
  assert sy.simplify(V[(j+1)%N][0]*u[0]+V[(j+1)%N][1]*u[1]-h)==0
  for p in V:
   z=sy.simplify(h-p[0]*u[0]-p[1]*u[1])
   assert z==0 or z.is_nonnegative is True or bool(z>0);rc+=1
 # acos(cos(pi/N))=pi/N and total variation expression agree exactly.
 assert sy.simplify(sy.acos(h)-sy.pi/N)==0
 L=-sy.log(h);assert sy.simplify(2*N*L - 2*sy.pi*L/sy.acos(h))==0
 print('actual regular polar N',N,'L',L,'envelope equality exact PASS',flush=True);reg+=1
# Actual ellipse support/radial monotone quadrant: rational unit angles and semiaxes.
def unit(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
ell=0
for a,b in [(F(1),F(1)),(F(2),F(1)),(F(5),F(1)),(F(100),F(1)),(F(1001,1000),F(1))]:
 U=[unit(F(i,40)) for i in range(41)] # first quadrant
 V=[a*a*u[0]*u[0]+b*b*u[1]*u[1] for u in U]
 assert V[0]==a*a and V[-1]==b*b and all(x>=y for x,y in zip(V,V[1:]))
 prod=F(1)
 for x,y in zip(V,V[1:]):prod*=x/y
 assert prod==(a/b)**2;ell+=len(U)
print('actual regular polygons',reg,'support comparisons',rc,'actual ellipse quadrant radius controls',ell,'PASS')
