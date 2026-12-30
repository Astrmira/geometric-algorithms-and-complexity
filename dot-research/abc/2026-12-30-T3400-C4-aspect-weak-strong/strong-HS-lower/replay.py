from fractions import Fraction as Q
from itertools import product, combinations
from math import gcd
import random

def dot(u,v):return sum(x*y for x,y in zip(u,v))
def det(u,v):return u[0]*v[1]-u[1]*v[0]
def sub(u,v):return tuple(x-y for x,y in zip(u,v))
def bank(M,r):
    n=r*M; N=n*n; H=M//2; a=2*n; b=Q(1,4*M)
    assert a/b==8*N//r
    P=list(product(range(1,n+1),repeat=2)); idx={p:i for i,p in enumerate(P)}
    rng=random.Random(703*M+r)
    sample={j for j in range(N) if rng.randrange(2)}
    deg=[0]*N; tables=0; rep=0; sampled=0; near=0
    # Uniform rational GP perturbation can be chosen; here explicitly choose tiny
    # rational displacements and check the strict trace independently.
    delta=Q(1,32*M)
    X=[(Q(x)+delta*Q(rng.randrange(-100,101),100),Q(y)+delta*Q(rng.randrange(-100,101),100)) for x,y in P]
    for h in range(1,H+1):
        assert gcd(h,M)==1
        v=(h,M); vv=dot(v,v)
        for x,y in product(range(1,n//2+1),range(1,M+1)):
            L={(x+t*h,y+t*M) for t in range(r)}
            assert len(L)==r and L.issubset(idx)
            C=(Q(2*x+(r-1)*h,2),Q(2*y+(r-1)*M,2))
            def E(z):
                u=sub(z,C)
                return Q(dot(u,v)**2,a*a*vv)+Q(det(v,u)**2,b*b*vv)
            assert E((x,y))<1 # ambient first layer weak piercer
            for j,z in enumerate(P):
                ok=z in L
                if ok:deg[j]+=1
                else: assert (det(v,sub(z,C)))**2>=Q(vv,4*M*M)
                v1=E(z);v2=E(X[j])
                assert v1<1 if ok else v1>1
                assert v2<1 if ok else v2>1
                tables+=1
            s=sum(idx[z] in sample for z in L)
            if s*4*N>=r*len(sample):sampled+=1
            rep+=1
    assert rep==H*(n//2)*M and sum(deg)==rep*r and max(deg)<=H
    assert Q(sum(deg),N)==Q(H,2)
    print(f"M={M} r={r} n={n} N={N} ellipses={rep} aspect={a/b} strict stock+perturbed incidences={2*tables} average degree={Q(sum(deg),N)} max degree={max(deg)} random sample={len(sample)} heavy sample lines={sampled} ambient weak first-layer cap={n*M//2}")
for M,r in ((3,2),(5,2),(7,4)):bank(M,r)
print("PASS: genuine congruent ellipses, exact full grid trace, perturbation and first-layer weak controls (not asymptotic probabilistic theorem).")
