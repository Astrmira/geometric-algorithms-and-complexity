# Exhaustive Bernoulli occupancy/variance and disjoint cyclic smoothing controls.
from fractions import Fraction as F
from itertools import product,combinations
from collections import Counter
from random import Random
rng=Random(20261231)
configs=0;smooth_checks=0
for B in range(1,10):
    for bank in range(5):
        p=tuple(F(rng.randint(0,9),10) for _ in range(B))
        A=sum(p)
        EW=EW2=EMW=F(0)
        def sums(X):
            return {(i+j)%B for i,j in combinations(X,2)}
        for bits in product((0,1),repeat=B):
            active={i for i in range(B) if bits[i]}
            W=len(sums(active));M=len(active)
            D=[W-len(sums(active-{i})) for i in active]
            assert all(0<=d<=M for d in D) and sum(D)<=2*W
            assert W>=M-1
            prob=F(1)
            for bit,pi in zip(bits,p):prob*=pi if bit else 1-pi
            EW+=prob*W;EW2+=prob*W*W;EMW+=prob*M*W
            configs+=1
        formula=F(0)
        for s in range(B):
            edges=[(i,j) for i,j in combinations(range(B),2) if (i+j)%B==s]
            assert len({i for edge in edges for i in edge})==2*len(edges)
            prod0=F(1)
            for i,j in edges:prod0*=1-p[i]*p[j]
            formula+=1-prod0
        assert formula==EW
        assert EMW<=A*EW+A*A
        assert EW2-EW*EW<=2*EMW
        assert EW2-EW*EW<=2*(A*EW+A*A)
    # test the distinct-bin smoothing replacement, including B=1,2 wrap.
    for bank in range(10):
        w=[F(rng.randint(1,20)) for _ in range(B)]
        total=sum(w);m=[x/total for x in w]
        n=F(rng.randint(1,20))
        a=[min(F(1),(n*x)**3) for x in m]
        blocks=[{(i+t)%B for t in [-1,0,1]} for i in range(B)]
        beta=[min(F(1),(n*sum(m[j] for j in J))**3) for J in blocks]
        C0=[F(0)]*B;Cs=[F(0)]*B
        for i,j in product(range(B),repeat=2):
            if i!=j:C0[(i+j)%B]+=a[i]*a[j]
            if not blocks[i]&blocks[j]:Cs[(i+j)%B]+=beta[i]*beta[j]
        for s in range(B):
            assert Cs[s]<=81*sum(C0[(s+r+t)%B] for r,t in product([-1,0,1],repeat=2))
            smooth_checks+=1
        assert sum(min(F(1),x) for x in Cs)<=729*sum(min(F(1),x) for x in C0)
print("Exact independent Bernoulli configurations:",configs)
print("Exact disjoint cyclic-neighborhood smoothing bounds:",smooth_checks)

# Exact digit-cross occupancy with incompatible dimensions.
for r in range(1,11):
    N=4**r
    got=[]
    for k in range(0,3*r+1):
        Fcross=8**k*min(F(1),F(N,2**k)**3)*min(F(1),F(N,4**k)**3)
        assert Fcross<=8**r
        got.append(Fcross)
    assert max(got)==8**r
print("Exact incompatible-cylinder saturation peaks:",10)
D1=(0,1);D2=(0,3,6,9)
assert len({a+b for a in D1 for b in D2})==8
print("Cross digit representation multiplicity: unique A/B ordered pair (up to swap)")
