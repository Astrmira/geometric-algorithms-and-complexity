from fractions import Fraction as Q
from itertools import product, permutations
from random import Random
def W(x):
    return int(bin(x)[2:],8)
def det(rows):
    return sum(prod([rows[j][p[j]] for j in range(5)])*(-1)**sum(p[j]>p[l] for j in range(5) for l in range(j+1,5)) for p in permutations(range(5)))
from math import prod
def label(d,i,u,w):
    H=8**i
    A,L,V=W(u)-Q(H,8),Q(H**4,64**d),W(w)
    return 1,A,L,L*V,A*A+L*V*V-Q(H*H,4)

rng=Random(234)
for d in (8,12,27,81):
    k=(d+3)//4+1
    P=[label(d,i,u,w) for i,u,w in [(0,0,0),(0,2,0),(0,4,0),(1,0,0),(2,0,2**(d-1))]]
    N=[]
    for x,y in [(0,0),(1,0),(2,0),(0,2**k),(0,2**(k+1))]:
        levels=[i for i in range(d+1) if (x>>i)%2==(y>>(d-i))%2==0]
        j=levels[-k]
        assert j==d-k+1
        X,Y=W(x),W(y)
        N.append((-X**2-Q(64**j,8),2*X,-Y**2,2*Y,-1))
    assert det(P)*det(N)!=0
    hits=0
    for _ in range(150):
        x,y=rng.randrange(1<<d),rng.randrange(1<<d)
        X,Y=W(x),W(y)
        for i in range(d+1):
            if (x>>i)%2 or (y>>(d-i))%2:continue
            H=8**i
            _,A,L,LV,T=label(d,i,(x>>i)<<i,(y>>(d-i))<<(d-i))
            S=Y-LV/L
            f=(X-A)/H
            b=-Q(1,4)+f*f+L*S*S/H**2
            assert Q(1,8)<=abs(b)<=Q(1,4)
            assert T==X**2-2*X*H*f+H*H*b+L*(Y*Y-2*Y*S)
            hits+=1
    print(d,'rank 5; exact hit identities',hits)

d=12
for y in range(1<<d):
    for i in range(d+1):
        rem=y%(1<<(d-i))
        if not rem:continue
        a=rem.bit_length()-1
        S=W(rem)
        assert 8**a<=S and 7*S<=8**(a+1)
        g=d-i-a
        assert y%(1<<(d-i-g+1))==rem and y%(1<<(d-i-g))!=rem
print('suffix run endpoints verified',2**d,'words')
