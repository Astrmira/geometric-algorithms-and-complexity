#!/usr/bin/env python3
"""Independent exact event-root count for affine one-scale ellipse sweep."""
from itertools import combinations
from collections import Counter
from sympy import symbols, Poly, oo, expand
q=symbols('q')
P=[(-15,13),(12,1),(4,-17),(11,5),(-8,4),(0,-9),(-3,-15),(17,14)]
def sub(p,r):return p[0]-r[0],p[1]-r[1]
def det(p,r):return p[0]*r[1]-p[1]*r[0]
def powpoly(terms):
 # Terms as integer coefficient/exponent; clear all negative powers, and drop zero roots.
 k=min(t for c,t in terms if c)
 D=Poly(sum(c*q**(t-k) for c,t in terms),q)
 while D.eval(0)==0:D=D.exquo(Poly(q,q))
 return D
def roots(D):
 assert not D.is_zero
 n=D.count_roots(0,oo)
 assert n<=2
 return int(n)
assert all(a[0]!=b[0] and a[1]!=b[1] for a,b in combinations(P,2))
assert all(det(sub(a,b),sub(c,b)) for a,b,c in combinations(P,3))
for lam in (-6,-3,-2,-1,0,1,2,3,4,7):
 pairs=Counter();triples=Counter();tips=Counter()
 for a,b in combinations(P,2):
  x,y=sub(a,b)
  pairs[roots(powpoly([(x*x,0),(y*y,4),(-4,2*lam+2)]))]+=1
  for s in (-1,1):
   tips[roots(powpoly([(x*x,0),(y*y,4),(2*s*x,lam+1)]))]+=1
 for a,b,c in combinations(P,3):
  DD=det(sub(a,b),sub(c,b));F=Poly(1,q)
  for p,r in ((a,b),(a,c),(b,c)):
   x,y=sub(p,r);F*=Poly(x*x+y*y*q**4,q)
  terms=[(int(w),i[0]) for i,w in F.terms()]
  terms.append((-4*DD*DD,2*lam+6))
  triples[roots(powpoly(terms))]+=1
 print('lambda',lam,'pair roots',sorted(pairs.items()),'triplet circumscribed-shape roots',sorted(triples.items()),'tip roots',sorted(tips.items()),flush=True)

