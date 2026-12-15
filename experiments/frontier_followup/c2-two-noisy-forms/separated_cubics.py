"""Exact finite checks for separated-cubics.md (standard library only)."""
from fractions import Fraction as F
from itertools import combinations, product
from math import prod
from random import Random


def ev(a,t):
    return sum(x*t**i for i,x in enumerate(a))


def dot(a,b):
    return sum(x*y for x,y in zip(a,b))


def comparisons():
    rng=Random(73291)
    vals=[F(i,16) for i in range(-8,9)]
    def v(n):
        return tuple(rng.choice(vals) for _ in range(n))
    for _ in range(1024):
        c,d,t,rho=v(4)
        A=v(2)
        S=[v(5),v(5)]
        Y=v(2)
        R=[v(2),v(2)]
        L=t*t+rho
        P=[sum(ev(r,t)*s[3+i] for r,s in zip(R,S)) for i in range(2)]
        F0=ev(A,t)+(c+d*t)*L+dot(P,Y)
        W=[s[0]+s[1]*t+s[2]*L+dot(s[3:],Y) for s in S]
        B=c+d*t-sum(ev(r,t)*s[2] for r,s in zip(R,S))
        D=[*A,c,d]
        for r,s in zip(R,S):
            for i,j in product(range(2),range(3)):
                D[i+j]-=r[i]*s[j]
        assert ev(D,t)==F0-sum(ev(r,t)*w for r,w in zip(R,W))-B*rho
        assert B==D[2]+D[3]*t+sum(r[1]*s[1] for r,s in zip(R,S))
    print("comparison and derivative identities:",1024)


def powers():
    for m in range(2,20):
        g=F(1,m**6)
        eta=F(1,m**4)
        h=F(1,m**3)
        H=F(1,m*m)
        assert h*h==g and H*H==eta and eta**3==g*g
        assert eta**2*(H+eta/h)/h<=2*g
        assert eta**2*H<=h**3 and g*eta<=h**3
    print("endpoint balances:",18)


def interpolation():
    n=0
    h=F(1,16)
    H=8*h
    for ns in combinations(range(-8,9),4):
        ts=[i*h for i in ns]
        B3=B2=0
        for i,t in enumerate(ts):
            others=ts[:i]+ts[i+1:]
            denom=prod(t-z for z in others)
            B3+=abs(1/denom)
            B2+=abs(sum(others)/denom)
        assert B3<=4/h**3 and B2<=12*H/h**3
        n+=1
    assert 50-9>4*(9+1)
    print("four-node interpolation sets:",n)


def markers():
    count=0
    for q in range(2,9):
        for counts in product(range(q+1),repeat=3):
            if sum(counts)<q-1:
                continue
            # Worst probability of no other selected marker, first m
            # ranks per other column; each column shift is independent.
            prob=prod(F(q-c,q) for c in counts)
            assert prob<=F(2,3)
            count+=1
    for k in range(1,100):
        assert 12*k-1-7*k>0
    print("independent marker gap counts:",count)


if __name__=='__main__':
    comparisons()
    powers()
    interpolation()
    markers()
