from fractions import Fraction as F
import math,itertools,functools
@functools.lru_cache(None)
def small(x):
 assert 0<=x<=F(1,2)
 a=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(32))
 return a,a+x**65/65
a,b=small(F(1,5));c,d=small(F(1,239));pl,ph=16*a-4*d,16*b-4*c
assert F(314159,100000)<pl<ph<F(355,113)
@functools.lru_cache(None)
def atan(t):
 if t<0:
  a,b=atan(-t);return -b,-a
 if t>1:
  a,b=atan(1/t);return pl/2-b,ph/2-a
 if t>F(1,2):
  a,b=small((1-t)/(1+t));return pl/4-b,ph/4-a
 return small(t)
@functools.lru_cache(None)
def ang(t):
 a,b=atan(t)
 return min(a/pl,a/ph,b/pl,b/ph),max(a/pl,a/ph,b/pl,b/ph)
def add(a,b):return a[0]+b[0],a[1]+b[1]
def scale(a,c):return min(c*a[0],c*a[1]),max(c*a[0],c*a[1])
def sub(a,b):return add(a,scale(b,-1))
def C(t):return F(t),F(t)
@functools.lru_cache(None)
def bank(R):
 out=[(R-1,F(0)),(F(1,R)-1,(1-1/R)/2)]
 for t in map(F,('1/32','1/16','1/8','1/6','1/4','1/3','2/5','1/2','3/5','2/3','3/4','1','5/4','3/2','2','3','4','6','8','16','32')):
  m=R*(1+t*t)/(1+R*R*t*t)-1
  if abs(m)<F(1,50):continue
  l,h=sub(ang(R*t),scale(ang(t),1+m))
  assert h>=0
  h=F(math.ceil(10**7*h),10**7);out.append((m,h))
 return tuple(out)
def motion_bounds(x,u,v,R,sg):
 if sg<0:
  rr,ll=motion_bounds(scale(x,-1),scale(u,-1),scale(v,-1),R,1)
  return tuple(scale(q,-1) for q in ll),tuple(scale(q,-1) for q in rr)
 a=scale(u,-1);b=v;L=add(x,u);H=add(x,v)
 Ls=[];Us=[]
 for m,h in bank(R):
  U=add(L,scale(sub(C(h),a),1/m))
  V=add(sub(H,C(F(1,2))),scale(sub(b,C(h)),1/m))
  low,high=(V,U) if m>0 else (U,V)
  Ls.append(low);Us.append(high)
 return tuple(Ls),tuple(Us)
slopes=[F(k) for k in ('1/1000','1/100','1/32','1/16','1/8','1/4','1/2','3/4','1','5/4','2','3','4','8','32','100','1000')]
cnt=0;max_d=F(0);axis_cases=[]
for R in map(F,['7/5','2','3','32404/10000','4','7']):
 for r in (1+(R-1)/4,1+(R-1)/2,R):
  for t in slopes:
   for sg in (1,-1):
    x=ang(sg*t);u=sub(ang(sg*t/r),x);v=sub(ang(sg*r*t),x)
    L,U=motion_bounds(x,u,v,R,sg)
    # Independent interval rounding: all nonzero-slope true supports,
    # including tangent at same rational t if present, may be equality only
    # if the rounded intercept is exact (ends are strict for non-axis x).
    assert all(l[1]<=0 for l in L),(R,r,t,sg,'L',max(l[1] for l in L))
    assert all(h[0]>=0 for h in U),(R,r,t,sg,'U',min(h[0] for h in U))
    cnt+=len(L)+len(U)
    if R==F('32404/10000') and r==R and t==1 and sg==1:
     l=max(l[0] for l in L);h=min(h[1] for h in U);max_d=h-l
     axis_cases.append((float(l),float(h)))
print('AXIS_CUT actual rational nonaxis supports',cnt,'representative interval',axis_cases,'width',float(max_d))
# The slope sign controls and crossing pair formula are independent of tangent code.
cross=0
for r in map(F,['7/5','2','3','32404/10000','4','7']):
 for t,w in itertools.permutations([s*v for s in (-1,1) for v in slopes],2):
  if abs(t)<=abs(w):continue
  for q in (1/r,F(1),r):
   a,b=ang(t*q),ang(w*q)
   if t<0:a=add(a,C(1))
   if w<0:b=add(b,C(1))
   assert a[1]<b[0] or b[1]<a[0]
   s=int(a[0]>b[1]);L=scale(sub(add(a,b),C(s)),F(1,2));U=add(L,C(F(1,2)))
   assert any(L[1]<k<U[0] for k in (-1,0,1,2)),(t,w,r,q,s,L,U)
   cross+=1
print('AXIS_CUT actual crossing intervals',cross)
# Exhaustive discrete controls for modulo-lift obstruction; not proof by grid.
# endpoints multiples of 1/8; length≤1/2. Compare lifted intersections by
# exact integer endpoints, and allow arbitrary translated representatives.
ints=[(a,a+z) for a in range(-8,17) for z in range(5)]
def overlap(A,B):return max(A[0],B[0])<=min(A[1],B[1])
samples=[(a,a+z) for a in range(8) for z in range(5)]
def real_common(A,others):
 for lifts in itertools.product(range(-4,5),repeat=len(others)):
  J=[A]+[(B[0]+8*k,B[1]+8*k) for B,k in zip(others,lifts)]
  if max(a for a,b in J)<=min(b for a,b in J):return True
 return False
p=q=0
for A in samples:
 for B in ints:
  if B[0]>A[1] and A[0]+8>B[1]:
   assert not real_common(A,[B]);p+=1
  for D in ints:
   if D[0]>A[1] and A[0]+8>B[1] and B[0]+8>D[1]:
    assert not real_common(A,[B,D]);q+=1
print('AXIS_CUT exact interval pair/triple obstructions',p,q)
