#!/usr/bin/env python3
"""Independent exact rational checks of actual positive signed-dual integer count cuts."""
from fractions import Fraction as Q
from itertools import product,combinations

def rank(A):
 a=[[Q(x) for x in r] for r in A];p=0
 for j in range(len(a[0])):
  v=next((i for i in range(p,len(a)) if a[i][j]),None)
  if v is None:continue
  a[p],a[v]=a[v],a[p];f=a[p][j];a[p]=[x/f for x in a[p]]
  for i in range(p+1,len(a)):
   f=a[i][j];a[i]=[x-f*y for x,y in zip(a[i],a[p])]
  p+=1
 return p

def counts(R,w):return [sum(w[abs(l)-1] if l>0 else 1-w[abs(l)-1] for l in r) for r in R]
def verify(R,y,n):
 D=[[sum((1 if l>0 else -1) for l in row if abs(l)==i) for i in range(1,n+1)] for row in R]
 assert rank(D)==n and all(sum(y[i]*D[i][j] for i in range(len(R)))==0 for j in range(n))
 targets=[w for w in product((0,1),repeat=n) if min(counts(R,w))>=1]
 assert targets and all(sum(a*(k-1) for a,k in zip(y,counts(R,w)))==Q(sum(y),2) for w in targets)
 return targets
# 7 roots u,v1,v2,v3,x,y,z; physical 8 rows.
R=[(1,2,5),(1,-5,6),(3,-6,7),(1,4,-7),(-1,2,-6),(3,6,-7),(-1,4,7),(-2,-3,-4)];Y=[2]*4+[3]*3+[5]
T=verify(R,Y,7);assert len(T)==29 and all(sum(w[i] for i in (1,2,3))>=1 for w in T)
assert all(any(w[i]==w[j]==0 for w in T) for i,j in combinations((1,2,3),2));p=[Q(1,2),0,0,0,Q(1,2),Q(1,2),Q(1,2)];assert min(counts(R,p))>=1 and counts(R,p)[-1]==3
print('rank7 physical8 rows',len(T),'true words','integer hole excludes C alltrue; binary pair pins extend; fractional LP C alltrue feasible')
# 5 roots u,v,p,q,r; physical 6 rows.
R=[(1,3,4),(1,2,-3),(1,2,5),(2,-4,-5),(-1,-2,4),(-1,-2,-4)];Y=[2]*4+[3]*2
T=verify(R,Y,5);assert all(w[0]+w[1]==1 for w in T)
p=[Q(1,4),Q(1,4),Q(1,2),Q(1,2),Q(1,2)];assert min(counts(R,p))>=1 and p[0]+p[1]!=1
print('rank5 physical6 rows',len(T),'true words','u+v=1 necessary; original LP counter feasible')
