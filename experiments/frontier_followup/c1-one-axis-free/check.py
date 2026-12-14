"""Exact controls on the new asymmetric window; no third-party dependencies."""
from fractions import Fraction as F
from itertools import combinations
def lb(x):
    assert x>0
    h=x.numerator.bit_length()-x.denominator.bit_length()
    return h-int(x<F(2)**h)
def spread(X):
    X=sorted(set(X))
    if len(X)<2: return F(1)
    return (X[-1]-X[0])/min(y-x for x,y in zip(X,X[1:]))
def powers(H,R):
    return sum(a*H**i for i,a in enumerate(R,1))
A=B=C=D=0
for n in (8,32,100):
    Y=[F(i*i,2*n*n) for i in range(n)]
    delta=spread(Y)
    for a in (-F(1,2**2048),F(1,4),Y[n//2]+F(1,2**256),F(2**1024)):
        for sign in [-1,1]:
            seq=sorted(sign*(t-a) for t in Y if sign*(t-a)>=0)[1:]
            assert spread([1/s for s in seq])<=delta*(1+2*delta)**2
            A+=1
    for axis in ((1,),(0,1),(0,0,0,1),(1,3,0,7)):
        for h0 in [F(1,2**240),F(2),F(0)]:
            V=[h0+powers(y,axis) for y in Y]
            V=[v for v in V if v>0][1:]
            assert V[-1]/V[0]<=1+delta**len(axis)
            B+=1
            for exp in [-5000,-30,0,30,5000]:
                # Nonnegative polynomial increments, all degrees >=1.
                hs=[F(2)**(exp+j) for j in range(-100,100)]
                for poly in ((1,),(1,2,3),(0,0,1)):
                    hits=[x for x in hs if V[0]<=powers(x/F(2)**exp,poly)<=V[-1]]
                    if hits:
                        assert max(hits)/min(hits)<=V[-1]/V[0]
                        assert lb(max(hits))-lb(min(hits))<=1+lb(1+delta**len(axis))
                        C+=1
for e in (-5000,-5,0,5,5000):
    for j in range(128,256):
        R=F(2)**e*F(j,128);U=F(2)**lb(R)
        for delta in [F(1,100),F(1,8),F(1,4)]:
            width=delta*U/4
            lo,hi=R/2,(1-delta)*R
            assert (lo//width)*width>=U/4
            assert (hi//width+1)*width<=R
            assert F(2)**(lb(R/2)+1)<=R
            D+=1
print('reciprocal spacing controls',A)
print('positive value controls',B)
print('nonempty increment windows',C)
print('cutoff grids',D)
