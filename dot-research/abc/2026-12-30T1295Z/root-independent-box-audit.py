from fractions import Fraction as F
from math import isqrt
from itertools import combinations
import json
D=json.load(open('A1-separated-planar-mixed-exact-universal-threshold-data.json'))['box']
B=[(tuple(F(x) for x in t['box']),t['reason']) for t in D['leaves']]
v=F(8,15);K=F(27,20);C=F(107,100);N=10**10
def lo(q):
 q=max(F(0),q);return F(isqrt((q.numerator*N*N)//q.denominator),N)
def hi(q):
 r=lo(q);return r if r*r==q else r+F(1,N)
def excluded(B):
 s0,s1,x0,x1=B
 if x0>s1 or x0>(K-s0*s0)/2:return True
 X=min(x1,s1,(K-s0*s0)/2)
 if X<=0:return True
 H=2*v*s1+v*v
 w=(C-H/2)/(2*X)
 if w>s1+v-F(1,2):return True
 yy=s0*s0-X*X
 if yy>0:
  zz=H*H/(16*yy)
  w=max(w,lo(C-zz))
  if w>s1+v-F(1,2):return True
  z=hi(zz)
 else:z=None
 h=(w+F(1,2))**2
 if h>(s1+v)**2:return True
 if z is not None:
  M=max(F(0),lo(1+s0*s0+2*x0)-v)
  Z=lo(M*M-F(1,4))
  if h+max(F(0),Z-z)**2>(s1+v)**2:return True
 return False
assert all(excluded(x) for x,_ in B)
assert all(F(1,2)<=s0<s1<=1 and 0<=x0<x1<=1 for (s0,s1,x0,x1),_ in B)
for (a,_),(b,_) in combinations(B,2):
 assert max(a[0],b[0])>=min(a[1],b[1]) or max(a[2],b[2])>=min(a[3],b[3])
assert sum((s1-s0)*(x1-x0) for (s0,s1,x0,x1),_ in B)==F(1,2)
print('Independent Python Fraction audit:',len(B),'valid excluded boxes; all 1540 disjoint interiors; exact full area 1/2 at 10^-10 sqrt rounding.')
