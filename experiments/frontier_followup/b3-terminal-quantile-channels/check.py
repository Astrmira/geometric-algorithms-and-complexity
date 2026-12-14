from fractions import Fraction as Q
from itertools import product
w=list(map(lambda t:Q(t,42),(10,10,4,11,7)))
x=list(map(lambda t:Q(t,1000),(-715,-85,125,335,545)))
p=Q(13,25)
assert sum(w)==1 and sum(a*b for a,b in zip(w,x))==0
for row in ([a*(1+b) for a,b in zip(w,x)],[a*(1-p*b/(1-p)) for a,b in zip(w,x)]):
    assert sum(row)==1 and min(row)>0
def value(fragments):
    m=[Q(0)]*3;s=[Q(0)]*3
    for atom,j,split in fragments:
        m[j]+=w[atom]*split;s[j]+=w[atom]*x[atom]*split
    g=sum(abs(s[i]*m[j]-s[j]*m[i]) for i,j in product(range(3),repeat=2))
    return Q(1,3)+sum(max(0,t) for t in s)*g*g/2
best=max(value([(i,j,1) for i,j in enumerate(a)]) for a in product(range(3),repeat=5))
split=value([(0,0,1),(1,1,1),(2,1,Q(1,20)),(2,2,Q(19,20)),(3,2,1),(4,2,1)])
assert split>best
print('243 deterministic reports; strict random split advantage',split-best)
