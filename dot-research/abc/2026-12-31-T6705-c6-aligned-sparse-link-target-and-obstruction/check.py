#!/usr/bin/env python3
"""Exact aligned-level density checks and sparse forest-link sampling."""
from itertools import combinations
from random import Random
from collections import defaultdict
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
def rectangle(L,R,C):
 i,j=R;a,b=C
 return (i*L+a,i*L+b,j*L+a,j*L+b)
def small(B,H):
 L=B**H;N=L*L;P=bylevel(B,H)
 E=[[sum(1<<v for v in rectangle(L,R,C)) for R in q for C in q] for q in P]
 for d,Es in enumerate(E):
  assert len(Es)==(B-1)**2*N*N//(4*B**2*B**(2*d))
 def boxes(rows,d):
  q=L//B**d;W=0
  for a in range(0,L,q):
   for b in range(0,L,q):
    M=((1<<q)-1)<<b
    W+=sum((rows[i]&rows[j]&M).bit_count()**2 for i in range(a,a+q) for j in range(a,a+q))
  return W
 best=-1;num=0;valid=0;checks=0;witness=None
 for mask in range(1<<N):
  a=mask.bit_count();rows=[(mask>>(i*L))&((1<<L)-1) for i in range(L)]
  T=[sum((mask&e)==e for e in A) for A in E]
  W=[boxes(rows,d) for d in range(H+1)]
  assert a**4<=W[0]*N*N and W[-1]==a
  for d in range(H):
   assert W[d]<=(2*B-1)*W[d+1]+4*T[d]
   checks+=1
  for D in range(1,H+1):
   assert W[0]<=(2*B-1)**D*W[D]+4*sum((2*B-1)**d*T[d] for d in range(D))
  if not any(T):
   valid+=1
   assert a**3<=((2*B-1)**H)*N*N
   if a>best:best=a;num=1;witness=rows
   elif a==best:num+=1
 return {'B':B,'H':H,'N':N,'all_matrices':1<<N,'full_rectangles':sum(map(len,E)),'valid_matrices':valid,'exact_optimum':best,'optimum_count':num,'witness_rows_bitsets':witness,'recurrence_checks':checks}
for B,H in [(2,1),(2,2),(3,1),(4,1)]:
 print(json.dumps(small(B,H),sort_keys=True),flush=True)
class DSU:
 def __init__(self,n):self.p=list(range(n))
 def root(self,a):
  while self.p[a]!=a:self.p[a]=self.p[self.p[a]];a=self.p[a]
  return a
 def join(self,a,b):
  x=self.root(a);y=self.root(b)
  if x==y:return False
  self.p[x]=y;return True
def sparse(B,H,seed):
 L=B**H;N=L*L;rng=Random(seed);P=bylevel(B,H);E=[]
 for A in P:
  for R in A:
   for C in A:
    if rng.randrange(4*L)==0:E.append(rectangle(L,R,C))
 # Each anchor uses opposite macro j, opposite local label b, and private
 # literal fourth corner w. Every E has four different anchors.
 link=defaultdict(list)
 for k,F in enumerate(E):
  assert len(set(F))==4
  for v in F:
   i,a=divmod(v,L)
   j=next(w//L for w in F if w//L!=i)
   b=next(w%L for w in F if w%L!=a)
   assert set(F)=={i*L+a,i*L+b,j*L+a,j*L+b}
   link[v].append((k,j,b,j*L+b))
 deleted=set()
 for v in sorted(link):
  D=DSU(2*L)
  for k,j,b,w in link[v]:
   if k in deleted:continue
   if not D.join(j,L+b):deleted.add(k)
 triples=set();tri=0;maxcore=0;link_vertices=0;complex_edges=0
 for v in sorted(link):
  i,a=divmod(v,L);D=DSU(2*L);private=set();core=set();parts=set();K=0
  for k,j,b,w in link[v]:
   if k in deleted:continue
   assert i!=j and a!=b
   assert w not in private and (j,b) not in core
   assert w!=i*L+b and w!=j*L+a
   assert w//L!=i and w%L!=a
   assert D.join(j,L+b)
   private.add(w);core.add((j,b));parts.update((i*L+b,j*L+a));K+=1
   # all three edges of this link triangle are distinct from other
   # triangles' edges: the core edge is unique, the third vertex private
   tri+=1
  assert private.isdisjoint(parts)
  maxcore=max(maxcore,K);link_vertices+=len(private)+len(parts);complex_edges+=3*K
 for k,F in enumerate(E):
  if k in deleted:continue
  for T in combinations(sorted(F),3):
   assert T not in triples;triples.add(T)
 assert tri==4*(len(E)-len(deleted)) and len(triples)==tri
 return {'B':B,'H':H,'N':N,'full_rectangles':sum(len(q)**2 for q in P),'sampled':len(E),'deleted_cycle_edges':len(deleted),'retained':len(E)-len(deleted),'forest_link_checks':tri,'demanded_link_triangles':tri,'distinct_triples':len(triples),'link_vertex_occurrences':link_vertices,'link_edge_occurrences':complex_edges,'max_anchor_core_edges':maxcore,'seed':seed}
for B,H,seed in [(2,3,912),(2,4,913),(2,5,914),(2,6,915),(3,3,916),(3,4,917)]:
 print(json.dumps(sparse(B,H,seed),sort_keys=True),flush=True)
