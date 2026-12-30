from itertools import product,combinations
from fractions import Fraction as Q

def comp(k,d):
    if d==1:return [(k,)]
    return [(i,)+a for i in range(k+1) for a in comp(k-i,d-1)]
def boxgrid(a,q):
    return set(product(*(range(2**i,q+1,2**i) for i in a)))
def bank(d,k,B):
    q=2**k;A=comp(k,d);grids={a:boxgrid(a,q) for a in A}
    assert all(len(G)==q**(d-1) for G in grids.values())
    targets=[a for a in A if max(a)<=k-B]
    cov=0;miss=0
    for a in targets:
        box=set(product(*(range(1,2**(i+B)+1) for i in a)))
        assert len(box)==2**(d*B)*q
        for b,G in grids.items():
            yes=all(i<=j+B for i,j in zip(b,a))
            assert bool(box & G)==yes
            cov+=yes;miss+=not yes
    second=0;pair=0
    for a,b in combinations(A,2):
        z=len(grids[a]&grids[b])
        assert z==q**(d-1)//2**(sum(abs(x-y) for x,y in zip(a,b))//2)
        second+=2*z;pair+=1
    second+=sum(len(G) for G in grids.values())
    U=set().union(*grids.values());N1=len(A)*q**(d-1)
    assert len(U)*second>=N1*N1
    maxcov=max(sum(all(i<=j+B for i,j in zip(b,a)) for a in targets) for b in A)
    assert maxcov<=(d*B+1)**d
    print("d,k,B",d,k,B,"splits",len(A),"target boxes",len(targets),"hit/miss",cov,miss,"pair intersections",pair,"union",len(U),"max cover per split",maxcov,"template lower count",Q(len(targets),maxcov))
for d,k,B in ((2,6,1),(2,7,2),(3,4,1),(4,3,1)):bank(d,k,B)
print("PASS: actual integer boxes, exact common-determinant grid unions/intersections and coverage.")
