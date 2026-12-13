from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from math import comb, prod

n=6; m=2; p=F(13,25)
w=(F(0),F(25,13),F(25,169),F(3925,2197))
triples=list(combinations(range(n),3))
T=len(triples)
S=[(bits,p**sum(bits)*(1-p)**(n-sum(bits))) for bits in product((0,1),repeat=n)]
mat=[([w[sum(bits[i] for i in e)] for e in triples],a) for bits,a in S]
assert mat[0][0]==[0]*T

def mean(raw):
    return sum(a*prod(row[triples.index(tuple(sorted(e)))] for e in raw) for row,a in mat)
leaf_chain=[(0,1,2),(1,2,3),(2,3,4),(1,3,5)]
assert mean(leaf_chain)==1
assert mean([(0,1,2),(0,1,3)])==1  # one loose-cycle collision is not needed for the telescope
pasch=[(0,1,2),(0,3,4),(1,3,5),(2,4,5)]
assert mean(pasch)==1+F(12,13)**6
assert mean([(0,1,2)]*2)==1+F(12,13)**3

def observe(x,mode):
    star0=tuple((s,i) for s,i in enumerate(x) if 0 in triples[i])
    if mode==0:
        v=(star0[0][1]%5+1) if star0 else 5
        starv=tuple((s,i) for s,i in enumerate(x) if v in triples[i])
        return ((0,v),tuple(sorted(set(star0)|set(starv))))
    if mode==1:
        # An arbitrary indexed draw on fallback, star at a seen neighbor otherwise.
        if not star0: return ((0,),((1,x[1]),))
        v=triples[star0[0][1]][1]
        starv=tuple((s,i) for s,i in enumerate(x) if v in triples[i])
        return ((0,v),tuple(sorted(set(star0)|set(starv))))
    i=x[1]
    v=triples[i][sum(triples[i])%3]
    starv=tuple((s,z) for s,z in enumerate(x) if v in triples[z])
    return ((v,),tuple(sorted(set(((1,i),))|set(starv))))

for mode in range(3):
    direct0=Counter(); direct1=Counter()
    for x in product(range(T),repeat=m):
        tr=observe(x,mode)
        direct0[tr]+=F(1,T**m)
        direct1[tr]+=sum(pr*prod(row[j] for j in x)/(sum(row)**m) for row,pr in mat[1:])/(1-(1-p)**n)
    assert sum(direct0.values())==sum(direct1.values())==1
    for (v,slots), q in direct0.items():
        unseen=set(range(n))-set(v)
        avoid=[i for i,e in enumerate(triples) if set(e)<=unseen]
        r=len(slots)
        assert q==F(len(avoid)**(m-r),T**m)
        exact=sum(pr*prod(row[i] for s,i in slots)*(sum(row[i] for i in avoid)**(m-r))/sum(row)**m for row,pr in mat[1:])/(1-(1-p)**n)
        assert direct1[v,slots]==exact
    print('adaptive transcript law control',mode,'transcripts',len(direct0))
print('exact iid positive-factor checks: peel, shared pair, Pasch, repeated triple')
