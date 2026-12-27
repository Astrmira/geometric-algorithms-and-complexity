#!/usr/bin/env python3
"""Actual proper cubic N9 kernel circuit closure and rank-capture control."""
from itertools import product,combinations
from collections import Counter
# A0,A1,A2=0..2 B0,B1,B2=3..5 C0,C1,C2=6..8
R=[(0,3,6),(0,4,6),(1,3,6),(0,5,7),(1,5,7),(1,5,8),(2,3,8),(2,4,7),(2,4,8)];N=9
assert len(set(R))==N and set(Counter(v for r in R for v in r).values())=={3}
y=sum(1<<i for i in (0,1,3,4,6));assert all(sum(y>>v&1 for v in r)%2==1 for r in R)
K=[h for h in range(1<<N) if all(sum(h>>v&1 for v in r)%2==0 for r in R)];assert len(K)==8

def bits(a):return {i for i in range(N) if a>>i&1}
def components(h):
 G={v:set() for v in bits(h)}
 for r in R:
  z=[v for v in r if v in G]
  if z:assert len(z)==2;a,b=z;G[a].add(b);G[b].add(a)
 seen=set();out=[]
 for s in G:
  if s in seen:continue
  seen.add(s);q=[s]
  for v in q:
   for u in G[v]-seen:seen.add(u);q.append(u)
  out.append(sum(1<<i for i in q))
 return out
C={h for h in K if h and not any(g and g!=h and g&h==g for g in K)}
assert all(set(components(h))<=C for h in K)
# coordinate parameter a,b,c2 as specified
def h(a,b,c):return sum(v<<i for i,v in enumerate((a,a,b^c,b,b,a^c,a^b,c,c)))
H=[h(1,0,1),h(0,1,1),h(0,0,1)];assert all(x in C for x in H)
gain=lambda v:y.bit_count()-(y^v).bit_count();assert [gain(v) for v in H]==[0,0,-4] and gain(H[0]^H[1])==2
bank=set(H)
while True:
 more={s for a,b in combinations(bank,2) for s in components(a^b)}-bank
 if not more:break
 bank|=more
assert bank==C
# For each real circuit, exact uniform kernel capture by all-one support.
probs=[]
for c in C:
 hit=[h for h in K if h&c==c];assert all(c in components(h) for h in hit);num=len(hit);assert num and len(K)%num==0
 d=(len(K)//num).bit_length()-1;assert num*(1<<d)==len(K);probs.append((c.bit_count(),d,num,gain(c)))
z=y^(H[0]^H[1]);assert z.bit_count()==3 and all(sum(z>>v&1 for v in r)==1 for r in R)
print('N',N,'kernel',len(K),'minimal circuits',len(C),'basis gains',[gain(v) for v in H],'exact from pair gain',gain(H[0]^H[1]),'capture (size,rank,count,gain)',sorted(probs))
