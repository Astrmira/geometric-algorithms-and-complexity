#!/usr/bin/env python3
"""Independent exhaustive actual cut/terminal consensus checks; no generic region guarantee."""
from itertools import product

def check(P,Q,term,name):
 n=sum(len(c) for c in Q);E=[(a,b) for C in P+Q for a,b in zip(C,C[1:]+C[:1])]
 assert len(E)==len(set(E)) and all(sum(v in C for C in P)==1 and sum(v in C for C in Q)==1 for v in range(n));assert len(term)==len(Q)
 for i,C in enumerate(Q):assert term[i] in C
 # Only one positive or negative external literal terminal per Q cycle.
 # Maximizing the smaller directional charge over terminal signs: take every
 # terminal in S as positive and every outside as negative (upper bound for all).
 W=len(term);assert W<=2*len(P);checked=0;min_margin=10**9
 for mask in range(1<<n):
  loss=sum((mask>>a&1) and not (mask>>b&1) for a,b in E)
  a=sum(mask>>v&1 for v in term);charge=min(a,W-a)
  assert loss>=charge
  min_margin=min(min_margin,loss-charge);checked+=1
 print(name,'vertices',n,'arcs',len(E),'terminals',W,'cuts',checked,'min exact margin',min_margin)
for k in (3,4):
 P=[tuple(i*k+j for j in range(k)) for i in range(k)];Q=[tuple(i*k+j for i in range(k)) for j in range(k)];check(P,Q,[c[0] for c in Q],f'torus{k}')
# Noncomplete pair-intersection certificate: a P 2-cycle for each unordered Q pair.
for t in (4,):
 ids={(i,j):k for k,(i,j) in enumerate((i,j) for i in range(t) for j in range(t) if i!=j)}
 Q=[tuple(ids[i,j] for j in range(t) if j!=i) for i in range(t)];P=[(ids[i,j],ids[j,i]) for i in range(t) for j in range(i+1,t)]
 assert all(sum(bool(set(p)&set(q)) for q in Q)==2 for p in P) and t>2
 check(P,Q,[c[0] for c in Q],f'pair-flow-K{t}')
