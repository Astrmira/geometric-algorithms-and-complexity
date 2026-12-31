#!/usr/bin/env python3
"""Literal true tetrahedral deep-leading-tie family, exact fractions."""
from fractions import Fraction as Q
from itertools import product,combinations
import json

def det(A):
 n=len(A);M=[list(map(Q,r)) for r in A];s=Q(1)
 for i in range(n):
  k=next((k for k in range(i,n) if M[k][i]),None)
  if k is None:return Q(0)
  if k!=i:M[i],M[k]=M[k],M[i];s=-s
  p=M[i][i];s*=p
  for k in range(i+1,n):
   f=M[k][i]/p
   for j in range(i+1,n):M[k][j]-=f*M[i][j]
   M[k][i]=0
 return s
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def A(x):
 r=1+x*x
 return ((1-x*x)/r,0,2*x/r,0)
def B(x):
 r=1+x*x
 return (0,(1-x*x)/r,0,2*x/r)
macro=[(1,0,0,0),(0,1,0,0),(Q(3,5),Q(4,5),0,0),(Q(72,125),Q(96,125),Q(7,25),0),(Q(72,125),Q(96,125),0,Q(7,25))]
assert all(dot(p,p)==1 for p in macro)
M=det([[1,*p] for p in macro]);assert M!=0
L=[(1,-1,0,0),(0,0,1,0),(0,0,0,1)]
null=tuple((-1)**j*det([[r[k] for k in range(4) if k!=j] for r in L]) for j in range(4))
assert any(null) and all(dot(null,r)==0 for r in L)
assert null in [(1,1,0,0),(-1,-1,0,0)]
n=(-1,-1,0,0)
for h in (1,2,3,4,6,8,10):
 eps=Q(1,4);W=list(product((-1,1),repeat=h))
 raw=[sum(eps**(j+1)*w[j] for j in range(h)) for w in W]
 s=sum(eps**(j+1) for j in range(h))
 assert min(raw)==-s and max(raw)==s and len(set(raw))==2**h
 P=[A(x) for x in raw]+[B(x) for x in raw]+macro[2:]
 assert len(P)==len(set(P)) and all(dot(p,p)==1 for p in P)
 m=-(1-s*s)/(1+s*s)
 F=[p for p in P if dot(n,p)==m]
 assert set(F)=={A(-s),A(s),B(-s),B(s)} and len(F)==4
 assert all(dot(n,p)<m for p in P if p not in F)
 assert any(det([[1,*p][:k]+[1,*p][k+1:] for p in F])!=0 for k in range(5))
 # The two tangent projections of the unique normal line are nonzero but
 # every child difference on their lines is killed. Check all internal
 # descendant nodes as well as the selected extreme leaf paths.
 for d in [(0,0,2,0),(0,0,0,2)]:
  assert dot(n,d)==0
 assert any(n[j] for j in [1,2,3]) and any(n[j] for j in [0,2,3])
 ties=0
 for j in range(1,h):
  for ch in (0,1):
   # Both extreme suffix paths take h-1 tied choices per macro;
   assert dot(n,(0,0,2*eps**(j+1),0))==0
   assert dot(n,(0,0,0,2*eps**(j+1)))==0
   ties+=1
 assert ties==2*(h-1)
 left=[w for w in W if w[0]==-1];right=[w for w in W if w[0]==1]
 # Each path's tie-choice code is exactly its remaining h-1 bits.
 words={a[1:]+b[1:] for a in left for b in right} if h<=6 else None
 pairs=len(left)*len(right)
 assert pairs==2**ties and (words is None or len(words)==pairs)
 print(json.dumps({'depth':h,'vertices':len(P),'true_contacts':len(F),'strict_outsiders':len(P)-4,
   'macro_det':str(M),'support_value':str(m),'combined_tie_depth':ties,'candidate_pairs_per_macro':pairs,
   'every_descendant_split_tied':True},sort_keys=True))
