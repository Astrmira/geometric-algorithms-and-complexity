#!/usr/bin/env python3
"""Exact residual identities and parameter lifetime inventories via real-root isolation."""
from fractions import Fraction as Q
from itertools import combinations
from random import Random
import sympy as S
import json
t=S.symbols('t')
def poly(q):return S.Poly(sum(S.Rational(c)*t**i for i,c in enumerate(q)),t)
def residual(xs,h,a,b,j):
 return tuple((xs[b]-xs[a])*(h[j][i]-h[a][i])-(xs[j]-xs[a])*(h[b][i]-h[a][i]) for i in range(3))
def evalq(q,x):return q[0]+q[1]*x+q[2]*x*x
def lifetimes(xs,h,a,b):
 qs=[residual(xs,h,a,b,j) for j in range(len(xs)) if j not in (a,b)]
 if any(not any(q) for q in qs):return 0,0,0
 f=S.Poly(1,t)
 for q in qs:f*=poly(q)
 f=f.sqf_part()
 if f.degree()<=0:
  return int(all(evalq(q,Q(0))>0 for q in qs)),1,len(qs)
 # SymPy's exact real-root isolating intervals. Refine only if intervals
 # share an actual boundary root; otherwise a shared rational separator works.
 prec=S.Rational(1,64)
 for _ in range(100):
  R=[(S.Rational(a),S.Rational(b)) for (a,b),m in f.intervals(eps=prec)]
  if all(R[j][1]<=R[j+1][0] and (R[j][1]<R[j+1][0] or f.eval(R[j][1])!=0) for j in range(len(R)-1)):break
  prec/=16
 else:raise RuntimeError("root isolation refinement")
 if not R:sample=[Q(0)]
 else:sample=[Q(R[0][0]-1)]+[Q((a[1]+b[0])/2) for a,b in zip(R,R[1:])]+[Q(R[-1][1]+1)]
 # Each sample lies between two consecutive distinct real roots or on
 # an outside ray. No strict pair can contain a root of any inequality.
 assert all(f.eval(S.Rational(x))!=0 for x in sample)
 return sum(all(evalq(q,x)>0 for q in qs) for x in sample),len(sample),len(qs)*len(sample)
# Exact smooth identities
xs=[Q(i,5) for i in range(-10,11)]
D=0
for a,b in combinations(xs,2):
 d=b-a
 Y=b**3-a**3-3*a*a*d
 Z=Q(3,8)*(b**4-a**4-4*a**3*d)
 assert 4*d*d*Z-Y*Y==d**6/2
 D+=1
adj_tests=0;flat=0
for mode in ('quadratic','quartic'):
 for T in [Q(i,7) for i in range(-14,15)]+[Q(-2),Q(50),Q(-50)]:
  if mode=='quadratic':
   f=[(1+T/2)**2*x*x for x in xs]
  else:f=[x*x+T*x**3+Q(3,8)*T*T*x**4 for x in xs]
  G=[]
  for a,b in combinations(range(len(xs)),2):
   ds=[(xs[b]-xs[a])*(f[j]-f[a])-(xs[j]-xs[a])*(f[b]-f[a]) for j in range(len(xs)) if j not in (a,b)]
   adj_tests+=len(ds)
   if min(ds)>0:G.append((a,b))
  if mode=='quadratic' and T==-2:assert not G;flat+=1
  else:assert G==[(i,i+1) for i in range(len(xs)-1)]
print(json.dumps({'smooth_pairs':D,'exact_support_comparisons':adj_tests,'flat_banks':flat},sort_keys=True),flush=True)
rng=Random(21034)
banks=[]
for k in [5,7,9]:
 for b in range(3):
  xs=list(map(Q,range(1,k+1)))
  h=[(Q(rng.randint(-10,10)),Q(rng.randint(-10,10)),Q(rng.randint(-10,10))) for _ in xs]
  banks.append((f'random{k}_{b}',xs,h,None))
# Primary monograph pair bank, all pairs have an independent explicit witness.
for k in [4,5,6]:
 xs=list(map(Q,range(1,k+1)));M=k+2
 qb=[M**(12*(k-b)) for b in range(1,k+1)]
 h=[(Q(b*b),Q(-16*k*k,q),Q(1,q*q)) for b,q in zip(range(1,k+1),qb)]
 W={(a,b):Q(qb[b]*(b-a)**2,16*k*k) for a,b in combinations(range(k),2)}
 banks.append((f'monograph{k}',xs,h,W))
for name,xs,h,W in banks:
 k=len(xs);vals=[];samples=checks=wit=0
 for a,b in combinations(range(k),2):
  m,s,c=lifetimes(xs,h,a,b);vals.append(m);samples+=s;checks+=c
  if W is not None:
   for j in range(k):
    if j in (a,b):continue
    assert evalq(residual(xs,h,a,b,j),W[a,b])>0;wit+=1
   assert m>=1
 assert sum(vals)<=6*k*k
 print(json.dumps({'bank':name,'k':k,'distinct_pairs':sum(v>0 for v in vals),'lifetime_components':sum(vals),'max_components':max(vals),
   'isolated_interval_samples':samples,'exact_residual_signs':checks,'explicit_pair_witness_signs':wit},sort_keys=True),flush=True)
