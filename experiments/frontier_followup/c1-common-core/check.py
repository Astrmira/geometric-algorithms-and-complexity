"""Exact test of three isolated tiny mixed-digit tables; integer signs only."""
from itertools import product
from fractions import Fraction as F

def G(h):
    i,j=h
    return 1+i+1+32*3**j
def T(v,b,c):
    i,j=v
    return F(1,2**b)+F(i,c)+F(1,c**(96*3**j))
def unit(y):
    p,q=y.numerator,y.denominator
    return (q*q-p*p,2*p*q,q*q+p*p)
def P(x,y):
    a,b,d=unit(y)
    return (d*x.numerator,x.denominator*a,x.denominator*b,x.denominator*d)
def center(u,y):
    a,b,d=unit(y)
    p,q=u.numerator,u.denominator
    X=(2*d*p*q,2*p*p*a,2*p*p*b,d*(q*q+p*p))
    assert sum(z*z for z in X[:3])*16<X[3]**2
    return X
def hit(x,c):
    gap=sum((p*c[3]-q*x[3])**2 for p,q in zip(x[:3],c[:3]))-(x[3]*c[3])**2
    assert gap
    return gap<0

U=list(product(range(2),repeat=2))
points=[];queries=[];lam=F(1,16)
for j in (1,2,3):
    c=2**(8*j+18)
    for h in U:
        v=(h[0]^h[1]^(j%2),h[1])
        for f in (F(1),F(4,3),F(5,3)):
            points.append((j,h,v,P(f*lam/c**(4*G(h)),T(v,j,c))))
        for t in range(2):
            queries.append((j,h,(v[0],t),center(lam/(16*c**(4*G(h))),T((v[0],t),j,c))))
    lam=lam/c**(4*max(map(G,U)))/2**(10*j+30)
assert len(set(tuple(F(x,p[3]) for x in p[:3])for j,h,v,p in points))==len(points)
ok=off=good=0
for j,a,t,c in queries:
    for i,h,v,p in points:
        want=j==i and v[0]==t[0] and a[1]<h[1]<=t[1]
        assert hit(p,c)==want
        ok+=1;off+=int(j!=i);good+=int(want)
    assert not hit(P(F(0),F(-1,100)),c)
print('points',len(points),'unit balls',len(queries),'strict comparisons',ok,'off-copy misses',off,'hits',good)
print('common core radius 3/4; all filler checks passed')
