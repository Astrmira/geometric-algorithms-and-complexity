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
T=list(map(F,['1/1000000','1/10000','1/1000','1/100','1/32','1/16','1/8','1/4','1/2','3/4','1','5/4','2','3','4','8','32','100','1000','10000','1000000']))
K=list(map(F,['101/100','11/10','5/4','3/2','2','5/2','3','16/5','4','7']))
N=0;near=[]
for R in map(F,['7/5','2','32404/10000','4','7']):
 for r in (1+(R-1)/4,1+(R-1)/2,R):
  kap=R/(R-1)
  for t in T:
   beta=ang(t);a=sub(beta,ang(t/r));b=sub(ang(r*t),beta)
   for k in K:
    K0=k/(k-1)
    if a[0]>=k*b[1]:
     assert beta[0]>F(1,2)-K0*b[0]
     assert beta[1]<=F(1,2)-kap*b[1]
     assert K0>=kap
     N+=1
     if t==1000000 and k==2 and r==R==F('32404/10000'):near.append(float((K0-kap)*b[1]))
    if b[0]>=k*a[1]:
     assert beta[1]<K0*a[0]
     assert beta[0]>=kap*a[1]
     assert K0>=kap;N+=1
print('VANISHING_RATIO exact physical conditional windows',N,'example normalized width',near)
