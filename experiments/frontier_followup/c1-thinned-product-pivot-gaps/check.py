"""Exact checks for directed legal fibre repairs and nearest-window sweeps."""
from random import Random
from collections import Counter
from fractions import Fraction as F
rng=Random(466)
counts=Counter()
def picks(a,s,pivot=False):
    r=[]
    for lo,hi in [(0,s),(-3*s,4*s),(-10**9,-3*s),(4*s,10**9)]+([(-10**9,0),(s,10**9)] if pivot else []):
        w=[x for x in a if lo<=x<=hi]
        if w:r.extend([min(w),max(w)])
    return set(r)
for _ in range(5000):
    s=rng.randrange(1,20)
    g=rng.randrange(1,9)
    y=[rng.randint(0,s) for i in range(3)]
    X=[sorted({v,*rng.sample(range(-500,501),90)}) for v in y]
    c=[rng.randint(v,700) for v in y]
    near=[[x for x in a if x<=t] for a,t in zip(X,c)]
    v=[near[0][-1],near[1][-1],near[2][-g]]
    if v[2]<y[2]:continue
    # Any fixed pair may use any g-dense fibre (arbitrary residue pattern).
    fibre=X[2][rng.randrange(g)::g]
    lo=[picks(X[j],s) if j!=2 else picks(fibre,s,True) for j in range(3)]
    assert all(lo)
    score=lambda t:sum((u-w)**2 for u,w in zip(t,c))
    z=[min(b,key=lambda x:abs(x-a)) for a,b in zip(c,lo)]
    if max(v)>=4*s:
        assert score(z)<score(y)
        counts['gain']+=1
    else:
        assert score(z)-score(v)<=147*s*s
        counts['close']+=1
for _ in range(80):
    m=rng.randint(1,12)
    lines=[sorted(rng.sample(range(-100,101),rng.randint(1,25))) for i in range(m)]
    cuts=sorted({F(x+y,2) for a in lines for x,y in zip(a,a[m:])})
    windows=set()
    for c in [F(j,2)+F(1,4) for j in range(-202,202)]:
        w=tuple(tuple(sorted(sorted(a,key=lambda x:abs(x-c))[:m])) for a in lines)
        windows.add(w)
        for a,b in zip(lines,w):
            i=sum(x+y<2*c for x,y in zip(a,a[m:]))
            assert b==tuple(a[i:i+m])
    assert len(windows)==len(cuts)+1<=1+sum(map(len,lines))
    counts['combined_windows']+=len(windows)
assert counts['gain'] and counts['close']
print('PASS',dict(counts))
