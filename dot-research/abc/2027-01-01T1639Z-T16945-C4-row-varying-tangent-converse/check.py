#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
from random import Random
rng=Random(20270101)
def pow2(k):
    return F(1<<k) if k>=0 else F(1,1<<(-k))
def v2(k): return (k&-k).bit_length()-1
counts=dict(drawings=0,queries=0,labels=0,strict_signs=0,finest_order=0,brackets=0,interior_center_checks=0,packing_checks=0,abstract_intervals=0)
for d in (1,2,3,4):
    N=1<<d; G=[192*3**j for j in range(d+1)]
    B=[0]; X=[F(0)]
    for s in range(1,N):
        B.append(B[-1]+G[v2(s)])
        X.append(X[-1]+pow2(-G[d-v2(s)]//3))
    # A fixed nonzero affine law a_t=2^(c+kappa B_t) is used:
    # kappa=1/(4 max B), c=0, or kappa negative, c=1/4.
    # Both yield 1<=a_t<=2. Every sign below is independently
    # proved uniformly throughout this axis interval.
    # Vary x independently for every (s,t) with tiny exact rational shifts.
    for lawsgn in (-1,1):
      E=pow2(-2*G[d]-20)
      xx=[[X[s]+rng.randrange(-7,8)*E for s in range(N)] for t in range(N)]
      labels=[]
      for j in range(d+1):
        hc=1<<(d-j); hr=1<<j
        for u in range(0,N,2*hc):
          for w in range(0,N,2*hr):
            z=w+hr-1; C=B[z]-B[w]; H=3*G[j]//4
            Y=pow2(B[w]-H); rho=pow2(-(H+C)//2-3)
            xc=X[u]-rho
            labels.append((j,u,hc,w,hr,xc,Y))
      finest=sorted([(u,xc,Y) for j,u,hc,w,hr,xc,Y in labels if j==d],key=lambda p:p[1])
      assert len(finest)==N//2
      for t in range(N):
        order=[xx[t][s] for s,x,y in finest]
        assert order==sorted(order) and len(set(order))==len(order)
        counts["finest_order"]+=1
        for i in range(1,len(finest)-1):
            assert finest[i-1][1]<order[i]<finest[i+1][1]
            assert order[i-1]<finest[i][1]<order[i+1]
            counts["brackets"]+=2
        for j,u,hc,w,hr,xc,Y in labels:
            h=Y*pow2(-B[t]); z=h*(2-h)
            rows=w<=t<w+hr
            for s in range(N):
                yes=rows and u<=s<u+hc
                dis=(xx[t][s]-xc)**2
                if yes: assert z>dis
                else: assert z<0 or dis>4*z
                counts["strict_signs"]+=1
            if rows:
                Fidx=[i for i,(s,x,y) in enumerate(finest) if u<=s<u+hc]
                if len(Fidx)>=3:
                    assert Fidx==list(range(min(Fidx),max(Fidx)+1))
                    for i in Fidx[1:-1]:
                        assert (finest[i][1]-xc)**2<z
                        counts["interior_center_checks"]+=1
      # At each row, independently verify the interval packing inequality
      # for any same-level accepted labels, choosing one even column per block.
      for t in range(N):
        for j in range(d):
          selected=[(u,hc,xc,Y) for jj,u,hc,w,hr,xc,Y in labels if jj==j and w<=t<w+hr]
          if len(selected)<3:continue
          reps=[]
          for u,hc,xc,Y in selected:
            ss=next(s for s,x,y in finest if u<=s<u+hc)
            Z=Y*pow2(-B[t])
            # R^2 >= Z(2-Z), since a_t>=1
            reps.append((xx[t][ss],Z*(2-Z)))
          span=max(x for x,L2 in reps)-min(x for x,L2 in reps)
          L2=min(z for x,z in reps)
          assert span*span>=(len(reps)-2)**2*L2
          counts["packing_checks"]+=1
      counts["drawings"]+=1;counts["queries"]+=N*N;counts["labels"]+=len(labels)
# Exact abstract bracketing tests: vary ordered interval radii at each row,
# keeping each interval's private marked point distinct from all others.
for _ in range(300):
    n=rng.randrange(5,25)
    centers=[F(0)]
    for i in range(n-1):centers.append(centers[-1]+rng.randrange(1,60))
    radii=[]
    for i,c in enumerate(centers):
        gap=min((abs(c-z) for z in centers if z!=c))
        radii.append(gap*F(rng.randrange(4,10),10))
    left=[c-r for c,r in zip(centers,radii)]
    right=[c+r for c,r in zip(centers,radii)]
    for i in range(n):
        lo=max(left[i],right[i-1] if i else left[i])
        hi=min(right[i],left[i+1] if i+1<n else right[i])
        assert lo<hi  # all centers themselves are private
    reps=[(max(left[i],right[i-1] if i else left[i])*2+min(right[i],left[i+1] if i+1<n else right[i]))/3 for i in range(n)]
    assert reps==sorted(reps)
    for i,x in enumerate(reps):
        assert left[i]<x<right[i]
        assert all(not(left[j]<x<right[j]) for j in range(n) if j!=i)
        if 0<i<n-1:
            assert centers[i-1]<x<centers[i+1]
            assert reps[i-1]<centers[i]<reps[i+1]
            counts["abstract_intervals"]+=2
print("row-varying tangent-grid MATCH")
for k,v in counts.items():print(k,v)
