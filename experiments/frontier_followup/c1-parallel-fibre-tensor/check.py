from fractions import Fraction as F
from itertools import product
import random

def norm(p): return sum(x*x for x in p)
def shift(p,w,s=1): return tuple(a+s*b for a,b in zip(p,w))

rng=random.Random(776)
n=0
for a in [F(1,4),F(1),F(4),F(7,3)]:
  for _ in range(1500):
    C=tuple(F(rng.randint(-15,15),5) for i in range(3))
    u=F(rng.randint(-15,15),5)
    w=F(rng.randrange(17),16)*a
    p=(F(rng.randrange(5)),F(rng.randrange(5)),u+w)
    R2=F(rng.randrange(900),20)
    b=a*F(rng.randrange(16,49),16)
    ss=[norm(shift(shift(p,(0,0,b),s),C,-1)) for s in [-1,0,1]]
    dj=max(0,u-C[2],C[2]-u-a)
    proj=norm(shift(p[:2],C[:2],-1))
    assert not all(x<R2 for x in ss) or proj<R2-(a+dj)**2
    assert not proj<R2-(a+dj)**2 or ss[1]<R2
    if ss[1]<R2 and min(ss[0],ss[2])>=R2:
      assert abs(C[2]-p[2])<b/2
    n+=1
# Equality: omitted middle copy can meet the original boundary,
# and equality in the projected disk is not treated as a hit.
assert norm((0,0,1)) == 1 and not 0 < 1-(1+0)**2
# An asymmetric rational stencil with virtual antipodal means.
V=[(F(2),F(0),F(0)),(F(-1),F(3),F(0)),(F(-1),F(-1),F(0))]
mu=[F(1,4),F(3,16),F(9,16)]
assert tuple(sum(a*b for a,b in zip(mu,zz)) for zz in zip(*V)) == (F(-1,4),0,0)
for s in (-1,1):
  v=(F(s,4),0,0)
  mins=[(F(1,4),F(3,16),F(9,16)),(F(5,12),F(7,48),F(21,48))][s>0]
  assert sum(mins)==1
  assert tuple(sum(a*b for a,b in zip(mins,zz)) for zz in zip(*V))==v
  assert sum(a*norm(b) for a,b in zip(mins,V))>=norm(v)
M=F(10); a=F(1)
m=0
for _ in range(3000):
  p=tuple(F(rng.randrange(-20,21),10) for _ in range(3))
  c=tuple(F(rng.randrange(-20,21),10) for _ in range(3))
  wp=(F(rng.randrange(-3,4),1000),F(0),F(1))
  wn=(F(0),F(rng.randrange(-3,4),1000),F(1))
  rel=shift(p,c,-1)
  assert norm(rel)<=M*M
  assert all(norm(shift(w,(0,0,1),-1))<=min(a/16,a*a/(16*M))**2 for w in (wp,wn))
  dp,dm=norm(shift(rel,wp)),norm(shift(rel,wn,-1))
  assert max(dp,dm)>=norm(rel[:2])+(a/2+abs(rel[2]))**2
  if norm(rel)<min(dp,dm):
    assert abs(rel[2]) < a*(F(17,16)**2+F(1,8))/2
  m+=1
print(n,'exact variable-length parallel projection predicates;',m,'nonparallel distance predicates; rational asymmetric stencil')
