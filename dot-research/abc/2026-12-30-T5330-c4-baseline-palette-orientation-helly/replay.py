#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product,combinations
from math import isqrt
from random import Random

# Exact field Q(omega), omega=e^(i*pi/3), omega^2=omega-1.
W=(F(0),F(1));One=(F(1),F(0))
def mul(a,b):return a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]+a[1]*b[1]
def conjugate(a):return a[0]+a[1],-a[1]
def norm(a):return a[0]*a[0]+a[0]*a[1]+a[1]*a[1]
def div(a,b):
 n=norm(b);assert n
 z=mul(a,conjugate(b));return F(z[0],n),F(z[1],n)
def pw(a,n):
 if n<0:a=div(One,a);n=-n
 z=One
 for i in range(n):z=mul(z,a)
 return z
H=pw(W,2)
def canon(a):
 return min(a,mul(a,H),mul(a,pw(H,2)))
def shift(S,a):return frozenset(canon(mul(x,a)) for x in S)
def norms(N):
 d={}
 R=isqrt(2*N)+1
 for a,b in product(range(-R,R+1),repeat=2):
  n=norm((a,b))
  if n<=N:d.setdefault(n,[]).append((F(a),F(b)))
 return d
def factor(n):
 d={};p=2
 while p*p<=n:
  while n%p==0:d[p]=d.get(p,0)+1;n//=p
  p+=1
 if n>1:d[n]=d.get(n,0)+1
 return d
N=500;bank=norms(N+3)
gen={}
def primegen(p):
 if p not in gen:
  pi=bank[p][0];assert norm(pi)==p
  gen[p]=canon(div(pi,conjugate(pi)))
  assert norm(gen[p])==1
 return gen[p]
def actual(N):
 pairs=[]
 for U,V in product(bank[N+3],bank[N]):
  if (U[0]+V[0]-U[1]-V[1])%3==0:
   pairs.append(canon(div(V,U)))
 S=frozenset(pairs);assert S
 anchor=min(S)
 return shift(S,div(One,anchor))
def predicted(N):
 e={}
 for n in [N,N+3]:
  for p,j in factor(n).items():
   if p%3==1:e[p]=e.get(p,0)+j
 S={canon(One)}
 for p,j in e.items():
  g=primegen(p)
  S={canon(mul(a,pw(g,k))) for a in S for k in range(j+1)}
 if N%3==0:S|={canon(mul(a,W)) for a in S}
 count=1 if N%3 else 2
 for j in e.values():count*=j+1
 assert len(S)==count
 return frozenset(S),count,e

stock={}
cardinality_controls=box_controls=0
for n in range(1,N+1):
 if n not in bank or n+3 not in bank:continue
 A=actual(n);B,count,e=predicted(n)
 assert len(A)==count
 cardinality_controls+=1
 # Compare the full phase sets (not only cardinalities) up to their appropriate anchor coset.
 # Some normalization of actual A about a point must be exactly the canonical box.
 assert any(shift(A,div(One,x))==B for x in A)
 box_controls+=len(A);stock[n]=B
 print('resonance N',n,'orientation classes',count,'split exponents',e)
print('phase box cardinality stocks',cardinality_controls,'actual orientation phase checks',box_controls,'split prime generators',len(gen))

# Test exact intersections of translated genuine phase-boxes in one common coset.
rng=Random(20261230)
# Use all available primes and torsion, but concentrate on first few for nontrivial intersections.
ps=sorted(gen)[:4];sample=[]
for i in range(72):
 n=rng.choice(list(stock))
 shiftval=One
 for p in ps:
  shiftval=mul(shiftval,pw(gen[p],rng.randrange(-1,2)))
 if rng.randrange(2):shiftval=mul(shiftval,W)
 sample.append(shift(stock[n],shiftval))
# Include additional overlapping actual boxes, translated by a box point to allow common anchors.
for i in range(24):
 n=rng.choice(list(stock));S=stock[n]
 a=rng.choice(sorted(S))
 sample.append(shift(S,div(One,a)))
triplechecks=pairwise=common_nonidentity=0
for A,B,C in combinations(sample,3):
 AB=A&B
 if AB and A&C and B&C:
  pairwise+=1
  J=AB&C;assert J
  if canon(One) not in J:common_nonidentity+=1
 triplechecks+=1
print('exact genuine translated orientation families',len(sample),'triple tests',triplechecks,'pairwise-intersecting triples',pairwise,'nonidentity common phase',common_nonidentity)
assert pairwise>0 and common_nonidentity>0
print('PASS exact arithmetic orientation-box classification controls')
