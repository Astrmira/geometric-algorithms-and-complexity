#!/usr/bin/env python3
"""Actual sign-uniform exact5 prism residual tight bmatching face check."""
from itertools import product
from collections import Counter
from fractions import Fraction

def run(L):
 a=lambda i:i%L;b=lambda i:L+i%L;c=lambda i:2*L+i%L
 minority=[(a(i-1),a(i),c(i)) for i in range(L)]+[(b(i-1),b(i),c(i)) for i in range(L)]
 majority=[(a(i),b(i+s),c(i+2*s)) for s in range(3) for i in range(L)]
 majority[:4]=[(a(0),a(2),b(0)),(a(1),a(3),b(1)),(b(2),c(0),c(2)),(b(3),c(1),c(3))]
 N=3*L;assert all(len(set(r))==3 for r in minority+majority)
 assert len({tuple(sorted(r)) for r in minority})==2*L and len({tuple(sorted(r)) for r in majority})==3*L
 assert all(Counter(v for r in minority for v in r)[i]==2 and Counter(v for r in majority for v in r)[i]==3 for i in range(N))
 avail=set(range(4));Y0=set(range(2*L,3*L));unmet=[r for r in majority if not Y0.intersection(r)];assert unmet==majority[:2]
 shape=[];exact=[]
 for bits in product((0,1),repeat=4):
  Y=Y0|{v for v,bv in zip(range(4),bits) if bv}
  if any(len(Y.intersection(r))>2 for r in minority):continue
  coverage=[len(Y.intersection(r)) for r in unmet];shape.append(coverage)
  if min(coverage)>=1:exact.append(bits);assert coverage==[1,1]
 assert max(sum(c) for c in shape)==2 and exact
 assert max(c[0] for c in shape)==2 and max(c[1] for c in shape)==2
 print('prism L',L,'actual n/m',N,len(minority)+len(majority),'feasible bmatching profiles',len(shape),'exact source extensions',len(exact),'dual cap',max(sum(c) for c in shape),'true XOR rows both')
for L in (6,8,12):run(L)
