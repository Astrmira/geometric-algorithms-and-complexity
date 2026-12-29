#!/usr/bin/env python3
"""Exact generic Minkowski chain intersections and lower incidence controls."""
from fractions import Fraction as F
from itertools import combinations,product
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def add(a,b):return a[0]+b[0],a[1]+b[1]
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def orient(a,b,c):return cross(sub(b,a),sub(c,a))
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def hull(P):
 P=sorted(set(P));assert len(P)>=3
 def chain(P):
  H=[]
  for p in P:
   while len(H)>=2 and orient(H[-2],H[-1],p)<=0:H.pop()
   H.append(p)
  return H
 return chain(P)[:-1]+chain(P[::-1])[:-1]
def edges(P):return list(zip(P,P[1:]+P[:1]))
def mink(P,Q):return hull(add(p,q) for p in P for q in Q)
def on(p,e):
 a,b=e
 return orient(a,b,p)==0 and all(min(a[i],b[i])<=p[i]<=max(a[i],b[i]) for i in range(2))
def hits(e,f):
 a,b=e;c,d=f
 return orient(a,b,c)*orient(a,b,d)<0 and orient(c,d,a)*orient(c,d,b)<0
K=hull([(-2,0),(-1,-2),(1,-3),(3,-1),(2,2),(-1,3)])
M=hull([(-1,0),(0,-2),(2,-1),(3,1),(0,2)])
N=hull([(-2,-1),(1,-3),(2,1),(-1,3)])
chain=[K,mink(K,M),mink(mink(K,M),N)]
counts={0:0,2:0};skip=0
for K,L in combinations(chain,2):
 for i,j in product(range(-8,9),repeat=2):
  t=(F(i)+F(1,7),F(j)+F(1,11));Q=[add(p,t) for p in K]
  if any(on(q,e) for q in Q for e in edges(L)) or any(on(p,e) for p in L for e in edges(Q)):
   skip+=1;continue
  n=sum(hits(e,f) for e in edges(Q) for f in edges(L));assert n in (0,2)
  counts[n]+=1
print('polygon Minkowski chain generic proper crossings',counts,'degenerate skipped',skip)
def u(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def makeP(n):return [u(F(i,n+1)) for i in range(1,n+1)]
def makeShape(P,I,delta):
 # Even singleton and segment hulls become nondegenerate after square addition.
 H=hull(add(P[i],(s*delta,t*delta)) for i in I for s,t in product((-1,1),repeat=2))
 return H
def inside(p,H):return all(orient(a,b,p)>0 for a,b in edges(H))
def exact_trace(P,H):return frozenset(i for i,p in enumerate(P) if inside(p,H))
def separated_delta(P):return min(1-dot(a,b) for a,b in combinations(P,2))/8
def strict_check(P,I,H,delta):
 assert exact_trace(P,H)==frozenset(I)
 for j in range(len(P)):
  if j in I:
   assert all(orient(a,b,P[j])>0 for a,b in edges(H))
  else:
   # Positive support separation by omitted circle site's outward unit normal.
   assert dot(P[j],P[j])-max(dot(P[j],v) for v in H)>delta
def primal(m,L):
 P=makeP(m);d=separated_delta(P);S=[]
 for I in combinations(range(m),m//2):
  H=makeShape(P,I,d);strict_check(P,I,H,d);S.append((I,H))
 stock=[add(p,(10*j,0)) for j in range(L) for p in P]
 for j in range(L):
  for I,H in S:
   C=[add(v,(10*j,0)) for v in H]
   assert exact_trace(stock,C)==frozenset(j*m+i for i in I)
 print('primal points per copy',m,'copies',L,'actual translated heavy traces',len(S)*L,'required selected',L*(m-m//2+1))
def dual(w,L):
 P=makeP(2**w);d=separated_delta(P);S=[]
 for i in range(w):
  I=tuple(j for j in range(2**w) if j>>i&1)
  H=makeShape(P,I,d);strict_check(P,I,H,d);S.append(H)
 for j,p in enumerate(P):
  assert sum(1<<i for i,H in enumerate(S) if inside(p,H))==j
 inputH=[[add(v,(10*j,0)) for v in H] for j in range(L) for H in S]
 for j in range(L):
  for m,p in enumerate(P):
   q=add(p,(10*j,0))
   assert sum(1<<i for i,H in enumerate(inputH) if inside(q,H))==m<<(w*j)
 print('dual shapes',w,'copies',L,'all exact Boolean depth witnesses',L*2**w,'required selected',L*(w-(w+1)//2+1))
primal(6,3);dual(5,3)
