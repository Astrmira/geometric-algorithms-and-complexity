from fractions import Fraction as F
from dataclasses import dataclass
from math import isqrt,floor,sqrt
from random import Random
from itertools import product,combinations
rng=Random(4207)
@dataclass(frozen=True)
class Q:
 a:F=F(0);b:F=F(0)
 def __add__(s,t):t=cv(t);return Q(s.a+t.a,s.b+t.b)
 __radd__=__add__
 def __neg__(s):return Q(-s.a,-s.b)
 def __sub__(s,t):return s+-cv(t)
 def __rsub__(s,t):return cv(t)+-s
 def __mul__(s,t):t=cv(t);return Q(s.a*t.a+3*s.b*t.b,s.a*t.b+s.b*t.a)
 __rmul__=__mul__
 def __truediv__(s,t):
  t=cv(t);d=t.a*t.a-3*t.b*t.b;assert d;return s*Q(t.a/d,-t.b/d)
 def __rtruediv__(s,t):return cv(t)/s
 def sign(s):
  a,b=s.a,s.b
  if a==0:return (b>0)-(b<0)
  if b==0:return (a>0)-(a<0)
  if a*b>0:return 1 if a>0 else -1
  z=a*a-3*b*b;assert z!=0
  return 1 if (z>0 and a>0) or (z<0 and b>0) else -1
 def __lt__(s,t):return (s-cv(t)).sign()<0
 def __le__(s,t):return (s-cv(t)).sign()<=0
 def __gt__(s,t):return (s-cv(t)).sign()>0
 def __ge__(s,t):return (s-cv(t)).sign()>=0
 def __eq__(s,t):
  try:t=cv(t);return s.a==t.a and s.b==t.b
  except:return False
 def __abs__(s):return s if s.sign()>=0 else -s
 def __float__(s):return float(s.a)+sqrt(3)*float(s.b)
 def floor(s):
  k=floor(float(s))
  while s<k:k-=1
  while s>=k+1:k+=1
  return k

