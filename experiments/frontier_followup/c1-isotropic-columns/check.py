"""Finite arithmetic sanity checks, standard library only."""
from fractions import Fraction as F
from math import comb
def check_polys(t):
    rows=[]
    for rank in range(1<<t):
        bits=tuple(rank>>i&1 for i in reversed(range(t)))
        shifted=tuple(sum(bits[j]*comb(j,i) for j in range(i,t))%2 for i in range(t))
        rows.append((bits,bits[::-1],shifted))
    n=0
    for l in range(t+1):
        for b in range(l+1):
            c=l-b
            for start in range(0,1<<t,1<<l):
                seq=rows[start:start+(1<<l)]
                assert len({(p[:b],q[:c]) for _,p,q in seq})==1<<l
                n+=1
    return n
print("aligned block/prefix systems",sum(check_polys(t) for t in range(12)))
for exponent in range(100):
    h=F(1,2**exponent)
    # integral 3/4 * int_(1-h)^1 (1-z^2) dz
    x=1-h
    assert F(3,4)*(F(2,3)-x+x**3/3)==h*h*(3-h)/4
    assert h*h/2<=h*h*(3-h)/4<=F(3,4)*h*h
    assert h/8+h/32+h/8<h
    assert h/4+2*F(22,7)**2*h/256<h
    assert h/4+h/8<h/2 and h+h/8<2*h
print("cap identities and budgets",100)
for d in range(2,100):
    N=(d+3)*2**(d-2)
    e=F(2,N**3)
    for K in [1,1000]:
        hd=F(1,K*8**d)
        eps=hd*hd/(1024*N**4)
        assert 2*eps*(N**3+1+eps*N**3/2)<hd**2/8
        assert F(1,N**3)+eps/2<=e
print("power-error controls",196)
