
#!/usr/bin/env python3
from itertools import combinations,product
import json
T=[frozenset((i,7+j,14+4*(i+j)%7))for i,j in product(range(7),repeat=2)]
assert len(T)==49
def edge(a,b):return frozenset((a,b))
def cycle(order):return {edge(order[i-1],x) for i,x in enumerate(order)}
def budget(S):
 r=21-len(S);cap=3*r-6 if r>=3 else 1 if r==2 else 0
 g=sum(len(t&S)>=2 for t in T)
 return 49-g<=cap
def info(S,order,U,L):
 if not budget(S):return None
 B=cycle(order);need={z:[] for z in range(21)if z not in S};forced=[None,None]
 for t in T:
  ab=t&S
  if len(ab)!=2:continue
  c,=t-S;eu=ab in U;el=ab in L
  if not eu and not el:return None
  need[c].append(ab)
  if ab not in B and eu!=el:
   k=0 if eu else 1
   if forced[k] is not None and forced[k]!=c:return None
   forced[k]=c
 return B,need,forced
counts=dict(initial=0,initial_valid=0,attempt4=0,valid4=0,attempt5=0,valid5=0)
def extend(S,order,U,L,depth):
 z=info(S,order,U,L)
 if z is None:return
 B,need,forced=z
 for c in range(21):
  if c in S:continue
  SS=S|{c}
  if not budget(SS):continue
  old=[]
  for t in T:
   if c in t and len(t&S)==1:
    a,=t&S;old.append(a)
  assert len(set(old))==len(old)
  m=len(old)
  if m>3:continue
  for side,V,W in [(0,U,L),(1,L,U)]:
   if forced[side] is not None and forced[side]!=c:continue
   if any(e not in V for e in need[c]):continue
   for k,a in enumerate(order):
    b=order[(k+1)%len(order)]
    if len(set(old)&{a,b})<m-1:continue
    counts["attempt"+str(depth)]+=1
    fan=(B-{edge(a,b)})|{edge(c,x) for x in S}
    other=W|{edge(c,a),edge(c,b)}
    neworder=order[:k+1]+(c,)+order[k+1:]
    UU,LL=(fan,other)if side==0 else (other,fan)
    if info(SS,neworder,UU,LL)is None:continue
    counts["valid"+str(depth)]+=1
    yield SS,neworder,UU,LL
for q in combinations(range(21),3):
 S=frozenset(q);B=cycle(q);counts["initial"]+=1
 if info(S,q,B,B)is None:continue
 counts["initial_valid"]+=1
 for a in extend(S,q,B,B,4):
  for b in extend(*a,5):
   raise AssertionError(("unexpected admissible five-site state",b))
assert counts["valid5"]==0
print(json.dumps(counts,indent=2,sort_keys=True))
