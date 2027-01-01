from random import Random
from fractions import Fraction as Q
import json
def erosion(B,S):return {i for i in B if all(i+s in B for s in S)}
def births(J):return {i for i in J if i-1 not in J}
def bound(B,g,m):
 S=(0,g,m*g+1);A=births(erosion(B,S))
 chains=[]
 for i in sorted(A):
  if i-g in A:continue
  C=[];x=i
  while x in A:C.append(x);x+=g
  chains.append(C)
 assert {i for C in chains for i in C}==A
 term=[C[-1]+g for C in chains]
 extra=[i+m*g+1 for C in chains for i in C[:max(0,len(C)-m)]]
 assert len(set(term))==len(term) and len(set(extra))==len(extra)
 assert set(term).isdisjoint(extra) and set(term+extra)<=B-A
 assert len(term)+len(extra)>=Q(len(A),m)
 assert Q(len(A),len(B))<=Q(m,m+1)
 return len(A),len(chains),len(extra)
def check():
 rng=Random(244311);n=chains=extra=0;pattern=0
 for g in range(2,10):
  for m in range(1,10):
   for i in range(100):
    B={j for j in range(rng.randrange(40,150))if rng.randrange(4)>0}
    if not B:B={0}
    a,b,c=bound(B,g,m);n+=1;chains+=b;extra+=c
   h=m*g+1;I={j*g for j in range(m)};B0={j*g for j in range(m+1)}
   assert {x for x in B0 if (x+g)%h in B0}==I
   assert all(any(z%h not in B0 for z in range(a,b))for a,b in zip(sorted(I),sorted(I)[1:]+[h]))
   prev=Q(0)
   for rep in (1,4,20,100):
    B={v+t*h for v in B0 for t in range(rep)}
    y,a,b=bound(B,g,m);val=Q(y,len(B));assert prev<=val<=Q(m,m+1);prev=val;pattern+=1
   assert prev>=Q(m,m+1)-Q(2,100)
 return dict(random_finite_sets=n,actual_chains=chains,charged_shift_extras=extra,periodic_checks=pattern)
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))
