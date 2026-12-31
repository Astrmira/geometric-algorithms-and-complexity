#!/usr/bin/env python3
"""Exact algebra controls for ordered discrete products and tube scaling."""
from itertools import permutations,combinations
from fractions import Fraction as Q
from collections import Counter

G=list(permutations(range(3)))
e=tuple(range(3))
def mul(a,b):return tuple(a[b[i]] for i in range(3))
def inv(a):return tuple(a.index(i) for i in range(3))
def subgroup(S):
    return e in S and all(mul(x,y) in S for x in S for y in S)

arraychecks=0;eqchecks=0;badcosets=0
for n in range(1,len(G)+1):
    for seq in combinations(G,n):
        A=set(seq);a=seq[0]
        cnt=Counter(mul(x,y) for x in A for y in A)
        assert sum(cnt.values())==n*n
        assert max(cnt.values())<=n
        # For uniform weights D=1 iff every nonzero product multiplicity is n.
        equality=all(c==n for c in cnt.values())
        reflection=all({mul(inv(x),s) for x in A}==A for s in cnt)
        L={mul(x,inv(a)) for x in A}
        normalizes={mul(mul(inv(a),l),a) for l in L}==L
        compatible=subgroup(L) and normalizes
        assert equality==reflection==compatible
        eqchecks+=equality
        if subgroup(L) and not normalizes:
            assert len(cnt)>n
            badcosets+=1
        arraychecks+=1

# Uniform Gaussian and cross-tube exponents for dimensions and rational p.
scales=0
for d in range(1,20):
    for h1 in range(d):
        for h2 in range(d):
            for hcap in range(max(0,h1+h2-d),min(h1,h2)+1):
                k1=d-h1;k2=d-h2
                for p in (Q(4,3),Q(2),Q(3),Q(7,2)):
                    r=1/(2*p-1)
                    assert -k1*(2*p-1)*r+k1==0
                    assert (1-2*p)*r+1==0
                    A=p*(k1+k2)-d+hcap
                    exponent=A*(1-r)-(p-1)*(k1+k2)
                    assert exponent==-(p-1)*r*(h1+h2-2*hcap)
                    assert (exponent<0)==(h1+h2>2*hcap)
                    assert 2*p*r-r==1
                    scales+=1
assert badcosets>0
print("PASS",arraychecks,"all nonempty S3 subset ordered products;",eqchecks,"compatible equality cosets;",badcosets,"non-normalizing cosets")
print("PASS",scales,"exact normal-tube and tangent-intersection exponent identities")
