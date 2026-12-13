from fractions import Fraction as Q
from itertools import product
from math import comb
def C(x):return x*(x-1)//2
vals={g:max(sum(s*t for s,t in zip(x[:3],x[3:])) for x in product(range(4),repeat=6) if sum(x)==g) for g in range(8,13)}
assert [vals[g] for g in range(12,7,-1)]==[18,15,13,11,10]
u4=[]
for e,lower in enumerate([0,0,0,2,4,8,12]):
 ds=sorted(set(sum(q*r for r,q in enumerate(p)) for p in product(range(9),repeat=5) if sum(p)==8 and sum(q*C(r) for r,q in enumerate(p))<=30-lower))
 assert ds and ds[0]==0;u4.append(ds[-1]);assert ds[-1]+e<=28
assert u4==[26,26,26,25,24,23,21]
assert [6+24-u+vals[12-u]+(u*(12-u) if u<=1 else u*(17-u)//2)+C(u) for u in range(4)]==[48,55,57,62]
def sq(p,q):return sum((x-y)**2 for x,y in zip(p,q))
T=((1,0,0),(0,1,0),(Q(-3,5),Q(-4,5),0))
lam=(Q(1,4),Q(1,3),Q(5,12))
assert sum(lam)==1 and all(sum(a*x[j] for a,x in zip(lam,T))==0 for j in range(3))
for h in (1,2):
 A=(0,0,h);B=(0,0,-h)
 U=((6,-2,0),(-2,4,0),(-2,-2,0))
 for i,u in enumerate(U):
  included=[sq(u,p) for p in (A,B,T[i])]
  excluded=[sq(u,p) for j,p in enumerate(T) if j!=i]
  assert max(included)<min(excluded)
 assert sum(a*(sq((0,0,0),x)-h*h) for a,x in zip(lam,T))==1-h*h<=0
 # The affine gap relation holds everywhere on the bisector and forces missing pair.
 # When h=1, both weighted barycenters/lifts agree: T cannot strictly beat both A,B at an arbitrary center.
 if h==1: assert sum(a*sq((0,0,0),x) for a,x in zip(lam,T))==(sq((0,0,0),A)+sq((0,0,0),B))/2
 else: assert max(sq((0,0,0),x) for x in T)<min(sq((0,0,0),A),sq((0,0,0),B))
print('C5 exact completion controls: 2 fixtures, 6 witnesses, 5 category counts, 7 bad-degree profiles')
