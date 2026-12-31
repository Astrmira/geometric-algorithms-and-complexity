#!/usr/bin/env python3
"""Exact free-side collapses of sampled forest-link rectangle square complexes."""
from itertools import combinations
from random import Random
from collections import defaultdict
from heapq import heapify,heappop,heappush
import json
def level(i,j,B,H):
 for l in range(H):
  q=B**(H-l-1)
  if (i//q)%B!=(j//q)%B:return l
 raise RuntimeError('equal leaves')
def bylevel(B,H):
 L=B**H;P=[[] for _ in range(H)]
 for i,j in combinations(range(L),2):P[level(i,j,B,H)].append((i,j))
 return P
class DSU:
 def __init__(self,n):self.p=list(range(n))
 def root(self,a):
  while self.p[a]!=a:self.p[a]=self.p[self.p[a]];a=self.p[a]
  return a
 def join(self,a,b):
  x=self.root(a);y=self.root(b)
  if x==y:return False
  self.p[x]=y;return True
def retained(B,H,seed):
 L=B**H;rng=Random(seed);P=bylevel(B,H);E=[]
 for A in P:
  for i,j in A:
   for a,b in A:
    if rng.randrange(4*L)==0:E.append((i*L+a,i*L+b,j*L+a,j*L+b))
 link=defaultdict(list)
 for k,F in enumerate(E):
  for v in F:
   i,a=divmod(v,L);j=next(w//L for w in F if w//L!=i);b=next(w%L for w in F if w%L!=a)
   link[v].append((k,j,b))
 deleted=set()
 for v in sorted(link):
  D=DSU(2*L)
  for k,j,b in link[v]:
   if k in deleted:continue
   if not D.join(j,L+b):deleted.add(k)
 for v in link:
  D=DSU(2*L)
  for k,j,b in link[v]:
   if k not in deleted:assert D.join(j,L+b)
 return [F for k,F in enumerate(E) if k not in deleted],len(deleted)
def collapse(B,H,seed):
 L=B**H;F,deleted=retained(B,H,seed)
 def edge(a,b):return tuple(sorted((a,b)))
 def sides(T):
  a,b,c,d=T;return [edge(a,b),edge(a,c),edge(b,d),edge(c,d)]
 inc=defaultdict(set);diags=set()
 for k,T in enumerate(F):
  a,b,c,d=T
  for e in sides(T):inc[e].add(k)
  for e in (edge(a,d),edge(b,c)):
   assert e not in diags;diags.add(e)
 assert set(inc).isdisjoint(diags)
 E0=set(inc);remaining=set(E0);n0=len(E0);active=set(range(len(F)));used=n0
 maxdeg=max(map(len,inc.values()),default=0)
 Q=[e for e in inc if len(inc[e])==1];heapify(Q);order=[];slack=None
 while active:
  v=2*used-4*len(active);assert v>0;slack=v if slack is None else min(slack,v)
  while Q:
   e=heappop(Q)
   if len(inc[e])==1 and e in remaining:break
  else:raise RuntimeError('no free edge despite forest links')
  k=next(iter(inc[e]));assert k in active
  S=sides(F[k]);assert e in S and len(set(S))==4
  A=[p for p in S if p!=e]
  # Remaining three sides simple path from free-edge endpoint to endpoint.
  d=defaultdict(int)
  for a,b in A:d[a]+=1;d[b]+=1
  assert len(d)==4 and sorted(d.values())==[1,1,2,2] and {v for v in d if d[v]==1}==set(e)
  order.append((k,e));active.remove(k);remaining.remove(e)
  for z in S:
   inc[z].remove(k)
   if len(inc[z])==0:used-=1
   if len(inc[z])==1:heappush(Q,z)
 assert used==0 and all(not A for A in inc.values())
 assert len(remaining)==n0-len(F)
 final_edges=len(remaining)
 # Exact reversed inventory: each square is attached along an existing
 # 3-edge simple path, its fourth side is absent, no private diagonals
 # are ever confused with a shared original side.
 for k,e in reversed(order):
  S=sides(F[k]);assert e not in remaining and all(z in remaining for z in S if z!=e)
  remaining.add(e)
 assert remaining==E0
 return {'B':B,'H':H,'N':L*L,'squares':len(F),'cycle_deletions':deleted,'initial_used_sides':n0,
  'collapse_steps':len(order),'reverse_path_checks':len(order),'final_graph_edges':final_edges,
  'private_diagonal_edges':len(diags),'max_original_side_incidence':maxdeg,'min_euler_slack':slack,'seed':seed}
for B,H,seed in [(2,3,912),(2,4,913),(2,5,914),(2,6,915),(3,3,916),(3,4,917)]:
 print(json.dumps(collapse(B,H,seed),sort_keys=True),flush=True)