def cv(t):return t if isinstance(t,Q) else Q(F(t),F(0))
def pt(x,y):return cv(x),cv(y)
def plus(a,b):return a[0]+b[0],a[1]+b[1]
def minus(a,b):return a[0]-b[0],a[1]-b[1]
def mul(a,s):return a[0]*s,a[1]*s
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def unit(t):t=F(t);return pt((1-t*t)/(1+t*t),2*t/(1+t*t))
def sqrtfloor(x):M=10**10;n=isqrt((x*M*M).numerator//(x*M*M).denominator);return F(n-1,M)
rt=Q(F(0),F(1));e=pt(F(3,2),rt/2);f=pt(0,rt)
Vreg=[pt(1,0),pt(F(1,2),rt/2),pt(-F(1,2),rt/2),pt(-1,0),pt(-F(1,2),-rt/2),pt(F(1,2),-rt/2)]
def perp(a):return -a[1],a[0]
def norm(p):return dot(p,p)
def clean(P):
 out=[]
 for x in P:
  if not out or out[-1]!=x:out.append(x)
 if len(out)>1 and out[0]==out[-1]:out.pop()
 change=True
 while change and len(out)>2:
  change=False
  for i in range(len(out)):
   if cross(minus(out[i],out[i-1]),minus(out[(i+1)%len(out)],out[i]))==0:
    out.pop(i);change=True;break
 return out
def clip(P,w):
 def val(x):return 2*dot(x,w)-norm(w)
 R=[]
 if not P:return R
 for x,y in zip(P,P[1:]+P[:1]):
  vx,vy=val(x),val(y)
  if vx<=0:R.append(x)
  if (vx<0 and vy>0) or (vx>0 and vy<0):
   t=vx/(vx-vy);assert 0<t<1;R.append(plus(x,mul(minus(y,x),t)))
 return clean(R)
def area(P):return sum(cross(x,y) for x,y in zip(P,P[1:]+P[:1]))/2
def loc(i,j,delta):
 return plus(mul(plus(mul(e,i),mul(f,j)),1-delta),pt((-1)**(i%2)*delta/4,(-1)**(j%2)*rt*delta/16))
# Genuine periodic triangular lattice with an added physical defect near one owner.
# Extra defect cannot alter a regular cell if its center is farther than 2*s from its owner.
M=40;s=1-F(1,10**14);eps=F(1,10**10);R=F(6);rr=R+3
def base(i,j):return mul(plus(mul(e,i),mul(f,j)),s)
def defect(i,j):return plus(base(M*i,M*j),mul(e,s/4))
b0=defect(0,0);regular_area=3*rt/2*s*s
assert 3*rt/2-regular_area<eps
# All potentially altered base cosets are near a single defect. Others cannot be affected.
affected=[(i,j) for i,j in product(range(-3,4),repeat=2) if norm(minus(base(i,j),b0))<=(2*s)*(2*s)]
# Outside this index window ||ie+jf|| >=sqrt(3/2)*4 > 4.8, shift subtract sqrt3/4 <.5.
assert 4*F(6,5)-F(1,2)>2
# Large period: distinct defect neighborhoods do not meet.
assert M*F(6,5)>10
bad=[];actualcells=0;verts=0;halfchecks=0;unchanged=0;area_diffs=[]
for key in affected+[None]:
 p=b0 if key is None else base(*key)
 i,j=(0,0) if key is None else key
 P=[pt(-2,-2),pt(2,-2),pt(2,2),pt(-2,2)]
 W=[minus(base(k,l),p) for k,l in product(range(i-3,i+4),range(j-3,j+4)) if key is None or (k,l)!=key]
 if key is not None:W.append(minus(b0,p))
 for w in W:P=clip(P,w)
 P=clean(P);assert len(P)>=3 and all(norm(x)<=s*s for x in P)
 for v in P:assert all(2*dot(v,w)<=norm(w) for w in W);halfchecks+=len(W)
 Ap=area(P);actualcells+=1;verts+=len(P)
 if len(P)!=6 or 3*rt/2-Ap>eps:bad.append(p)
 area_diffs.append(Ap if key is None else Ap-regular_area)
 assert Ap>0
# Exact local area transfer: added defect area equals loss of altered regular cells.
assert sum(area_diffs)==0
assert bad and len(bad)<=len(affected)+1
# Spatial coverage budget of genuinely bad owner disks checked with upper pi.
periodarea=M*M*regular_area
assert len(bad)*F(22,7)*rr*rr<periodarea
root=base(M//2,M//2)
# Outside these period-index copies, even a point along the nearest pair coefficients
# cannot approach the central root: ||ie+jf||≥sqrt(3/2) max(|i|,|j|).
# bad local coefficients |-3|≤3, extra shift≤.5, root coefficients 20.
assert (M*2-M//2-3)*s*F(6,5)-1>rr+1
rootchecks=0
for p in bad:
 for i,j in product(range(-1,2),repeat=2):
  d=minus(plus(p,base(M*i,M*j)),root);assert norm(d)>rr*rr;rootchecks+=1
print('genuine periodic patch N',M*M+1,'affected baseline cells',len(affected),'exact affected+defect polygons',actualcells,'true vertices',verts,'halfplanes',halfchecks,'bad count',len(bad),'actual good-root distance checks',rootchecks,'exact area transfer and spatial union budget PASS',flush=True)
# Actual straight segments through true unchanged regular cells around this root.
def nseg(p,w):
 if norm(w)==0:return norm(p)
 t=max(cv(0),min(cv(1),dot(p,w)/norm(w)))
 return norm(minus(p,mul(w,t)))
W0=[base(i,j) for i,j in [(1,0),(0,1),(-1,1),(-1,0),(0,-1),(1,-1)]]
def crossing(center,end):
 lo,hi=cv(0),cv(1)
 for w in W0:
  A=2*dot(end,w);B=norm(w)+2*dot(center,w)
  if A>0:hi=min(hi,B/A)
  elif A<0:lo=max(lo,B/A)
  elif B<0:return None
 if lo<hi:return lo,hi
 return None
paths=0;tubecount=0;distchecks=0;pairchecks=0;boundarychains=0
for k in range(120):
 # Endpoint is near a genuine base owner in B_R, with rational generic perturbation.
 i,j=rng.randrange(-5,6),rng.randrange(-5,6);owner=base(i,j)
 if norm(owner)>R*R:continue
 end=plus(owner,pt(F(rng.randrange(-15,16),100),rt*F(rng.randrange(-15,16),100)))
 assert norm(end)<(R+1)**2
 hits=[]
 for u,v in product(range(-8,9),repeat=2):
  p=base(u,v);I=crossing(p,end)
  if I is not None:hits.append((I,p,(u,v)))
 hits.sort(key=lambda z:z[0])
 assert hits and hits[0][0][0]==0 and hits[-1][0][1]==1
 # Degenerate zero-length contacts have already been omitted, so remaining path intervals tile.
 assert all(x[0][1]==y[0][0] for x,y in zip(hits,hits[1:]))
 assert all(nseg(p,end)<=1 for _,p,_ in hits);distchecks+=len(hits)
 for x,y in combinations([p for _,p,_ in hits],2):assert norm(minus(x,y))>=1;pairchecks+=1
 # Verify the path owners truly unaffected by all bad cosets, by exact distance to periodic defects.
 for _,p,_ in hits:
  p1=plus(root,p)
  for ii,jj in product(range(-1,2),repeat=2):
   assert norm(minus(p1,defect(ii,jj)))>(2*s)*(2*s);boundarychains+=1
 count=len(hits)
 if count>9:assert (count-9)*(count-9)<16*norm(end)
 assert count<=4*(R+1)+10
 paths+=1;tubecount+=count
print('true segment paths',paths,'actual crossed cells',tubecount,'owner/segment distance checks',distchecks,'pair separation checks',pairchecks,'defect independence checks',boundarychains,'linear tube packing PASS',flush=True)
def floorr(x):return x.numerator//x.denominator
def ceilr(x):return -floorr(-x)
def sqrtlo(x,M=10**22):
 x=F(x);n=isqrt(floorr(x*M*M));s=F(n,M);assert s*s<=x;return s
for k in (F(1001,1000),F(101,100),F(6,5),F(3,2),F(2),F(5),F(20)):
 alpha=(k*k+3)**2/(16*k) if k*k<=3 else 9*(k+1/k)/16
 mu=sqrtlo(alpha)-1;assert mu>0
 RR=k+4;L=ceilr(4*(RR+1)+9)+1;eta=mu/(2*k)
 h=min(F(1,20),eta/(25*L*L));ee=(h/20)**2
 # A0<21/8, pi<22/7, giving a strict rational conservative coefficient.
 g=ee/(F(21,8)*F(22,7)*(RR+3)**2)
 assert g>0 and 25*h*L*L<=eta and (1+k*eta)**2<alpha
 print('aspect',k,'linear L',L,'epsilon approx',float(ee),'conservative rational gap approx',float(g),flush=True)
print('all polynomial gap controls PASS')
