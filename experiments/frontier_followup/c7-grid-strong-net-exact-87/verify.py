"""Exact upper bound for all bounded open balls on the reference grid."""
from fractions import Fraction
from itertools import combinations
from pathlib import Path
import sys
p=Path(__file__).resolve().parent
r=Path(sys.argv[1]) if len(sys.argv)==2 else p.parent
X=[tuple(map(int,l.split())) for l in (r/'c7-int32-621/grid.txt').read_text().splitlines()][:135]
assert len(X)==len(set(X))==135 and all(len(x)==3 for x in X)
G=list(map(int,(r/'c7-grid-strong-net-75/groups.txt').read_text().split()))
assert len(G)==135 and set(G)==set(range(5))
A=(103224900,67161949,52438916,51708098,37904453)
counts=[0]*5
U=set()
for i,g in enumerate(G):
    if A[g]>>counts[g]&1: U.add(i)
    counts[g]+=1
assert counts==[27]*5 and len(U)==48
S=set(range(135))-U
sup=set()
Q=[sum(t*t for t in x) for x in X]
for l in (p/'FARKAS.txt').read_text().splitlines():
    terms=[tuple(map(int,t.split(','))) for t in l.split()]
    assert 1<=len(terms)<=4
    a=set()
    v=[Fraction(0)]*3
    b=Fraction(0)
    w=Fraction(0)
    for i,j,n,d in terms:
        assert i in U and j in S and n>0 and d>0
        a.add(i)
        z=Fraction(n,d)
        w+=z
        for k in range(3):v[k]+=z*(X[j][k]-X[i][k])
        b+=z*(Q[j]-Q[i])
    f=tuple(sorted(a))
    assert 1<=len(f)<=3 and f not in sup
    assert w==1 and not any(v) and b<=0
    sup.add(f)
m=0
for T in combinations(sorted(U),3):
    assert any(layer in sup for i in (1,2,3) for layer in combinations(T,i))
    m+=1
assert len(sup)==1006 and m==17296
print('87 selected sites; 48 unselected sites')
print('1006 exact certificates cover all 17296 unordered triples')
print('87-point strong net for all bounded open balls at threshold three')
