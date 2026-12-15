"""Exact arithmetic checks for uniform-three.md, standard library."""
from fractions import Fraction as Q
from itertools import combinations
from math import prod


def interpolation():
    n=0
    for a,b in combinations([Q(i,3) for i in range(-12,17) if i not in (0,3,6)],2):
        theta=(Q(0),Q(1),Q(2),a,b)
        c=[1/prod(u-v for v in theta if u!=v) for u in theta]
        assert all(c)
        for degree in range(5):
            assert sum(x*u**degree for x,u in zip(c,theta))==int(degree==4)
        n+=1
    print("Vandermonde orbits through order four:",n)


def chart():
    # Norm lower bound for any sphere-vanishing chart row:
    # a+c=signed constant times two, a-c=last normal times two.
    n=0
    for j in range(1,16):
        p=(Q(j,31),Q(1,j+2),Q(-j,40))
        l=sum(x*x for x in p)
        for q in range(-5,6):
            c=Q(q,3)
            B=(Q(2*j),Q(q+1),Q(-3))
            a=-sum(x*y for x,y in zip(B,p))-c*l
            spatial=sum(x*x for x in B)+(a-c)**2
            assert (a+c)**2<=spatial
            assert 2*(a*a+c*c+sum(x*x for x in B))<=3*spatial
            n+=1
    print("chart rows with normal at least 1/sqrt(6) of the coefficient norm:",n)


def local_tiles():
    # At powers 0,1,2,3,4 the frozen osculating score is
    # (t/t0-1)^4 / 24. The thin row alone varies to first order.
    c=[Q(x,24) for x in (1,-4,6,-4,1)]
    for j in range(2,33):
        e=Q(1,2**j)
        t=1+e
        assert sum(x*t**i for i,x in enumerate(c))==e**4/24
        assert t**4-1>e
    print("fourth-order osculation vs. first-order freezing: 31 scales")


def scales():
    n=0
    for i in range(2,11):
        s=Q(1,2**i)
        for j in range(i+1,18):
            u=Q(1,2**j)
            for k in range(j,23):
                m=Q(1,2**k)
                gamma=min(s*s,m)*Q(1,2**(i+j))
                h2=gamma**3*(1/(s*s*u*u)+1/(m*u*u)+s/(u*m*m))
                assert m*m*h2/gamma**2<=gamma*(1/s**2+2/u)
                assert m*m*h2/gamma**2<=Q(3,2**(i+j))
                n+=1
    print("endpoint scale triples:",n)


if __name__=="__main__":
    interpolation()
    chart()
    local_tiles()
    scales()
