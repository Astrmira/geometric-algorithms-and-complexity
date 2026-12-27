#!/usr/bin/env python3
"""Actual connected cubic source common-span compressed phase carrier, exact rational control."""
from collections import Counter,deque
import sympy as sp

def run(lengths):
 L=len(lengths);m=sum(lengths);chi=list(range(L));off=0;pr=L;E=[];ph=[]
 for i,l in enumerate(lengths):
  hs=list(range(pr,pr+l-1));pr+=l-1;palette=[chi[i]]+hs+[chi[(i-1)%L]];Z0=hs+[chi[i]];A=[];B=[]
  for j in range(l):
   A.append([Z0[j]]);E.append((off+j,off+j,Z0[j]))
   B.append(palette[j:j+2]);E.extend((off+j,off+(j+1)%l,c) for c in B[-1])
  ph.append((A,B));off+=l
 assert pr==m and len(E)==3*m and len(set(E))==len(E)
 assert all(set(Counter(e[c] for e in E).values())=={3} for c in range(3))
 G=[[] for _ in range(3*m)]
 for a,b,c in E:
  u,v,w=a,m+b,2*m+c;G[u].extend((v,w));G[v].extend((u,w));G[w].extend((u,v))
 seen={0};q=[0]
 for u in q:
  for v in G[u]:
   if v not in seen:seen.add(v);q.append(v)
 assert len(seen)==3*m
 def mat(P):
  X=sp.zeros(m,len(P))
  for j,C in enumerate(P):
   for c in C:X[c,j]=1 # each relevant path maximal minor has unique matching
  return X
 H=[];spaces=[];dims=[]
 for l,(A,B) in zip(lengths,ph):
  X,Y=mat(A),mat(B);assert X.rank()==Y.rank()==l
  # All maximal minors on the l+1 supported palette rows are nonzero.
  rr=sorted({c for P in B for c in P});assert len(rr)==l+1
  assert all(Y.extract([q for q in rr if q!=c],list(range(l))).det()!=0 for c in rr)
  ker=X.row_join(-Y).nullspace();I=[X*v[:l,:] for v in ker];assert len(I)==l-1
  H.extend(I);spaces.append((X,Y));dims.append(len(I))
 W=sp.Matrix.hstack(*H);assert W.rank()==m-L
 assert all(W.row_join(X).rank()==m-L+1 and W.row_join(Y).rank()==m-L+1 for X,Y in spaces)
 cover=[(a,b,c) for a,b,c in E if a==b];assert len(cover)==m and all(len({e[k] for e in cover})==m for k in range(3))
 print('cycle lengths',lengths,'actual triples',len(E),'common dimensions',dims,'global common rank',W.rank(),'remaining quotient',m-W.rank(),'actual exact cover',len(cover))
for ls in ([3,3,3],[3,4,5]):run(ls)
