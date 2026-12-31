from fractions import Fraction as F
from math import isqrt
scale=0;graphs=0;edges=0;tails=0
for T in (60,120,240,480):
    n=T**5; M=T**6
    for A in (1,2,3,4,5,6,8,10,12):
        H=F(M,A); h=F(1,H); p=(n*h)**3
        assert p==F(A**3,T**3)
        assert H*p==T**3*A*A
        assert H*p*p==A**5
        assert (H*p)**2==M*A**4
        assert (H*p)**2/A**5==M/A
        scale+=1
# Exact generic weak-direction graph F(p,q)=p²−q at h=1/H.
for H in (64,128,256,512,1024,2048,4096):
    deg=[0]*(H+1);ec=0
    for i in range(-H,H+1):
        k=i*i//H
        row=[j for j in range(max(0,k-1),min(H,k+2)+1) if abs(i*i-j*H)<=H]
        assert len(row)<=3
        for j in row:deg[j]+=1
        ec+=len(row)
    assert max(deg)<=8*(isqrt(H)+1) and ec<=8*H
    for D in range(1,max(deg)+1):
        assert sum(d>=D for d in deg)*D*D<=64*H
        tails+=1
    edges+=ec;graphs+=1
print("MATCH",scale,graphs,edges,tails)
