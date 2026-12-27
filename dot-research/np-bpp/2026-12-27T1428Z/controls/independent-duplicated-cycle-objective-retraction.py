#!/usr/bin/env python3
"""Independent actual balanced exact5 duplicated-cycle retraction control.
Checks physical cost over actual rows; no generic tractability claim.
"""
from itertools import product
from collections import Counter
from random import Random
rng=Random(20261227);t=3
orig=[]
for i in range(t):
 a,b,h=3*i+1,3*i+2,3*i+3;hn=3*((i+1)%t)+3
 orig.extend([(a,b,h),(a,b,-h),(-a,-b,hn),(-a,-b,-hn),(a,b,hn)])
n=3*t;m=len(orig);cycles={v:[] for v in range(1,n+1)};F=[];nv=0
for r in orig:
 c=[]
 for l in r:
  nv+=1;cycles[abs(l)].append(nv);c.append(nv if l>0 else -nv)
 F.append(tuple(c))
assert nv==3*m and all(len(c)==5 for c in cycles.values())
for C in cycles.values():
 for a,b in zip(C,C[1:]+C[:1]):
  for _ in range(2):
   p,u,v,w=range(nv+1,nv+5);nv+=4
   F.extend([(-a,b,p),(-p,u,v),(-p,u,-v),(-p,-u,v),(-u,-v,w),(-u,-v,-w)])
assert nv==27*m and len(F)==37*m;old=nv;occ=Counter(l for r in F for l in r);fresh=[]
for v in range(1,old+1):
 P,Q=(3,2) if occ[v]>2 else (2,3);assert occ[v]<=P and occ[-v]<=Q
 for l,count in ((v,P-occ[v]),(-v,Q-occ[-v])):
  for _ in range(count):
   a,b=nv+1,nv+2;nv+=2;fresh.extend((a,b));F.append((l,-a,-b))
assert len(fresh)==48*m
for i in range(0,len(fresh),3):
 a,b,c=fresh[i:i+3];F.extend([(a,b,-c),(-a,b,c),(a,-b,-c),(-a,-b,c)])
assert nv==75*m and len(F)==125*m;O=Counter(l for row in F for l in row)
assert all(sorted((O[v],O[-v]))==[2,3] for v in range(1,nv+1));assert len({tuple(sorted(row)) for row in F})==len(F)
def defect(rows,w):return sum(not any(w[abs(l)-1]==(l>0) for l in r) for r in rows)
def extend(w):
 X=[0]*nv
 for v,C in cycles.items():
  for c in C:X[c-1]=w[v-1]
 return X
def retract(X):return tuple(int(sum(X[c-1] for c in C)>=3) for C in cycles.values())
for w in product((0,1),repeat=n):assert defect(orig,w)==defect(F,extend(w))
mins=[]
for _ in range(300):
 X=[rng.randrange(2) for _ in range(3*m)]+[0]*(nv-3*m)
 y=retract(X);cost=defect(F,X);assert defect(orig,y)<=cost and defect(F,extend(y))==defect(orig,y);mins.append(cost-defect(orig,y))
for _ in range(100):
 X=[rng.randrange(2) for _ in range(nv)];assert defect(orig,retract(X))<=defect(F,X)
print('original',n,m,'compiled',nv,len(F),'exact extensions',1<<n,'copy-only retractions',300,'unrestricted retractions',100,'min nonnegative cost difference',min(mins))
