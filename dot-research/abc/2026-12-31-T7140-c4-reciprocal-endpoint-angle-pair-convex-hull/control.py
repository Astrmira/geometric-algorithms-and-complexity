import math,functools,random
from fractions import Fraction as F
from itertools import combinations
@functools.lru_cache(None)
def direct_pi():
 def small(x):
  assert 0<=x<=F(1,2)
  a=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(32))
  return a,a+x**65/65
 a,b=small(F(1,5));c,d=small(F(1,239));p,q=16*a-4*d,16*b-4*c
 lo=F(3141592653589793,10**15);hi=F(3141592653589794,10**15)
 assert lo<p<q<hi
 return lo,hi
def iadd(a,b):return a[0]+b[0],a[1]+b[1]
def iscale(a,c):return min(a[0]*c,a[1]*c),max(a[0]*c,a[1]*c)
def isub(a,b):return iadd(a,iscale(b,-1))
def imul(a,b):
 v=[p*q for p in a for q in b];return min(v),max(v)
@functools.lru_cache(maxsize=8192)
def direct_sincos(t):
 assert isinstance(t,F) and abs(t)<=2
 p,q=direct_pi();x=(p+q)*t/2;xx=x*x
 # Taylor through sin degree 47 and cos 46, plus Lagrange remainder.
 y=F(0);z=F(0)
 for j in reversed(range(24)):
  y=y*xx+F((-1)**j,math.factorial(2*j+1));z=z*xx+F((-1)**j,math.factorial(2*j))
 y*=x
 e=abs(t)*(q-p)/2
 es=abs(x)**48/math.factorial(48)+e;ec=abs(x)**47/math.factorial(47)+e
 n=10**12
 def rounded(c,e):return max(F(-1),F(math.floor(n*(c-e)),n)),min(F(1),F(math.ceil(n*(c+e)),n))
 return rounded(y,es),rounded(z,ec)
def direct_sin(a,b):
 assert -2<=a<=b<=2
 if -F(1,2)<=a<=b<=F(1,2):
  return direct_sincos(a)[0][0],direct_sincos(b)[0][1]
 c=(a+b)/2;x=direct_sincos(c)[0];er=direct_pi()[1]*(b-a)/2
 return max(F(-1),x[0]-er),min(F(1),x[1]+er)
def direct_cos(a,b):
 assert -2<=a<=b<=2
 c=(a+b)/2;x=direct_sincos(c)[1];er=direct_pi()[1]*(b-a)/2
 return max(F(-1),x[0]-er),min(F(1),x[1]+er)
@functools.lru_cache(maxsize=8192)
def direct_tan(t):
 assert 0<t<F(1,2)
 S,C=direct_sincos(t);assert 0<S[0]<=S[1] and 0<C[0]<=C[1]
 return S[0]/C[1],S[1]/C[0]

# R is the square root of the ratio of shape axis ratios.
L=F(32403,10000);U=F(33167,10000)
assert L*L<F(21,2)<F(11)<U*U
TRACE=(L+1/L,U+1/U)
@functools.lru_cache(maxsize=8192)
def cot_endpoint(t):
 assert isinstance(t,F) and 0<t<1
 S,C=direct_sincos(t)
 assert S[0]>0
 return imul(C,(1/S[1],1/S[0]))
def cot_box(a,b):
 assert 0<a<b<1
 return cot_endpoint(b)[0],cot_endpoint(a)[1]
def cot_residual(B):
 assert len(B)==6
 a,b,c,d,e,f=map(F,B)
 return isub(iadd(cot_box(c,d),cot_box(e,f)),imul(TRACE,cot_box(a,b)))
def cot_excluded(B):
 lo,hi=cot_residual(B)
 return lo>0 or hi<0

