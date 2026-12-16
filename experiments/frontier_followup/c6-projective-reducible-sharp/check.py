"""Exact center-conic and support predicates for the reducible equality examples."""
from fractions import Fraction as F
from itertools import product
for k in range(5,16):
    P = {(F(1), F(0))}
    P |= {(1+F(b,a), F(b)) for a,b in product(range(1,k+1),range(1,k))}
    lines = [(a,-a) for a in range(1,k+1)] + [(0,b) for b in range(1,k)]
    u = F(1,100*k*k)
    assert len(P)==k*k-k+1
    for m in range(k-1):
        assert min((w+1)*(k-1-w) for w in range(m+1))>=k-1
    positive = 0
    for a,b in lines:
        assert a*(a+b)==0
        contacts = []
        for x,y in P:
            D = (y*y+u*u*x-u*u*x -2*a*x*y + a*a*(x*x-2*x) -2*b*y + b*b)
            E = 2*u*(y-a*x-b)
            r = y-a*x-b
            assert D==r*r and E==2*u*r
            if r:
                assert abs(r)>=F(1,k) and D>0 and D*D>E*E*x
                positive += 1
            else:
                assert D==E==0
                contacts.append((x,y))
        assert len(contacts)==k
    print("k, labels, line sets, cover, proper support checks:",
          k,len(P),len(lines),k,positive)
