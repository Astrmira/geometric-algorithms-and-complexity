#!/usr/bin/env python3
"""Exact rational recursive fixed-child spherical assembly and full facet graph cover."""
from itertools import combinations
from fractions import Fraction as Q
from math import gcd,lcm
from random import Random
import json
rng=Random(20261231)
COUNT={'node_count':0,'facets':0,'outsider_signs':0,'gp5':0,'child_planar_edges':0,'repeat_facets':0,'distinct_facets':0,'inside_facets':0,'graph_edges':0,'attempts':0}

def det(A):
 n=len(A); M=[r[:] for r in A]; den=1; sign=1
 if n==0:return 1
 for k in range(n-1):
  i=next((i for i in range(k,n) if M[i][k]),None)
  if i is None:return 0
  if i!=k:M[i],M[k]=M[k],M[i];sign=-sign
  p=M[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    x=M[i][j]*p-M[i][k]*M[k][j]
    assert x%den==0
    M[i][j]=x//den
   M[i][k]=0
  den=p
 return sign*M[-1][-1]
def row(p):
 r=[Q(1),*map(Q,p)];D=lcm(*(x.denominator for x in r));a=[int(x*D) for x in r];G=gcd(*a)
 return [x//G for x in a]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def phi(x):
 r=dot(x,x);D=1+r
 return tuple(2*v/D for v in x)+((1-r)/D,)
def inv(p):return tuple(x/(1+p[-1]) for x in p[:-1])
NORTH=(Q(0),Q(0),Q(0),Q(1))
def hh(p):
 v=sub(NORTH,p); vv=dot(v,v)
 if not vv:return lambda x:x
 return lambda x:tuple(a-2*dot(v,x)*b/vv for a,b in zip(x,v))
def random_sphere():
 return phi(tuple(Q(rng.randint(-19,19),rng.randint(5,29)) for _ in range(3)))
def gp(P,d,need=None):
 A=list(map(row,P)); b=min(d+1,len(P)) if need is None else need
 if len(A)<b:return True,0
 t=0
 for I in combinations(range(len(A)),b):
  t+=1
  if not any(det([[A[i][j] for j in J] for i in I]) for J in combinations(range(d+1),b)):return False,t
 return True,t
def facets(P,d):
 if len(P)<=d:return [],0
 A=list(map(row,P));F=[];checks=0
 for I in combinations(range(len(P)),d):
  V=[A[i] for i in I]
  c=[(-1)**j*det([r[:j]+r[j+1:] for r in V]) for j in range(d+1)]
  if not any(c):raise ValueError("rank deficient candidate")
  S=[sum(a*x for a,x in zip(c,r)) for r in A]
  assert all(S[i]==0 for i in I)
  if len(P)==d: continue
  assert all(S[i]!=0 for i in range(len(P)) if i not in I)
  checks+=len(P)-d
  if max(S)==0 or min(S)==0:F.append(I)
 return sorted(F),checks
def chart(P):
 for at in range(100):
  T=hh(random_sphere());S=[T(p) for p in P]
  if any(p[-1]==-1 for p in S):continue
  X=[inv(p) for p in S]
  ok,_=gp(X,3)
  if ok:return X
 raise RuntimeError("cannot find chart")
def planar_edges(X):
 if len(X)<=4:return set(combinations(range(len(X)),2))
 F,_=facets(X,3)
 return {p for T in F for p in combinations(T,2)}
def macro_bank(b):
 for at in range(100):
  P=[random_sphere() for _ in range(b)]
  if gp(P,4)[0]:return P
 raise RuntimeError("bad macro")
def assemble(tree,depth=0):
 if not tree:return [random_sphere()],set(),[0]
 # children are fixed completely before chart selection and outer scale choice
 R=[assemble(t,depth+1) for t in tree]
 b=len(R);macro=macro_bank(b);H=list(map(hh,macro))
 X=[chart(p) for p,_,_ in R]
 local=[planar_edges(x) for x in X]
 assert all(len(g)<=max(0,3*len(x)-0) for g,x in zip(local,X))
 oldM=set(facets(macro,4)[0]) if b>=5 else set()
 base=[];locations=[];offset=[];n=0
 for i,(p,g,_) in enumerate(R):
  offset.append(n);locations.extend((i,j) for j in range(len(p)));n+=len(p)
 # For cells of <5 selected points, include all vertex pairs; these only serve as
 # children, and no full-dimensional facet definition is needed in that cell.
 if n<=4:
  den=64; P=[H[i](phi(tuple(q/den for q in x))) for i in range(b) for x in X[i]]
  assert gp(P,4)[0]
  return P,set(combinations(range(n),2)),[depth]
 for exp in range(6,46,4):
  D=1<<exp
  P=[H[i](phi(tuple(q/D for q in x))) for i in range(b) for x in X[i]]
  assert len(set(P))==n and all(dot(p,p)==1 for p in P)
  ok,gpt=gp(P,4);COUNT['attempts']+=1
  if not ok:continue
  F,sg=facets(P,4); G=set()
  for i,(_,g,_) in enumerate(R):
   G.update((a+offset[i],c+offset[i]) for a,c in g)
   G.update((a+offset[i],c+offset[i]) for a,c in local[i])
  distinct={};repeat=inside=0;valid=True
  for T in F:
   S=[locations[j] for j in T];mac=tuple(sorted(set(i for i,_ in S)))
   if len(mac)==1:
    inside+=1
    if not any(p in G for p in combinations(T,2)):valid=False;break
   elif len(mac)<4:
    repeat+=1
    if not any(i==j and tuple(sorted((a,c))) in local[i] for (i,a),(j,c) in combinations(S,2)):valid=False;break
   else:
    if b>=5 and mac not in oldM:valid=False;break
    distinct[mac]=distinct.get(mac,0)+1
    if distinct[mac]>(2 if b==4 else 1):valid=False;break
    G.add((T[0],T[1]))
  if not valid:continue
  assert all(any(p in G for p in combinations(T,2)) for T in F)
  COUNT['node_count']+=1;COUNT['facets']+=len(F);COUNT['outsider_signs']+=sg;COUNT['gp5']+=gpt
  COUNT['child_planar_edges']+=sum(map(len,local));COUNT['repeat_facets']+=repeat;COUNT['distinct_facets']+=sum(distinct.values());COUNT['inside_facets']+=inside
  print(json.dumps({'depth':depth,'branch':b,'vertices':n,'eps_exp':exp,'facets':len(F),'old_distinct_macro_groups':len(distinct),'cover_edges':len(G),'outsider_signs':sg,'gp5':gpt,'repeat':repeat,'distinct':sum(distinct.values()),'inside':inside},sort_keys=True),flush=True)
  return P,G,[depth]
 raise RuntimeError("scaling search failed at size %d"%n)
def balanced(b,h):
 return [] if h==0 else [balanced(b,h-1) for _ in range(b)]
# Finite stocks. A node with 5 or more macros tests the unique strict old
# tetrahedron lift, a 4 macro node tests both normal orientations.
trees=[balanced(2,4),balanced(3,3),balanced(4,2),[balanced(2,2) for _ in range(5)],[[[],[],[],[],[]],balanced(2,2),balanced(3,2),[]]]
for bank,T in enumerate(trees):
 P,G,_=assemble(T)
 N=len(P)
 # Independently enumerate root facets again and compare full graph cover;
 # this second pass does not consult macro membership or cached root facets.
 F,sg=facets(P,4)
 assert all(any(pair in G for pair in combinations(T,2)) for T in F)
 COUNT['graph_edges']+=len(G)
 print(json.dumps({'bank':bank,'final_vertices':N,'final_facets':len(F),'final_graph_edges':len(G),'root_recheck_signs':sg},sort_keys=True),flush=True)
print(json.dumps(COUNT,sort_keys=True))
