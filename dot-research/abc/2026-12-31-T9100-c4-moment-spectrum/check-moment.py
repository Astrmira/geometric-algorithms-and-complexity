#!/usr/bin/env python3
"""Exact moment/sup controls for synthetic finite rational power mixtures.
The actual general proof uses the geometric saturation comparison and
semialgebraic stationary candidates, not this restricted mixture example.
"""
from fractions import Fraction as F
from collections import Counter
import random, math
rng=random.Random(20261231);stats=Counter()
qs=[F(1,4),F(1,2),F(3,4),F(1),F(3,2),F(2),F(5,2)]
for trial in range(90):
    s=rng.randrange(2,5)
    # E values have exponents divisible by 4 so E^q is exact integer.
    powers=sorted(set([0]+[4*rng.randrange(1,5) for _ in range(4)]))
    weights=[F(1,s**rng.randrange(0,10)) for _ in powers]
    Z=sum(weights);weights=[w/Z for w in weights];values=[s**a for a in powers]
    for q in qs:
        r=math.floor(q)+1
        eq=[s**int(a*q) for a in powers]
        moment=sum(w*v for w,v in zip(weights,eq))
        def sat(t):return sum(w*min(F(1),t*e)**r for w,e in zip(weights,values))
        # For arbitrary positive rational t, compare q.denominator-th
        # powers of t^{-q} S_r(t) without irrational evaluation.
        def objpow(t):return sat(t)**q.denominator/t**q.numerator
        points=sorted(F(1,e) for e in values)
        scores=[eqi*sat(F(1,e)) for e,eqi in zip(values,eq)]
        M=max(scores)
        assert max(w*eqi for w,eqi in zip(weights,eq))<=M<=moment<=len(values)*M
        # On each interval between breakpoints, S=A+B t^r with nonnegative
        # constants, hence objective is convex in log t and bounded by
        # endpoint max. Verify interior values exactly too.
        for a,b in zip(points,points[1:]):
            mx=max(objpow(a),objpow(b))
            for i in range(1,8):
                t=(a*(8-i)+b*i)/8
                assert objpow(t)<=mx
                stats['exact_interval_objective_controls']+=1
        stats['exact_moment_sup_controls']+=1
# Exact exponents of the b=3/4,k=2 counterexample at rational q.
for q in qs+[F(2,3),F(7,10)]:
    a=F(3,2)*q;rare=2*q-F(1,3)
    assert max(a,rare)==(a if q<=F(2,3) else rare)
    stats['counterexample_kink_exponent_controls']+=1
print("Exact controls:",dict(sorted(stats.items())))
print("MATCH")
