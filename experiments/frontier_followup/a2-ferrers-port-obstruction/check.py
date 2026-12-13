from fractions import Fraction as F
from itertools import combinations
s=(F(0),F(0))
p=[(F('-0.23'),F(1)),(F('-0.22'),F(1)),(F('3.13'),F(-1)),(F('3.40'),F(-1))]
x=list(map(F,['2','2.05','2.10','2.20','3.13','3.40']))
def paid(u,t):
    return sum((x-y)**2 for x,y in zip(u,t))<sum((x-y)**2 for x,y in zip(s,t))
T=[(y,F(1)) for y in x[:4]]
M=[''.join(str(int(paid(u,t))) for t in T) for u in p]
assert M==['1100','1110','0111','0001']
assert all(paid(u,(F(0),F(1))) for u in p[:2])
assert all(paid(u,(F(2),F(0))) and all(paid(u,(z,F(-1))) for z in x)
           and all(paid(u,(z,F(1))) for z in x[4:]) for u in p[2:])
licit={frozenset(U) for U in combinations(range(4),2)
       if all(any(paid(p[u],t) for u in U) for t in T)}
assert licit=={frozenset(r) for r in [(0,2),(1,2),(1,3)]}
A={0,2};B={1,3};s1=2
assert all(frozenset(A^{s1,v}) not in licit for v in (A^B)-{s1})
print('masks',M,'valid pairs',sorted(tuple(sorted(r)) for r in licit),'all 3 exchange candidates rejected')
