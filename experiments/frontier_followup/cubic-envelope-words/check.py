from fractions import Fraction as F
from itertools import combinations

def words(seq=(), n=0):
    if seq:
        lengths = [len(runs(x for x in seq if x in p)) for p in combinations(range(n),2)]
        if any(i>4 for i in lengths): return
        if 4 in lengths: yield ''.join(map(str,seq))
    if len(seq)==5:return
    for i in range(n+1):
        if not seq or i!=seq[-1]: yield from words(seq+(i,),max(n,i+1))

# runs needs indexing; materialize arbitrary input.
def runs(seq):
    s=tuple(seq)
    return tuple(x for i,x in enumerate(s) if not i or x!=s[i-1])

ws=sorted(words())
assert ws==['0101','01012','01021','01201','01202','01212']
for w in ws:
    ab=[x for x in sorted(set(w)) if w.count(x)>1]
    assert len(ab)==2 and len(runs(x for x in w if x in ab))==4
    assert sum(x not in ab for x in w)<=1
polys=[lambda x:10*(x-F(5,2))**2-30,
       lambda x:(x-F(3,2))*(x-F(5,2))*(x-F(7,2)),
       lambda x:F(0)]
word=[]
for x in range(6):
    vs=[p(x) for p in polys]
    assert vs.count(max(vs))==1
    word.append('ABC'[vs.index(max(vs))])
assert ''.join(word)=='ACBCBA'
assert all(len(runs(x for x in word if x in p))<=4 for p in combinations('ABC',2))
print("Verified: all six short non-order-2 words; six strict rational samples of the no-go word.")
