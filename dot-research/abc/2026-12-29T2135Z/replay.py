#!/usr/bin/env python3
"""Exact rational anchored direction-realization and irredundancy controls."""
from fractions import Fraction as F
from itertools import combinations
import random
def d(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def mul(t,a):return t*a[0],t*a[1]
def ray(r,i,j):return r[i,j]
def directions(P):return {(i,j):sub(P[j],P[i]) for i,j in combinations(range(len(P)),2)}
def strict(n,r):
 for i,j,k in combinations(range(n),3):
  a,b,c=r[i,j],r[i,k],r[j,k]
  q=(d(a,b),d(b,c),d(a,c))
  if not(q[0]*q[1]>0 and q[0]*q[2]>0):return False
 return True
def errors(n,r):
 assert strict(n,r)
 E=[]
 for i,j in combinations(range(2,n),2):
  z=d(r[0,1],r[1,i])*d(r[0,j],r[1,j])*d(r[0,i],r[i,j])-d(r[0,1],r[1,j])*d(r[0,i],r[1,i])*d(r[0,j],r[i,j])
  if z:E.append((i,j))
 return E
def recover(n,r):
 P=[(F(0),F(0)),r[0,1]]
 for i in range(2,n):
  t=F(d(r[0,1],r[1,i]),d(r[0,i],r[1,i]))
  assert t>0
  P.append(mul(t,r[0,i]))
 for i,j in combinations(range(n),2):
  a,b=sub(P[j],P[i]),r[i,j]
  assert d(a,b)==0 and sum(x*y for x,y in zip(a,b))>0
 return P
rng=random.Random(456768)
count=arcs=tests=0
for n in range(3,11):
 for rep in range(40):
  while True:
   P=[(i*3+rng.randrange(3),rng.randrange(-500,501)) for i in range(n)]
   r=directions(P)
   if strict(n,r):break
  # Scale all rays independently by different positive rational numbers.
  r={e:mul(F(rng.randrange(1,19),rng.randrange(1,29)),v) for e,v in r.items()}
  assert errors(n,r)==[]
  Q=recover(n,r)
  sc=F(r[0,1][0],P[1][0]-P[0][0])
  assert Q==[mul(sc,sub(p,P[0])) for p in P]
  count+=1;arcs+=len(r)
  for i,j in combinations(range(2,n),2):
   e=(i,j);v=r[e]
   for k in range(1,100):
    q=dict(r);q[e]=(v[0],v[1]+F(1,2**k))
    if strict(n,q):break
   else:raise AssertionError
   assert errors(n,q)==[e]
   tests+=1
print('exact rational actual stocks',count,'independently rescaled rays',arcs,'single-equation-only failures preserving all strict triangle orders',tests)