def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def cr(a,b):return a[0]*b[1]-a[1]*b[0]
def mv(A,v):return (dot(A[0],v),dot(A[1],v))
def box_at(C):
 # Floating proposal ONLY; exact cot enclosure below certifies coverage.
 x=math.atan2(1,float(C))/math.pi
 n=100000
 a,b=F(math.floor(n*x)-1,n),F(math.ceil(n*x)+1,n)
 assert 0<a<b<1 and cot_endpoint(b)[1]<C<cot_endpoint(a)[0]
 return a,b
rng=random.Random(765443)
stockcount=0;exactpairs=0;boxes=0;control=0;sumtests=0;right=0
for k in range(16):
 # Rational metric determinant 1 in arbitrary rational unit axis.
 t=F(k+1,37);c,s=(1-t*t)/(1+t*t),2*t/(1+t*t)
 R=F(3241+k,1000);assert F(21,2)<R*R<F(11)
 Q=((R*c*c+s*s/R,(R-1/R)*c*s),((R-1/R)*c*s,R*s*s+c*c/R))
 I=((Q[1][1],-Q[0][1]),(-Q[1][0],Q[0][0]))
 assert Q[0][0]*Q[1][1]-Q[0][1]**2==1
 p=[]
 while len(p)<8:
  a=(F(rng.randrange(-40,41),11),F(rng.randrange(-40,41),13))
  if a not in p:p.append(a)
 chord=[(b[0]-a[0],b[1]-a[1]) for a,b in combinations(p,2)]
 for a,b in combinations(chord,2):
  A=cr(a,b)
  if not A:continue
  x=dot(a,b)/A;y=dot(a,mv(Q,b))/A;z=dot(a,mv(I,b))/A
  assert y+z==(R+1/R)*x;exactpairs+=1
  if A<0:x,y,z=-x,-y,-z
  q=(R+1/R)/2
  if not x:
   assert y+z==0;right+=1
  else:
   C,Y,Z=(x,y,z) if x>0 else (-x,-y,-z)
   assert Y+Z==2*q*C>0
   csum=(Y*Z-1)/(Y+Z)
   lower=(C*C-q*q)/(2*q*C);upper=((q*C)**2-1)/(2*q*C)
   assert lower<=csum<=upper;sumtests+=1
  if boxes<480 and min(map(lambda q:math.atan2(1,float(q))/math.pi,(x,y,z)))>.002 and max(map(lambda q:math.atan2(1,float(q))/math.pi,(x,y,z)))<.998:
   B=box_at(x)+box_at(y)+box_at(z)
   assert not cot_excluded(B);boxes+=1
 stockcount+=1
# Independent physical angle pairs at each frame, but generally not the same reciprocal deformation.
# Every center has rational directions (1,0) and (a,b), a,b integer, hence actual angles.
# Exact residual from cot centers excludes some complete rational boxes.
for j in range(500):
 A=[F(rng.randrange(-30,31),rng.randrange(5,31)) for _ in range(3)]
 B=sum((box_at(x) for x in A),())
 q=isub((A[1]+A[2],A[1]+A[2]),imul(TRACE,(A[0],A[0])))
 if cot_excluded(B):
  assert q[0]>0 or q[1]<0;control+=1
print('strict G11 trace',TRACE,'actual SPD stocks',stockcount,'exact cot pair identities',exactpairs,'literal angle boxes',boxes,'mismatched independent-frame boxes excluded',control,'PASS')

# Both sharp endpoints at fixed acute base angle: rational symmetric vectors,
# then rotate by 45 degrees without normalization (common scale cancels).
extrema=0
for R in map(F,['4/3','2','3241/1000','33/10']):
 q=(R+1/R)/2;Q=((R,F(0)),(F(0),1/R));I=((1/R,F(0)),(F(0),R))
 for t in map(F,['1/30','1/20','1/10','1/5']):
  c,h=(1-t*t)/(1+t*t),2*t/(1+t*t);A=(c,-h);B=(c,h)
  for mode in (0,1):
   a,b=A,B
   if mode:a=(a[0]-a[1],a[0]+a[1]);b=(b[0]-b[1],b[0]+b[1])
   D=cr(a,b);C=dot(a,b)/D;Y=dot(a,mv(Q,b))/D;Z=dot(a,mv(I,b))/D
   assert C>0 and Y+Z==2*q*C
   actual=(Y*Z-1)/(Y+Z)
   assert actual==(((q*C)**2-1)/(2*q*C) if mode else (C*C-q*q)/(2*q*C));extrema+=1
