#!/usr/bin/env python3
"""Exact rational controls for the free-parameter mean/typical mismatch.
Uses b=3/4 and fourth-power z-coordinates so all actual widths are rational.
No numerical simulation is used for the analytic asymptotic claim.
"""
from fractions import Fraction as F
from itertools import combinations,combinations_with_replacement,permutations,product
from collections import Counter,defaultdict
from functools import lru_cache
import random, math
rng=random.Random(20261231);stats=Counter()
def inside(theta,u,w):
    return w in u and all(abs(a-v[0])<1 for a,v in zip(theta,u))
def outside(theta,u,w):
    return w not in u and all((a-v[0])**8<w[1]**6 for a,v in zip(theta,u))
def boxhit(theta,c,r):return all(abs(a-b)<r for a,b in zip(theta,c))
def windows(P,k):
    out=[]
    for S in combinations(range(len(P)),k):
        u=tuple(sorted((P[i] for i in S),key=lambda a:a[0]))
        r=min([F(1)]+[P[j][2]**3 for j in range(len(P)) if j not in S])
        out.append((tuple(w[0] for w in u),r,S,u))
    return out
def exact_cover(bank,k):
    # All point-incidence masks from endpoint arrangement for open boxes.
    coords=[]
    for j in range(k):
        a=sorted({v for c,r,S,u in bank for v in [c[j]-r,c[j]+r]})
        coords.append(a+[(x+y)/2 for x,y in zip(a,a[1:])])
    # Intersect precomputed per-axis masks instead of rechecking all boxes.
    axis=[]
    for j in range(k):
        axis.append(set(sum(1<<i for i,(c,r,S,u) in enumerate(bank)
                         if abs(a-c[j])<r) for a in coords[j]))
    masks={(1<<len(bank))-1}
    for choices in axis:masks={a&b for a in masks for b in choices if a&b}
    maximal=[a for a in masks if not any(a!=b and a&b==a for b in masks)]
    @lru_cache(None)
    def go(rem):
        if not rem:return 0
        bit=rem&-rem
        return 1+min(go(rem&~a) for a in maximal if a&bit)
    stats['actual_parameter_masks']+=len(masks)
    return go((1<<len(bank))-1)
for k,m,count in [(2,7,60),(3,6,20),(4,6,6)]:
    for _ in range(count):
        x=sorted(rng.sample(range(1,64),m))
        t=rng.sample(range(1,20),m)
        P=[(F(a,64),F(b,20)**4,F(b,20)) for a,b in zip(x,t)]
        bank=windows(P,k)
        pivot=min(range(m),key=lambda i:P[i][1]);r=P[pivot][2]**3
        for c,R,S,u0 in bank:
            assert R>=r and (pivot in S or R==r)
            u=tuple(w[:2] for w in u0); Q=[w[:2] for w in P]
            assert len(set(u))==k and all(u[i][0]<u[i+1][0] for i in range(k-1))
            for theta in [c,tuple(a+R for a in c),tuple(a+R/2 for a in c),
                          tuple(a-2*R for a in c),
                          tuple(F(rng.randrange(65),64) for _ in c)]:
                I=[inside(theta,u,w) for w in Q]
                O=[outside(theta,u,w) for w in Q]
                assert all(not(a and b) for a,b in zip(I,O))
                assert (all(I[j] for j in S) and all(O[j] for j in range(m) if j not in S))==boxhit(theta,c,R)
                stats['inside_outside_checks']+=m
            # Any other sorted k-subset cannot select S by label tests.
            for S2 in combinations(range(m),k):
                u2=tuple(Q[i] for i in S2)
                if S2!=S:assert not all(inside(c,u2,Q[j]) for j in S)
                stats['distinct_label_controls']+=1
        opt=exact_cover(bank,k)
        sub=windows([w for i,w in enumerate(P) if i!=pivot],k)
        assert exact_cover(sub,k)<=opt
        groups=defaultdict(dict)
        for i,w in enumerate(P):
            if i!=pivot:
                idx=w[0]//r
                groups[idx%4][idx]=i
        chosen=list(max(groups.values(),key=len).values())
        pack=[(c,R) for c,R,S,u in bank if all(i in chosen for i in S)]
        assert len(pack)==math.comb(len(chosen),k) if len(chosen)>=k else len(pack)==0
        assert len(pack)<=opt
        for (c,R),(a,S) in combinations(pack,2):
            assert R==S==r and any(abs(x-y)>R+S for x,y in zip(c,a))
            stats['strict_disjoint_actual_windows']+=1
        coords=[tuple((F(i)+F(1,2))*r for i in [a//r for a in c]) for c,R,S,u in bank]
        assert all(boxhit(theta,c,R) for theta,(c,R,S,u) in zip(coords,bank))
        stats['physical_stocks']+=1;stats['physical_demands']+=len(bank)
# Exact sorted-net index correction including repeated/boundary target coordinates.
for k in range(2,5):
    for _ in range(30):
        x=sorted(F(a,64) for a in rng.sample(range(1,64),12))
        delta=max(b-a for a,b in zip([F(0)]+x,x+[F(1)]))
        m=len(x)
        for y in combinations_with_replacement([F(i,8) for i in range(9)],k):
            q=[min(range(1,m+1),key=lambda j:(abs(x[j-1]-a),j)) for a in y]
            js=[];j=0
            for i,qi in enumerate(q,1):
                j=min(m-k+i,max(qi,j+1));js.append(j)
            assert all(a<b for a,b in zip(js,js[1:]))
            assert all(abs(a-b)<=k for a,b in zip(js,q))
            assert all(abs(x[j-1]-a)<=(k+1)*delta for j,a in zip(js,y))
            stats['ordered_simplex_net_controls']+=1
# b=3/4, n=s^3, t0=s^-4. The actual rare global minimum event
# has probability comparable to n*t0, with conditional cost cap n^2.
for s in range(2,9):
    n=s**3;t0=F(1,s**4);p=1-(1-t0)**n
    assert n*t0/2<=p<=n*t0
    assert F(s**5,2)<=n*n*p<=s**5
    stats['exact_rare_event_probability_controls']+=1
print("Exact controls:",dict(sorted(stats.items())))
print("MATCH")
