from itertools import combinations
from random import Random
from math import comb
rng=Random(218)
for d in range(6,10):
    n=2**(d-1)
    labels=[(h,x,y) for h in range(d+1) for x in range(0,2**h,2) for y in range(0,2**(d-h),2)]
    m=len(labels)
    assert m==(d+3)*2**(d-2)
    identities=list(range(m))
    maps=[]
    for _ in range(2):
        rng.shuffle(identities); maps.append(dict(zip(labels,identities)))
    def pairs(mp):
        return {tuple(sorted((mp[0,0,v],mp[d,u,0]))):(u,v) for u in range(0,2*n,2) for v in range(0,2*n,2)}
    def trace(mp,u,v):
        return {mp[h,u>>(d-h),v>>h] for h in range(d+1) if not ((u>>(d-h)|v>>h)&1)}
    I=range((d+2)//3,2*d//3+1)
    E,F=map(pairs,maps); assert len(E)==len(F)==n*n
    both=set(E)&set(F)
    vertices=set(sum((list(p) for p in both),[])) if len(both)<1000 else {i for p in both for i in p}
    bad=0; charges=0; counts={}
    for e,(u,v) in E.items():
        marks=[(h,u>>(d-h),v>>h) for h in I if not ((u>>(d-h)|v>>h)&1)]
        bad+=not marks
        for mark in marks:counts[mark]=counts.get(mark,0)+1
        if e in both:
            c=trace(maps[0],u,v); f=trace(maps[1],*F[e])
            assert c&vertices==f&vertices==set(e)
            for mark in marks:
                assert maps[0][mark] in c
                assert (maps[0][mark],1) not in {(i,0) for i in f}
                charges+=1
    assert len(counts)==len(I)*n//2
    assert all(k==2**(d-2) for k in counts.values())
    assert bad*4**len(I)==n*n*3**len(I)
    s=(d+3)//2; enc=set()
    for a,b in combinations(range(s),2):
        for i in range(a*n,(a+1)*n):
            for j in range(b*n,(b+1)*n):
                assert (i,j) not in enc; enc.add((i,j))
    assert len(enc)==comb(s,2)*n*n
    print(d,m,len(both),charges,bad,comb(s,2))
