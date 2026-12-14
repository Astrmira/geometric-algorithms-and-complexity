from fractions import Fraction as F
from itertools import combinations,product
from math import comb
def norm(v): return sum(x*x for x in v)
def dist(u,v): return norm([x-y for x,y in zip(u,v)])
n=0
for d in range(1,9):
    for r in range(1,d+1):
        b=[tuple(F((i==j+1)*3+j+1,5) for j in range(d)) for i in range(r+1)]
        for s in range(-8,9):
            a=[F(s+i,11) for i in range(r)]
            a.append(1-sum(a))
            p=[sum(c*v[j] for c,v in zip(a,b)) for j in range(d)]
            q=[F(s-j,7) for j in range(d)]
            assert dist(p,q)==norm(p)+sum(c*(dist(q,v)-norm(v)) for c,v in zip(a,b))
            n+=1
print('affine interpolation with signed weights',n)
# Rationally parameterize t²+2δt/d+δ²=1 via t=1−kδ.
m=h=0
for d,eps in product(range(1,13),(F(1,100000),F(1,20),F(3,4))):
    k=F(1,d)+eps/64
    delta=2*(k-F(1,d))/(1+k*k-2*k/d) if d>1 else eps/16
    assert 0<delta<=eps/16
    tp=1-k*delta if d>1 else 1-delta
    tm=-2*delta/d-tp
    assert -2<tm<0<tp<2
    for t in (tp,tm):
        assert t*t+2*delta*t/d+delta**2==1
        other=abs(t-delta)
        assert (other<1)==(t>0) and other!=1
        assert (1-eps)*other<1<(1+eps)*other
    for j in range(d+1):
        winners=[]
        for t in (tp,tm):
            ds=[(t-delta)**2 if i==j else F(1) for i in range(d+1)]
            winners.append(ds.index(min(ds)))
        assert winners[0]==j!=winners[1]
        m+=1
    for size in range(d+1):
        for seen in combinations(range(d+1),size):
            assert set(range(d+1))-set(seen)
            h+=1
print('opposing simplex pairs',m,'proper subsets of exact reads',h)
