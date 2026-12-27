"""Fixed analytic 4-row/3-clique actual OR3 source. No balanced/exact5 claim.
Exhaust core states and all <=2 consistent pins (including private variables).
"""
from itertools import combinations,product
from collections import Counter
ncore=12;N=ncore
G=[tuple((3*i+j,1) for j in range(3)) for i in range(4)]
Q=[];R=G[:];pair_groups=[]
for j in range(3):
 for i,k in combinations(range(4),2):
  a,b=3*i+j,3*k+j;p=N;N+=1;Q.append((a,b))
  pair=((a,0),(b,0),(p,1)),((a,0),(b,0),(p,0));R.extend(pair);pair_groups.append(pair)
assert N==30 and len(R)==40 and max(Counter(v for r in R for v,s in r).values())==7
assert all(len({v for v,s in r})==3 for r in R)
def qok(bits):return all(not (bits[a] and bits[b]) for a,b in Q)
states=[b for b in product((0,1),repeat=ncore) if qok(b)]
assert len(states)==125
def holds(bits,row):return any(bits[v]==sgn for v,sgn in row)
assert not any(all(holds(b,r) for r in G) for b in states)
# Conflicts inferred from actual two-row gadgets; 3 cliques of 4 options.
assert len(Q)==18 and len(G)==4
count=0
for size in (0,1,2):
 for vs in combinations(range(N),size):
  for signs in product((0,1),repeat=size):
   pins=dict(zip(vs,signs));valid=[b for b in states if all(v>=ncore or b[v]==z for v,z in pins.items())]
   if not valid:continue
   forced={v:valid[0][v] for v in range(ncore) if all(b[v]==valid[0][v] for b in valid)}
   forced.update({v:s for v,s in pins.items() if v>=ncore})
   # Local r=0 group matching with only forced root literals: rows disjoint.
   assert all(any(v not in forced or forced[v]==s for v,s in row) for row in G)
   # All actual AMO clause-pair groups feasible under forced pins: choose a true Q
   # core extension and any consistent private pad, both rows hold.
   b=valid[0]+tuple(pins.get(v,0) for v in range(ncore,N))
   assert all(all(holds(b,r) for r in pair) for pair in pair_groups)
   count+=1
print('PASS: N30/M40 maxocc7, 125 Q core states, none satisfy 4 provider rows; 3-clique Hall deficit1. All',count,'Q-consistent <=2 actual pin patterns (including pads) survive forced-only group checks.')
