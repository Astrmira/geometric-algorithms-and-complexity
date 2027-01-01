#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
from random import Random
from math import isqrt
rng=Random(20270101)
def extrema(P,d):
    Q=set()
    for j in range(d):
        lines={}
        for p in P:
            key=p[:j]+p[j+1:]
            old=lines.get(key)
            if old is None: lines[key]=[p,p]
            else:
                if p[j]<old[0][j]:old[0]=p
                if p[j]>old[1][j]:old[1]=p
        for pair in lines.values():Q.update(pair)
    return Q
def qnorm(v):return sum(x*x for x in v)
def direction(d):
    k=[F(rng.randrange(-10,11),rng.randrange(1,10)) for _ in range(d-1)]
    n=qnorm(k); z=1+n
    p=[2*x/z for x in k]+[(1-n)/z]
    assert qnorm(p)==1
    return p
def stock(d,l):
    # Dense interior star guarantees non-extrema points, plus random
    # lattice points and all corners. No floating hull routine is used.
    P=set(product((0,l-1),repeat=d))
    middle=(l//2,)*d
    for j in range(d):
        for s in range(l):
            p=list(middle);p[j]=s;P.add(tuple(p))
    for _ in range(140):
        P.add(tuple(rng.randrange(l) for _ in range(d)))
    return sorted(P)
counts=dict(stocks=0,points=0,extrema=0,ball_queries=0,ellipsoid_queries=0,nonextreme_queries=0,hit_checks=0,scale_banks=0)
for d in (2,3,4,5):
  for l in (3,5,9):
    for rep in range(4):
      P=stock(d,l);Q=extrema(P,d)
      assert 0<len(Q)<=min(len(P),2*d*l**(d-1))
      assert set(Q)<=set(P)
      interior_candidates=[p for p in P if p not in Q]
      # Pick tau far above the sufficient grid-curvature threshold.
      tau=100*d**(d+2)*l**(d+1)
      for mode in ("ball","ellipsoid"):
        axes=[tau]*d if mode=="ball" else [tau*(j+2) for j in range(d)]
        # All ellipsoid axes positive integer, inner tangent radius >=
        # min_axis²/max_axis >= tau/(d+1) and exceeds the theorem threshold.
        assert F(min(axes)**2,max(axes))>4*d**(d+1)*l**(d+1)
        for i in range(18):
          p=rng.choice(interior_candidates if interior_candidates and i%2==0 else P)
          if p not in Q:counts["nonextreme_queries"]+=1
          n=direction(d)
          # A rational query boundary point whose normalized vector is
          # (1-small)*n, so p is just inside. Include exact tangencies.
          eps=F(0) if i%4==0 else F(1,tau**3)
          c=[F(p[j])-(1-eps)*axes[j]*n[j] for j in range(d)]
          def power(x):return sum(((F(x[j])-c[j])/axes[j])**2 for j in range(d))-1
          # Closed convention for exact tangencies, otherwise open.
          assert power(p)==(1-eps)**2-1
          if eps==0:
              assert any(power(x)<=0 for x in Q)
          else:
              assert any(power(x)<0 for x in Q)
          # If p not selected, some selected witness is strictly closer,
          # hence also hits the closed tangent.
          if p not in Q: assert min(power(x) for x in Q)<power(p)
          counts[mode+"_queries"]+=1
          counts["hit_checks"]+=1
      counts["stocks"]+=1;counts["points"]+=len(P);counts["extrema"]+=len(Q)
# Multiple disjoint grid cells, exact local extrema size bound.
for d in (2,3,4):
  for l in (3,5):
    M=8*l; P=set()
    for j in range(1400):P.add(tuple(rng.randrange(-M,M+1) for _ in range(d)))
    bins={}
    for p in P:
        key=tuple((x+M)//l for x in p);bins.setdefault(key,[]).append(p)
    Q=set()
    for pts in bins.values():Q.update(extrema(pts,d))
    assert len(Q)<=min(len(P),2*d*l**(d-1)*((2*M+1+l-1)//l)**d)
    counts["scale_banks"]+=1
print("lattice curvature universal hitting MATCH")
for k,v in counts.items():print(k,v)
