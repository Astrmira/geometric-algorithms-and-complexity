from fractions import Fraction as F
from itertools import product
from collections import Counter
from math import comb
import json
n=4;M=2;p=F(13,25)
f=(F(0),F(25,13),F(25,169),F(3925,2197))
labels=[z for z in product((0,1),repeat=n) if 1<=sum(z)<=3]
def mul(a,b):
 x=[F(0)]*(len(a)+len(b)-1)
 for i,u in enumerate(a):
  for j,v in enumerate(b):x[i+j]+=u*v
 return x
def poly(z):
 theta=F(sum(z),n)
 u=[F(x)-theta for x in z]
 nu=(theta-p)/p
 a=1/(p**3*(1+nu**3))
 d=theta-p
 poly=[1,3*a*d*d,3*a*d,a]
 c=[1]
 for _ in range(M):c=mul(c,poly)
 return c,u
counts=Counter();weighted=[Counter() for z in labels]; polys=[poly(z) for z in labels]
for s in product(range(n),repeat=3*M):
 d=tuple(s.count(i) for i in range(n));counts[d]+=1
 for j,z in enumerate(labels):
  theta=F(sum(z),n);v=1+(theta/p-1)**3
  w=F(1)
  for b in range(0,3*M,3): w*=f[sum(z[i] for i in s[b:b+3])]/v
  weighted[j][d]+=w
for j in range(len(labels)): assert sum(weighted[j].values())==n**(3*M)
k=neg=0
for j,(c,u) in enumerate(polys):
 for i,(d,v) in enumerate(polys):
  r=sum(x*y for x,y in zip(u,v))/n
  cross=sum(c[e]*d[e]*r**e/comb(3*M,e) for e in range(3*M+1))
  truth=sum(weighted[j][s]*weighted[i][s]/q for s,q in counts.items())/n**(3*M)
  assert cross==truth
  k+=1;neg+=r<0
print(json.dumps(dict(exact_bin_degree_shapes=len(counts),exact_cross_moments=k,negative_covariance_moments=neg),sort_keys=True))
