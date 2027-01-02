#!/usr/bin/env python3
from itertools import combinations_with_replacement
from collections import defaultdict
from math import comb
import json
def ideals(p,q):return [tuple(reversed(x)) for x in combinations_with_replacement(range(p+1),q)]
def T(D,p):return tuple(sum(x>=u for x in D) for u in range(1,p+1))
def inter(d,w):return all(w[j]<=d[j] and (j+1==len(d) or d[j+1]<=w[j]) for j in range(len(d)))
def cap_slots(D,w,a):
 h=(a,)+tuple(x+1 for x in w);q=len(D)
 return [(h[:j]+D[j:]+(0,)) for j in range(1,q+1)]
def fixed_formula(M,a,b):
 q=b-1
 if q==1:return {(z,0) for z in range(a)}
 t=M[1];ret={(z,)+M[1:] for z in range(t,a)}
 if t>=1:
  j=2
  while j<q and M[j]==t:j+=1
  # j is one-based length of initial plateau including first row a;
  # M[1],...,M[j-1] all t, M[j]<t.
  assert M[j]<t
  ret.add((t-1,)*j+M[j:])
 return ret
def main():
 stats={"dimension_pairs":0,"small_types":0,"simultaneous_interlaced_pairs":0,
        "intersection_members":0,"source_holes":0,"candidate_chain_pairs":0,"outer_alternate_cases":0}
 for a in range(2,9):
  for b in range(2,9):
   p=a-1;q=b-1;V=ideals(p,q);TV={d:T(d,p) for d in V}
   allM=defaultdict(set)
   for D in V:
    W=[w for w in V if inter(D,w) and inter(TV[D],TV[w])]
    assert D in W
    # The two-view simultaneous interlaced starts are exactly removing
    # arbitrary subsets of the removable outer corners of D.
    corners=[i for i in range(q) if D[i]>(D[i+1] if i+1<q else 0)]
    expected=set()
    for mask in range(1<<len(corners)):
     w=list(D)
     for i,r in enumerate(corners):
      if mask>>i&1:w[r]-=1
     expected.add(tuple(w))
    assert set(W)==expected
    if any(D):assert len(W)>1;stats["outer_alternate_cases"]+=1
    I=set(cap_slots(D,W[0],a))
    for w in W[1:]:I&=set(cap_slots(D,w,a))
    own=cap_slots(D,D,a)
    formula={M for j,M in enumerate(own,1) if all(z==D[0] for z in D[:j])}
    assert I==formula
    for M in I:allM[M].add(D+(0,))
    stats["small_types"]+=1;stats["simultaneous_interlaced_pairs"]+=len(W);stats["intersection_members"]+=len(I)
   for tail in ideals(a,q-1):
    M=(a,)+tail+(0,)
    actual=allM[M];wanted=fixed_formula(M,a,b)
    assert actual==wanted
    for u in wanted:
     assert len(u)==b and u[-1]==0 and u[0]<a
     for v in wanted:
      assert all(x<=y for x,y in zip(u,v)) or all(x>=y for x,y in zip(u,v))
      stats["candidate_chain_pairs"]+=1
    if q>=2 and M[1]==a:assert len(wanted)<=1
    stats["source_holes"]+=1
   stats["dimension_pairs"]+=1
 print(json.dumps(stats,indent=2,sort_keys=True))
if __name__=="__main__":main()
