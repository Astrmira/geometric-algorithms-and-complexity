"""Exact arithmetic controls of the alternate-cell and horizon charges."""
from fractions import Fraction as F
from itertools import product
from collections import Counter
for k in (F(1,2),F(1,4),F(1,11),F(1,97)):
    q=next(i for i in range(1,40) if 512<=k*k*4**i)
    assert (2*F(3,2)+F(7,4))*F(1,2**q)<=k/4
    assert (1-F(1,16)-F(1,4))*k>4/(64/k)
assert F(1,2)-3*F(1,32)>F(1,4)>F(7,4)/32
for b in range(1,4097):
    m=b//6
    assert 8**(2*m)<=2**b and 8**(4*m)*2**b<=2**(3*b)
# Adaptive signed orthogonal frames with exact terminal collisions.
def axes(w):
    i=(sum(w)+len(w))%3
    return (i,(i+1)%3), (1 if sum(w)%2==0 else -1)
def pt(w):
    x=[0]*3
    for i,a in enumerate(w):
        d,s=axes(w[:i])
        for j in range(2):x[d[j]]+=s*((a>>j)&1)*2**(len(w)-1-i)
    return tuple(x)
words=list(product(range(4),repeat=7))
pos=Counter(pt(w) for w in words)
assert max(pos.values())>1
for i in range(7):
    def flip(w):
        d,s=axes(w[:i])
        return w[:i]+(w[i]^(1<<d.index(0)),)+w[i+1:] if 0 in d else w
    assert {flip(w) for w in words}==set(words)
    assert all(flip(flip(w))==w for w in words)
print("PASS: 4096 bin charges; 4 kappa choices; signed rotating collision example: paths, cells, max load, flips",len(words),len(pos),max(pos.values()),7*len(words))
