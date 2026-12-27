#!/usr/bin/env python3
"""Finite actual typed balanced exact5 Hall exclusion and existence canonicalization.
Not a global high-girth or universal solver claim."""
from collections import Counter
from random import Random
import numpy as np
from scipy.optimize import linear_sum_assignment
rng=Random(20261227)

def stock(m):
 S=list(range(3*m));U=list(range(3*m,5*m));V=list(range(5*m,9*m))
 def pool(X,k):a=X*k;rng.shuffle(a);return a
 while True:
  sp=pool(S,2);sn=pool(S,3);up=pool(U,2);un=pool(U,3);vp=pool(V,2);vn=pool(V,3)
  R=[tuple((v,1) for v in sp[3*i:3*i+3]) for i in range(2*m)]
  R += [((up[i],1),(vp[2*i],1),(vp[2*i+1],1)) for i in range(4*m)]
  R += [((sn[i],0),(un[i],0),(vn[i],0)) for i in range(6*m)]
  R += [((sn[6*m+i],0),(vn[6*m+2*i],0),(vn[6*m+2*i+1],0)) for i in range(3*m)]
  if all(len({v for v,b in r})==3 for r in R) and len({tuple(sorted(r)) for r in R})==len(R):return R,S,U,V

def check(m):
 R,S,U,V=stock(m);n=9*m;O=Counter((v,b) for r in R for v,b in r);assert all(O[v,1]==2 and O[v,0]==3 for v in range(n));assert len(R)==15*m
 target=[int(v not in V) for v in range(n)];assert all(any(target[v]==b for v,b in r) for r in R)
 def matching(w=None,forced=None):
  C=np.full((n,len(R)),100000,dtype=int)
  for i,r in enumerate(R):
   for v,b in r:
    if forced and v in forced and forced[v]!=b:continue
    C[v,i]=int(w is not None and w[v]!=b)
  ii,jj=linear_sum_assignment(C);assert len(ii)==n
  return ii,jj,C[ii,jj]
 # This true target cannot belong to the canonical true-match chart.
 ii,jj,c=matching(forced={v:1 for v in S});assert max(c)>=100000
 neighbor={i for i,r in enumerate(R) if any(v in S and b==1 for v,b in r)};assert len(neighbor)==2*m<len(S)
 # Nonlocal mincost maximum incidence matching canonicalizes the actual exact word.
 ii,jj,c=matching(w=target);assert max(c)<100000
 new=target[:]
 for v,i in zip(ii,jj):new[v]=next(b for u,b in R[i] if u==v)
 assert all(any(new[v]==b for v,b in r) for r in R)
 assert all(any(u==v and b==new[v] for u,b in R[i]) for v,i in zip(ii,jj))
 s=sum(new[v] for v in S);assert m<=s<=2*m
 print('m',m,'actual n',n,'rows',len(R),'S all1 Hall',len(S),'vs',len(neighbor),'canonical S ones',s,'actual flips',int(sum(c)))
for m in (4,8,16):check(m)
