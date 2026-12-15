"""Exact integer/rational check. No numerical optimizer needed."""
from pathlib import Path
from fractions import Fraction
from itertools import product
root = Path(__file__).resolve().parent
raw = [list(map(int,l.split())) for l in (root/'cert.txt').read_text().splitlines()]
(S,), sites, rows = raw[0], raw[1:22], raw[22:]
assert S == 10**11 and len(set(map(tuple, sites))) == 21 and all(len(p) == 3 for p in sites)
allrows = set(product(range(7),repeat=2))
good = set()
def inside(i,j):
    return {i,7+j,14+(4*(i+j))%7}
checks=0
min_slack=float('inf')
for i,j,*c,r in rows:
    assert len(c)==3 and r>0 and (i,j) in allrows-good
    good.add((i,j))
    for k,p in enumerate(sites):
        d2=sum((x-y)**2 for x,y in zip(p,c))
        slack=(r-d2) if k in inside(i,j) else (d2-r)
        assert slack>0,(i,j,k,slack)
        min_slack=min(min_slack,slack);checks+=1
assert len(good)==46 and checks==966
blocked=set()
for l in (root/'negative.txt').read_text().splitlines():
    i,j,*entries=l.split(); i,j=int(i),int(j)
    assert len(entries)==12 and (i,j) in allrows-good-blocked
    blocked.add((i,j))
    position=[Fraction(0)]*3; const=Fraction(0)
    for a,b,w in zip(entries[::3],entries[1::3],entries[2::3]):
        a,b,w=int(a),int(b),Fraction(w)
        assert a in inside(i,j) and b not in inside(i,j) and 0<=b<21 and w>0
        for t,(x,y) in enumerate(zip(sites[a],sites[b])):
            position[t]+=w*(x-y);const+=w*(y*y-x*x)
    assert position==[0,0,0] and const<0
assert blocked | good == allrows
print(f'Positive rows {len(good)}/49; strict signed integer comparisons {checks}; minimum slack {min_slack}')
print(f'Exact four-comparison exclusions at these fixed sites: {sorted(blocked)}')
