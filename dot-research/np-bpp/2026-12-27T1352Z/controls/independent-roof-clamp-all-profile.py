#!/usr/bin/env python3
"""Exhaustive small integer quadratic roof clamp and exact fiber recourse.
Independent algebra control, not universal original source tractability.
"""
from itertools import product,combinations
from random import Random
rng=Random(20261227); n=5; root=3
zlist=list(product((0,1),repeat=n)); paired=list(product((0,1),repeat=2*n)); cases=36
clamps=checked=nontrivial=0
for _ in range(cases):
 a=[rng.randrange(-4,5) for _ in range(n)]
 b={(i,j):rng.randrange(-5,6) for i,j in combinations(range(n),2)}
 def q(z):return sum(a[i]*z[i] for i in range(n))+sum(v*z[i]*z[j] for (i,j),v in b.items())
 def roof2(y):
  l,r=y[:n],y[n:];k=sum(a[i]*(l[i]+1-r[i]) for i in range(n))
  return k+sum(v*(l[i]*l[j]+(1-r[i])*(1-r[j]) if v<0 else l[i]*(1-r[j])+l[j]*(1-r[i])) for (i,j),v in b.items())
 mins=[]; best=None
 for y in paired:
  f=roof2(y)
  if best is None or f<best:mins=[y];best=f
  elif f==best:mins.append(y)
 lo=tuple(min(y[i] for y in mins) for i in range(2*n)); hi=tuple(max(y[i] for y in mins) for i in range(2*n))
 assert roof2(lo)==roof2(hi)==best
 assert hi==tuple(1-v for v in lo[n:]+lo[:n])
 pins={i:lo[i] for i in range(n) if lo[i]+lo[n+i]==1}
 nontrivial+=bool(pins)
 for z in zlist:
  y=z+tuple(1-v for v in z); assert roof2(y)==2*q(z)
  yp=tuple(min(max(y[i],lo[i]),hi[i]) for i in range(2*n)); zp=yp[:n]
  assert yp[n:]==tuple(1-v for v in zp) and q(zp)<=q(z)
  assert all(zp[i]==v for i,v in pins.items()) and all(zp[i]==z[i] for i in range(n) if i not in pins); clamps+=1
 for x in product((0,1),repeat=root):
  if any(x[i]!=v for i,v in pins.items() if i<root):continue
  fiber=[z for z in zlist if z[:root]==x]
  orig=min(map(q,fiber)); restrict=min(q(z) for z in fiber if all(z[i]==v for i,v in pins.items()))
  assert orig==restrict;checked+=1
print('quadratics',cases,'nontrivial labels',nontrivial,'consistent clamps',clamps,'exact root-slice profiles',checked)
