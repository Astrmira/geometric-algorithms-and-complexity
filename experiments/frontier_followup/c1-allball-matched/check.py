from fractions import Fraction as F
from itertools import combinations
from math import isqrt
def det(M):
 if len(M)==1:return M[0][0]
 return sum((-1)**j*v*det([r[:j]+r[j+1:] for r in M[1:]]) for j,v in enumerate(M[0]))
# Two levels with zero children kept; exact rational translations in general position.
parent=[(t,t*t,t**3) for t in range(1,7)]
points=parent[:]
for j,(x,y,z) in enumerate(parent):
 for h in (1,2):
  t=F(x)+F(h,10**5)
  points.append((t,t*t,t**3))
A=[[1,x,y,z,x*x+y*y+z*z] for x,y,z in points]
for k in (3,4,5):
 tests=0
 for sub in combinations(A,k):
  assert det([r[:k] for r in sub]);tests+=1
 print('nonzero minors',k,tests)
# Arbitrary exceptional discrepancies: when many template hits remain, B+1
# distinct purchases from those hits cannot all be outside the true trace.
tests=0
for mask in range(1<<8):
 for B in (1,2,3):
  hits=[i for i in range(8) if mask>>i&1]
  for bought in combinations(hits,B+1):
   for bad in combinations(range(8),B):
    assert set(bought)-set(bad);tests+=1
print('deletion controls',tests)
# In an exact menu J steps between consecutive squares of the index,
# 2^J <= D_i < 2^(J+1), illustrating both cardinality factors.
for J in (16,24,40,60):
 d=1<<J; s=6*J; depth=s*(8*(d//(8*s))-1)
 h=[1<<t for t in range(J,4*J+1)]
 assert d-9*s<depth<=d and depth>100*J
 assert len(h)==3*J+1
 assert all(1<=v<=d**4 for v in h)
 print('square schedule marker',J,'depth',depth,'dyadic h count',len(h))
