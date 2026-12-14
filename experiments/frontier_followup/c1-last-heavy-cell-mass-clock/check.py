"""Exact checks of constants and mass-bin accounting. Not a proof by sampling."""
from fractions import Fraction as F
from random import Random
from collections import Counter
assert 12*(F(1,2)-F(7,2*64)) > F(7,2)
for m in range(128):
    assert sum((4**(h+1)-1)//3 for h in range(m+1))*9<=16*4**m
for b in range(501):
    m=max([j for j in range(b+1) if 4**j*(b+2)**6 < 2**(b+1)],default=-1)
    assert sum((4**(h+1)-1)//3 for h in range(m+1))*(b+2)**6 <= 4*2**b
rng=Random(12345)
cases=tasks=heavy=0
for _ in range(12):
    pts=[tuple([0]*rng.choice([0,12,100])+[rng.randrange(8) for _ in range(20)]) for i in range(400)]
    pts+=pts[:20]*4
    # terminate at individual leaves by repeating zero; all paths length 120
    pts=[p+(0,)*(120-len(p)) for p in pts]
    tree=Counter(p[:i] for p in pts for i in range(121))
    for k in (1,2,5,6,10,63,128,480):
        groups={}
        for p,v in sorted(tree.items(),key=lambda t:len(t[0])):
            if v<k: continue
            heavy+=1
            b=(v//k).bit_length()-1
            if p and (tree[p[:-1]]//k).bit_length()-1==b:
                root=ancestor[p[:-1]]
                assert p[:-1]==groups[root]
            else:
                if not p: ancestor={}
                root=p
            groups[root]=p
            ancestor[p]=root
            assert sum(tree[p+(a,)] for a in range(8) if tree[p+(a,)]<k)<8*k
        assert len(groups)*k<=2*len(pts)
        cases+=1; tasks+=len(groups)
print("PASS: column slope; 128 geometric sums; 501 terminal cutoffs; finite tree cases/tasks/heavy nodes:",cases,tasks,heavy)