# Exact tangent bank with Machin's pi bounds and alternating arctan.
@functools.lru_cache(maxsize=None)
def atan_box(x):
 assert x>=0
 p,h=direct_pi()
 if x>1:
  a,b=atan_box(1/x);return p/2-b,h/2-a
 if x>F(1,2):
  a,b=atan_box((1-x)/(1+x));return p/4-b,h/4-a
 a=sum((-1)**k*x**(2*k+1)/(2*k+1) for k in range(32))
 return a,a+x**65/65
def sum_tangent_bank(q):
 p,_=direct_pi();B=[(q,F(0))]
 for t in map(F,['1/32','1/16','1/8','1/4','1/2','3/4','1','3/2','2','4','8','16','32']):
  m=q*(1+t*t)/(1+q*q*t*t)
  h=2*(atan_box(q*t)[1]-m*atan_box(t)[0])/p
  assert h>=0
  b=F(math.ceil(10**8*h),10**8)
  B.append((m,b))
 B.append((1/q,1-1/q))
 return tuple(B)
q=(U+1/U)/2;p,h=direct_pi();B=sum_tangent_bank(q)
cnt=0
for t in (F(0),)+tuple(F(a,b) for a in range(1,40,2) for b in (7,17,37,53)):
 x=(2*atan_box(t)[0]/h,2*atan_box(t)[1]/p)
 y=(2*atan_box(q*t)[0]/h,2*atan_box(q*t)[1]/p)
 for m,b in B:
  assert y[1]<=m*x[0]+b or (t==0 and b==0)
  cnt+=1
print('general sum-envelope exact cot comparisons',sumtests,'right-angle identities',right,'sharp extremal controls',extrema,'tangent bank controls',cnt,'PASS')

@functools.lru_cache(None)
def sum_global_bank(q):
 assert q>1
 B=[(m,h) for m,h in sum_tangent_bank(q) if m>=1]
 n=10**12;u=F(math.isqrt((n*n*q)//1)+1,n)
 assert u*u>q and u>1
 p,_=direct_pi()
 h=F(math.ceil(10**8*2*(atan_box(u)[1]-atan_box(1/u)[0])/p),10**8)
 B.append((F(1),h))
 return tuple(B)

# New exact closed convex-hull support on every acute upper/lower boundary
# and its reflected obtuse boundary. These are achieved by real ray pairs.
q=(U+1/U)/2;p,h=direct_pi();bank=sum_global_bank(q);ncheck=0
def zangle(t):
 a,b=atan_box(t);return 2*a/h,2*b/p
def refl(X):return 2-X[1],2-X[0]
for i in range(1,41):
 t=F(i,41)
 # tan of the acute angle between rational symmetric rays (1,±t).
 v=2*t/(1-t*t);A=zangle(v)
 for B in (zangle(q*v),zangle(v/q)):
  for X,Y in ((A,B),(refl(A),refl(B))):
   for X0,Y0 in ((X,Y),(Y,X)):
    for m,b in bank:
     assert Y0[1]-m*X0[0]<=b
     ncheck+=1
# A nontrivial forbidden convex combination on the bridge: take an acute
# upper boundary pair and the reflected swapped lower boundary pair.
A=zangle(F(3,4));B=zangle(q*F(3,4))
assert A[1]<B[0]<B[1]<1 and 2-B[1]>1
assert B[0]-A[1]>0
print('global convex-hull support bank size',len(bank),'exact upper/lower physical boundary interval controls',ncheck,'sharp slope1 outward h',bank[-1][1],'right-angle bridge countercontrol PASS')
