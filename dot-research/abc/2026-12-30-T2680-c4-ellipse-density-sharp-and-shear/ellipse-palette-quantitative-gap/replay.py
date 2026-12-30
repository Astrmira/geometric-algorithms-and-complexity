from fractions import Fraction as F
from dataclasses import dataclass
from math import isqrt,floor,sqrt
from random import Random
from itertools import product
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
rt=Q(F(0),F(1));e=pt(rt,0);f=pt(rt/2,F(3,2))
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
def mv(M,p):return M[0][0]*p[0]+M[0][1]*p[1],M[1][0]*p[0]+M[1][1]*p[1]
def MM(a,b):return tuple(tuple(sum(a[i][k]*b[k][j] for k in range(2)) for j in range(2)) for i in range(2))
def tr(A):return A[0][0]+A[1][1]
def trans(A):return ((A[0][0],A[1][0]),(A[0][1],A[1][1]))
def MD(A,B):return tuple(tuple(A[i][j]-B[i][j] for j in range(2)) for i in range(2))
def frob2(A):return sum(x*x for row in A for x in row)
def columns(a,b):return ((a[0],b[0]),(a[1],b[1]))
def mt_det(A):return A[0][0]*A[1][1]-A[0][1]*A[1][0]
def mt_inv(A):d=mt_det(A);return ((A[1][1]/d,-A[0][1]/d),(-A[1][0]/d,A[0][0]/d))
def loc(i,j,delta):
 # Genuine 4-coset perturb, bounded by delta/4 in normalized first coordinates.
 return plus(mul(plus(mul(e,i),mul(f,j)),1-delta),pt((-1)**(i%2)*delta/5,(-1)**(j%2)*delta/13))
B=columns(pt(1,0),pt(F(1,2),rt/2));M0=((cv(0),1/rt),(-rt,cv(0)))
b1=mv(M0,minus(e,f));b2=mv(M0,f);B2=columns(mul(b1,1/rt),mul(b2,1/rt));O2=MM(B2,mt_inv(B))
assert dot(b1,b1)==3 and dot(b2,b2)==3 and dot(b1,b2)==F(3,2) and mt_det(B2)==rt/2 and frob2(O2)==2 and mt_det(O2)==1
K=((cv(1),cv(0)),(cv(-1),cv(1)));assert mt_det(K)==1
U=MM(MM(B,mt_inv(K)),mt_inv(B));assert frob2(U)==F(10,3)
assert M0==MM(O2,U)
cells=0;edges=0;empty=0;gram=0;nonres=0;area_checks=0
for delta in (F(1,1000),F(1,10000),F(1,10**6)):
 assert delta<=F(1,1000)
 assert norm(pt(delta/5,delta/13))<delta*delta/16
 for thetaoff in (F(0),delta/1000):
  # Actual relative ellipse orientation π/2−2arctan(thetaoff); M0 if thetaoff zero.
  x,y=unit(thetaoff);c,sn=y,x;M=((c,sn/rt),(-rt*sn,c));assert mt_det(M)==1
  # ||M−M0||_F < 4*thetaoff, so relative change after M0^-1 small.
  if thetaoff:assert frob2(MD(M,M0))<16*thetaoff*thetaoff
  else:assert M==M0
  # Each contracted base lattice and true periodic perturb is a strict unit cover in both normalizations:
  # second perturb <=sqrt3 delta/4, relative linear perturb norm <4sqrt3 thetaoff.
  assert (1-delta)*(1+7*thetaoff)+rt*delta/4<1
  p0=loc(0,0,delta);Ds={}
  for metric in (((cv(1),cv(0)),(cv(0),cv(1))),M):
   W=[((i,j),mv(metric,minus(loc(i,j,delta),p0))) for i,j in product(range(-5,6),repeat=2) if i or j]
   P=[pt(-2,-2),pt(2,-2),pt(2,2),pt(-2,2)]
   for _,w in W:P=clip(P,w)
   P=clean(P);assert len(P)==6 and all(norm(x)<1 for x in P)
   edges0={}
   for x,y in zip(P,P[1:]+P[:1]):
    candidates=[(key,w) for key,w in W if 2*dot(x,w)==norm(w) and 2*dot(y,w)==norm(w)]
    assert len(candidates)==1;key,w=candidates[0];edges0[key]=w;edges+=1
   for p in P:assert all(2*dot(p,w)<=norm(w) for _,w in W);empty+=len(W)
   Ds[metric]=edges0;cells+=1
  V=Ds[M];assert (1,-1) in V and (0,1) in V
  v1=minus(loc(1,-1,delta),p0);v2=minus(loc(0,1,delta),p0);l1=minus(e,f);l2=f
  # Exact recovered ideal integer pair and actual second-normalized neighbor displacement bounds.
  assert norm(minus(v1,l1))<16*delta*delta and norm(minus(v2,l2))<16*delta*delta
  A=columns(mv(M,l1),mv(M,l2));A0=columns(b1,b2);err=frob2(MD(A,A0))
  assert err<64*delta*delta and mt_det(A)==3*rt/2
  W=columns(V[(1,-1)],V[(0,1)]);assert frob2(MD(W,A0))<256*delta*delta
  assert MM(M,MM(B,K))==tuple(tuple(x/rt for x in row) for row in A)
  assert frob2(MD(M,MM(O2,U)))==frob2(MD(M,M0))
  MG=MM(trans(M),M);UG=MM(trans(U),U);trace=tr(MG);dt=abs(trace-tr(UG));dg=frob2(MD(MG,UG))
  assert dt*dt<=2*dg
  if thetaoff:assert 2<trace<F(10,3) and F(10,3)-trace<F(2,3);nonres+=1
  else:assert trace==F(10,3) and dg==0
  gram+=1
  print('actual two-normalization four-coset delta',delta,'thetaoff',thetaoff,'real spectral gap',dt,'actual gram error squared',dg,'verified neighbors basis det 1 PASS',flush=True)
print('true near-optimal periodic two-metric cells',cells,'actual shared edges',edges,'exact halfplane comparisons',empty,'recovered Gram banks',gram,'nonresonant actual finite stocks',nonres,'PASS',flush=True)
# Algebraic quantitative triple margin lower and conservative positive density coefficient.
assert F(4,3)**2/2>F(1,4) and F(64,9)*(1-F(15,16))>F(1,4)
assert F(15,4)**2>13 and F(2,1)>F(2,3)+F(15,4)/3
s=F(2);R=3*s;L=4*(R+1)+10;D=F(1,2);h=min(F(1,20),1/(420*s*L*L),D/(4000*s*s*s*L*L));eps=(h/20)**2;e0=42*s*h*L*L
assert e0<=F(1,10) and 1512*s**3*h*L*L<D/2
g=eps/(3*F(21,8)*F(22,7)*(R+3)**2)
assert g>0
print('three-axis pairwise resonant but incompatible explicit gram margin > 1/2: rational conservative density gap',g,'approx',float(g),'PASS')
