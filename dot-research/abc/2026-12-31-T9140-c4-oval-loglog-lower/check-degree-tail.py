#!/usr/bin/env python3
"""Exact rational sublevel degree-tail controls (curved implicit graphs).
Analytic lemma proves the general physical F_Q estimate; this tests parabolic
and cubic convex profiles with shifts, finite boundaries, and varying mesh.
"""
from fractions import Fraction as F
from collections import defaultdict,Counter
import math
stats=Counter()
for M in [16,32,64,128,256,512,1024]:
    h=F(1,M)
    for a in [F(-1,2),F(-1,7),F(0),F(2,5)]:
        for b in [F(-1,3),F(0),F(1,4)]:
            for c in [F(0),F(1,10),F(-1,10)]:
                # g''=2+6cp >= 7/5 uniformly for p in [-1,1].
                assert 2-6*abs(c)>0
                deg=defaultdict(int);edges=0
                for i in range(-M,M+1):
                    p=F(i,M);g=p*p+a*p+b+c*p*p*p
                    lo=math.ceil(M*g-2);hi=math.floor(M*g+2)
                    row=0
                    for j in range(max(lo,-M),min(hi,2*M)+1):
                        assert abs(F(j,M)-g)<=2*h
                        deg[j]+=1;row+=1;edges+=1
                    assert row<=5
                    stats['strong_coordinate_rows']+=1
                mx=max(deg.values(),default=0)
                assert mx*mx<=300*M
                assert edges<=5*(2*M+1)
                for D in range(1,mx+2):
                    count=sum(v>=D for v in deg.values())
                    assert count*D*D<=500*M
                    stats['rational_degree_tail_thresholds']+=1
                stats['curved_graph_controls']+=1
print("Exact controls:",dict(sorted(stats.items())))
print("MATCH")
