#!/usr/bin/env python3
"""Exact signotope filter and independent rank DP on the 64-case bank."""
import itertools,json,collections,pathlib
T=list(itertools.combinations(range(6),3));I={t:i for i,t in enumerate(T)}
R=[];counts=collections.Counter();O0=(15,7,5,3,1,0);O1=(15,7,3,5,1,0)
for line in open('central-full-middle-catalogue.out'):
 if not line.startswith('case '):continue
 *o,m=map(int,line.split()[1:]);o=tuple(o);assert o in (O0,O1)
 U={};C={};A=[0]*6
 for j in range(5,-1,-1):
  for i in range(j):
   U[i,j]=max([1]+[U[j,k]+1 for k in range(j+1,6) if m>>I[i,j,k]&1]);C[i,j]=max([1]+[C[j,k]+1 for k in range(j+1,6) if not(m>>I[i,j,k]&1)])
   assert U[i,j]<=2 and C[i,j]<=2
   A[i]|=sum(1<<(u*2+c) for u in range(U[i,j]) for c in range(C[i,j]))
 assert tuple(A)==o
 ok=True
 for q in itertools.combinations(range(6),4):
  s=[m>>I[t]&1 for t in itertools.combinations(q,3)]
  if sum(x!=y for x,y in zip(s,s[1:]))>1:ok=False
 counts[o,ok]+=1
 if ok:R.append(dict(order=o,mask=m))
assert counts[O0,True]==counts[O1,True]==10 and counts[O0,False]==counts[O1,False]==22
# Exactly opposite free signs in four-point 15,7,1,0 (indices0,1,4,5).
assert all(bool(r['mask']>>I[0,1,4]&1)!=bool(r['mask']>>I[1,4,5]&1) for r in R)
pathlib.Path('central-full-middle-signotope20.json').write_text(json.dumps(R,separators=(',',':')))
print('PASS 64 rank patterns; 20 necessary signotope patterns',counts)
