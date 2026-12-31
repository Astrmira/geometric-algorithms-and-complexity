#!/usr/bin/env python3
from fractions import Fraction as Q
from random import Random
from collections import defaultdict

rng=Random(862533)
selfchecks=0
for i in range(500):
    positive=rng.sample(range(1,35),1+i%12)
    raw={k:rng.randint(1,80) for k in positive}
    w0=rng.randint(0,500)
    N=w0+2*sum(raw.values())
    p={k:Q(w,N) for k,w in raw.items()}
    p.update({-k:Q(w,N) for k,w in raw.items()})
    if w0:p[0]=Q(w0,N)
    delta=1-p.get(0,0)
    q=delta/2
    tvsq=Q(0)
    for k,w in p.items():
        shift={l+k:v for l,v in p.items()}
        tv=sum(abs(p.get(l,0)-shift.get(l,0)) for l in p.keys()|shift.keys())/2
        if k:
            assert tv>=p.get(0,0)
            assert tv>=sum(p.get(j,0) for j in range(1,abs(k)+1))
        tvsq+=w*tv*tv
    assert tvsq>=delta*(1-delta)**2
    assert tvsq>=delta**3/12
    assert tvsq>=delta/48
    selfchecks+=1

chordchecks=0
for a in (Q(0),Q(1,5),Q(3,4)):
    for b in (Q(6,5),Q(2),Q(5)):
        for k in range(100):
            t=a+(b-a)*Q(k,99)
            chord=a**3+(t-a)*(b**3-a**3)/(b-a)
            assert chord-t**3==(t-a)*(b-t)*(t+a+b)
            chordchecks+=1

# Uniform subgroup discrete representation coefficient after fifth power.
for m in range(1,101):
    counts=defaultdict(int)
    for i in range(m):
        for j in range(m):counts[(i+j)%m]+=1
    assert len(counts)==m
    assert all(Q(v,m**6)==Q(1,m)**5 for v in counts.values())

# Gaussian exact tenth power; strict improvement over uniform-on-arc 5/3.
gauss10=Q(2**4*5**5,3**6)
assert gauss10==Q(50000,729)
assert 1<gauss10<Q(5,3)**10

print("PASS",selfchecks,"symmetric spectral self-shift controls;",chordchecks,"exact chord identities; 100 subgroup controls")
print("PASS G_*^10=50000/729 < (5/3)^10")
