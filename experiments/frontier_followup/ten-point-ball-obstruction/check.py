"""Finite sign cross-check; the impossibility also has a direct analytic proof."""
from itertools import permutations
from collections import Counter

U=(1,1,-1,-1,-1)
def sign(x):return (x>0)-(x<0)
def label(members):return tuple(1 if k in members else -1 for k in range(7))
def clashes(C,B):
    return any(all(not val or val==t*target for val,target in zip(C,B))
               for t in (-1,1))
def radon_circuits(order):
    r=tuple(order.index(k)-order.index(5) for k in range(5))
    yield (*U,0,-1)
    yield (*(-u*sign(z) for u,z in zip(U,r)),1,0)
    for j in range(5):
        yield (*(-u*sign(z-r[j]) for u,z in zip(U,r)),1,-sign(r[j]))
FOUR=[label({5,2,3,4}),*(label({0,1,j}) for j in (2,3,4))]
eligible=Counter()
reject=Counter()
for order in permutations(range(6)):
    circuits=tuple(radon_circuits(order))
    if any(C.count(1)<2 or C.count(-1)<2 for C in circuits):continue
    eligible[order.index(5)]+=1
    conflict=tuple(i for i,B in enumerate(FOUR) if any(clashes(C,B) for C in circuits))
    assert conflict
    reject[conflict[0]]+=1
assert [eligible[j] for j in range(6)]==[96,60,60,48,60,60]
assert sum(reject.values())==384
print("720 ratio orders; 384 pass strict-convexity circuit condition; 0 survive the four trace restrictions.")
print("Strict-convexity counts by zero rank:",*(eligible[j] for j in range(6)))
print("First obstructing trace in ordered four-label list:",*(reject[j] for j in range(4)))

# Lower bound: the historical local optimizer only generated this fixture;
# the frozen ball incidence table is replayed with no numerical solver.
from fractions import Fraction
from pathlib import Path
import json

data=json.loads(Path(__file__).with_name("lower19.json").read_text())
pts=[tuple(map(Fraction,p)) for p in data["points"]]
assert len(pts)==len(set(pts))==10
labels={tuple(sorted([5+i]+[k for k in range(5) if k not in (i,j)]))
        for i in range(5) for j in range(5) if i!=j}
assert len(labels)==20
observed=set()
for ball in data["balls"]:
    c=tuple(map(Fraction,ball["center"]))
    r2=Fraction(ball["radius2"])
    assert len(c)==3 and r2>0
    d2=[sum((x-y)**2 for x,y in zip(p,c)) for p in pts]
    assert all(q!=r2 for q in d2)
    edge=tuple(i for i,q in enumerate(d2) if q<r2)
    assert edge==tuple(ball["edge"]) and edge in labels and edge not in observed
    observed.add(edge)
assert len(observed)==19
print("19 lower-bound traces certified by 190 strict rational comparisons.")
