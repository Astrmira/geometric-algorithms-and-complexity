from fractions import Fraction as Q
from itertools import product,combinations
import random

def bank(M,r):
    n=r*M;N=n*n;R0=8*N//r
    a=2*n;b=Q(1,4*M);u=(1,M);norm=1+M*M
    rr=random.Random(M*r+181)
    P=[p for p in product(range(1,n+1),repeat=2) if rr.randrange(2)]
    Vrows={}
    for x,y in product(range(1,n+1),repeat=2):Vrows.setdefault(M*x-y,[]).append((x,y))
    assert len(Vrows)<=n*(M+1)<=2*N//r and max(map(len,Vrows.values()))<=r
    Prows={}
    for x,y in P:Prows[M*x-y]=Prows.get(M*x-y,0)+1
    heavy=[k for k in Vrows if Prows.get(k,0)*R0>=2*len(P)]
    assert sum(Prows.get(k,0) for k in Vrows if k not in heavy)<=Q(len(P),2)
    assert len(heavy)>=Q(len(P),2*r)
    for k in heavy:
        A,Z=Vrows[k][0],Vrows[k][-1]
        c=tuple(Q(x+y,2) for x,y in zip(A,Z))
        for z in Vrows[k]:
            dx,dy=z[0]-c[0],z[1]-c[1]
            f=Q((dx+M*dy)**2,a*a*norm)+Q((dy-M*dx)**2,b*b*norm)
            assert f<1
    for i,j in combinations(heavy,2):
        assert Q((i-j)**2,norm)>4*b*b
    print("M,r",M,r,"ambient rows",len(Vrows),"sample",len(P),"heavy disjoint ellipses",len(heavy),"pairwise strip-gap controls",len(heavy)*(len(heavy)-1)//2)
for M,r in ((5,4),(7,4),(11,6)):bank(M,r)
print("PASS: exact disjoint heavy actual ellipses in the full congruent class.")
