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

T=list(map(F,['1','5/4','3/2','2','3','4','6','8','12','20','40','100']))
K=list(map(F,['6/5','7/5','3/2','2','5/2','3','16/5']))
def motion(r,t):
 P=(r-1)*t/(r+t*t);Q=(r-1)*t/(1+r*t*t)
 a,b=ang(P),ang(Q);s=add(a,b);d=C(0) if t==1 else sub(a,b)
 assert s[0]>0 and d[0]>=0
 return a,b,s,d
def bank(k):
 B=[(C(0),C(0))]+[(s,d) for a,b,s,d in (motion(k,t) for t in reversed(T))]
 out=[]
 for (s0,d0),(s1,d1) in zip(B,B[1:]):
  assert s0[1]<s1[0]
  m=((d1[0]+d1[1])/2-(d0[0]+d0[1])/2)/((s1[0]+s1[1])/2-(s0[0]+s0[1])/2)
  m=F(round(m*10**6),10**6)
  h=min(d0[0]-max(m*s0[0],m*s0[1]),d1[0]-max(m*s1[0],m*s1[1]))
  h=F(math.floor(h*10**7),10**7)
  out.append((s0[1],s1[0],m,h))
 # also include origin ray to every positive sample
 for s,d in B[1:-1]:
  m=F(math.floor(d[0]/s[1]*10**6),10**6)
  out.append((F(0),s[0],m,F(0)))
 return out
TT=[F(i,4) for i in range(4,161)]+list(map(F,['50','100','200','1000']))
N=W=0
for k in K:
 B=bank(k);M=motion(k,F(1))[2][1]
 for r in (k,k+F(1,100),k+F(1,4),k+1):
  for t in TT:
   a,b,s,d=motion(r,t)
   if s[0]>M or a[0]>k*b[1]:
    assert r>k;W+=1
   for l,h,m,c in B:
    if l<=s[0] and s[1]<=h:
     assert d[0]>=max(m*s[0],m*s[1])+c
     N+=1
print('COMMON_SCALE actual lower segment controls',N,'true triggering witnesses',W)
