from itertools import combinations
from fractions import Fraction as F
from math import comb
def bits(seq):return sum(1<<i for i in seq)
def vis(E):
 x=0
 for e in E:x|=e
 return x
def bd(E):
 x=0
 for e in E:x^=e
 return x
cases=[
[(0,1,2),(2,3,4),(4,5,6),(6,7,8)],
[(0,1,2),(0,1,3),(3,4,5),(5,6,7)],
[(0,1,2),(1,3,4),(2,5,6),(2,7,8)],
[(0,1,2),(0,1,2),(2,3,4),(3,5,6)],
]
tot=0; same=bad=0
for es in cases:
 es=list(map(bits,es));n=max(e.bit_length() for e in es)
 edges=[set(C) for d in range(len(es)+1) for C in combinations(range(len(es)),d)]
 bs={bd(es[i] for i in C) for C in edges}
 for D in (2,3):
  candidates={bits(C) for d in range(D+1) for C in combinations(range(n),d)}
  canon={S:min(S^t for t in bs if (S^t).bit_count()==min((S^j).bit_count() for j in bs)) for S in candidates}
  for A in set(canon.values()):
   E=set();J=A
   for F0 in edges:
    X=A^bd(es[i] for i in F0)
    if X.bit_count()!=A.bit_count():continue
    old=A^bd(es[i] for i in E&F0)
    assert old.bit_count()>=A.bit_count()
    fresh=F0-E;outside=vis(es[i] for i in fresh)&~J
    assert 2*outside.bit_count()<=3*len(fresh)
    J|=outside;E|=fresh
    same+=1
   JA=J
   for e in es:
    if e&JA:J|=e
   for F0 in edges:
    X=A^bd(es[i] for i in F0)
    if X.bit_count()>A.bit_count()+1:continue
    old=A^bd(es[i] for i in E&F0)
    fresh=F0-E;outside=vis(es[i] for i in fresh)&~J
    assert 2*outside.bit_count()<=3*len(fresh)+1
    if len(fresh)==1 and outside.bit_count()==2:
     assert old.bit_count()==A.bit_count()
     assert old&~JA==0 and not outside
    assert 4*outside.bit_count()<=7*len(fresh)
    J|=outside;E|=fresh
    bad+=1
   for i in range(n):
    U=A^(1<<i)
    b=min((U^t).bit_count() for t in bs)
    if b<=A.bit_count(): assert (1<<i)&J
    if U in canon and canon[U].bit_count()<=D-1:
     B=canon[U]
     assert ((1<<i)^A^B) in bs
   tot+=1
assert F(1,1000)<F(1,25)**2 # b+2sqrt b < .1
assert F(1,1000)+2*F(1,25)<F(1,10)
assert 4*2*F(395,1000)**2>1 # log 2 < 1
print('exact quotient representative closures',tot,'same-cardinality',same,'nonincreasing witness',bad)
print('exact localizer/concentration constant guards passed')
