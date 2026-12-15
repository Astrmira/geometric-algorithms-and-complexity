"""Rational checks for power-margin.md."""
from fractions import Fraction as Q
from itertools import product

def dot(x,y):
    return sum(a*b for a,b in zip(x,y))
def mul(c,x):
    return tuple(c*t for t in x)
def sub(x,y):
    return tuple(a-b for a,b in zip(x,y))
def n2(x):
    return dot(x,x)
def power(c,r2,x):
    return r2-n2(sub(x,c))
T=[]
for j in range(-8,9):
    t=Q(j,9)
    T.append(((1-t*t)/(1+t*t),2*t/(1+t*t),Q(0)))
assert all(n2(x)==1 for x in T)
d=min(1-dot(x,y) for x in T for y in T if x!=y)
cases=0
for eta,s in product((Q(1),Q(1,64),Q(1,2**65)),(Q(1),Q(1,2**120))):
    L=eta/(s*d)+s
    r2=(L-s)**2+eta
    X=[mul(s,x) for x in T]
    avg=tuple(sum(v)/len(X) for v in zip(*X))
    assert sum(n2(sub(x,avg)) for x in X)/len(X)==s*s-n2(avg)
    for u in T:
        c=mul(L,u)
        for v in T:
            x=mul(s,v)
            p=power(c,r2,x)
            assert p==eta-2*L*s*(1-dot(u,v))
            assert (p==eta if u==v else p<=-eta)
            for w in (Q(1,3),Q(2**30)):
                assert power(mul(w,c),w*w*r2,mul(w,x))==w*w*p
            cases+=1
print("isolations and rescaled powers:",cases)
pairs=0
eta=Q(1,64)
D=Q(2)
for a,b in product(T,T):
    b=mul(Q(3,2) if a!=b else Q(1),b)
    diff=sub(b,a)
    g=mul((n2(b)-n2(a))/n2(diff),diff) if n2(diff) else (0,0,0)
    assert n2(g)<=4*D*D
    for x in (a,b):
        x=tuple(u+eta/(32*D) for u in x)
        assert n2(x)<=D*D
        fake=n2(a)+dot(g,sub(x,a))
        for c in ((0,0,0),mul(2**200,a)):
            r2=n2(sub(x,c))+eta
            assert power(c,r2,x)==eta
            assert abs((r2-n2(c)+2*dot(c,x)-fake)-eta)<=eta/4
            pairs+=1
print("two-box checks up to center norm 2^200:",pairs)
