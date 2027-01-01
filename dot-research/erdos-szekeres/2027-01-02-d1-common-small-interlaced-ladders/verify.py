#!/usr/bin/env python3
"""Exact finite test of interlaced common-small start ladders."""
from itertools import combinations
import json
def ideals(a,b):
 for hs in combinations(range(a+b),a):
  H=set(hs);w=0;rows=[]
  for i in range(a+b):
   if i in H:w+=1
   else:rows.append(w)
  yield tuple(reversed(rows))
def cells(r):return {(u,c+1) for c,w in enumerate(r) for u in range(1,w+1)}
def transpose(r,a):return tuple(sum(w>=u for w in r) for u in range(1,a+1))
def region(d,e,a,b):
 D,E=cells(d),cells(e)
 low=D|{(u+1,c) for u,c in D}|{(u,c+1) for u,c in D}|{(u,1) for u in range(1,a+1)}|{(1,c) for c in range(1,b+1)}
 high={(u+1,c+1) for u,c in D}|{(u,1) for u in range(1,a+1)}|{(1,c) for c in range(1,b+1)}
 return low<=E<=high
def constraints(d,e,a,b):
 d0=transpose(d,a);e0=transpose(e,a)
 return all(x<y for x,y in zip(d,e)) and all(x<y for x,y in zip(d0,e0)) and all(e[i+1]<=d[i]+1 for i in range(b-1)) and all(e0[i+1]<=d0[i]+1 for i in range(a-1))
def paths(d,e):
 return [e[:i]+d[i:] for i in range(len(d),-1,-1)]
N=P=Q=0
for a in range(1,7):
 for b in range(1,7):
  for d in ideals(a-1,b-1):
   d=d+(0,)
   for e in ideals(a,b):
    c=constraints(d,e,a,b)
    assert c==region(d,e,a,b);N+=1
    if not c:continue
    P+=1
    for d0,e0 in [(d,e),(transpose(d,a),transpose(e,a))]:
     ladder=paths(d0,e0);assert len(set(ladder))==len(ladder)
     assert all(all(r[i]>=r[i+1] for i in range(len(r)-1)) for r in ladder)
     L=list(map(cells,ladder));s=len(L)-2
     for h in range(1<<max(0,s)):
      ids=[0]+[i+1 for i in range(s) if h>>i&1]+[len(L)-1]
      dif=[L[i]-L[j] for i,j in zip(ids,ids[1:])]
      assert all(x and L[j]<L[i] for x,i,j in zip(dif,ids,ids[1:]))
      assert all(max(u for u,c in x)<=min(u for u,c in y) for x,y in zip(dif,dif[1:]))
      Q+=1
print(json.dumps(dict(interval_tests=N,admissible_pairs=P,all_skip_checks=Q),indent=2))
