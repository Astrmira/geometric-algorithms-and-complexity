#!/usr/bin/env python3
"""Independent exact coordinate replay, no scipy/LP."""
import itertools,json,collections
from sector_virtual_sweep import det,chains,convex
C=json.load(open('central-full-middle-signotope20.json'));R=json.load(open('central-full-middle-realization20.json'));T=list(itertools.combinations(range(6),3));assert len(C)==len(R)==20

def ranks(P,base):
 n=len(P);U={};H={};O=[0]*n
 for j in range(n-1,-1,-1):
  for i in range(j):
   if P[i][1]>P[j][1]:continue
   U[i,j]=max([1]+[U[j,k]+1 for k in range(j+1,n) if (j,k) in U and det(P[i],P[j],P[k])>0]);H[i,j]=max([1]+[H[j,k]+1 for k in range(j+1,n) if (j,k) in H and det(P[i],P[j],P[k])<0]);assert U[i,j]<=base and H[i,j]<=base
   O[i]|=sum(1<<(u*base+c) for u in range(U[i,j]) for c in range(H[i,j]))
 return O
cnt=collections.Counter();nassert=0
for k,(r,q) in enumerate(zip(R,C)):
 assert r['id']==k and r['status']=='REAL';P=r['parent'];S=r['stock'];assert S[1:-1]==P and len(S)==8 and all(S[i][0]<S[i+1][0] for i in range(7)) and len({x[1] for x in S})==8
 assert all(P[i][1]<P[i+1][1] for i in range(5));assert all(det(*t) for t in itertools.combinations(S,3))
 mask=sum(1<<j for j,t in enumerate(T) if det(*(P[i] for i in t))>0);assert mask==q['mask']==r['mask'];assert ranks(P,2)==q['order']==r['order']
 O=ranks(S,3);expect=[sum(1<<(3*u+c) for u in range(2) for c in range(2) if t>>(2*u+c)&1) for t in q['order']];assert O==[0]+expect+[0]
 assert S[0][1]>max(p[1] for p in S[1:]) and S[-1][1]<min(p[1] for p in S[:-1]);assert all(det(*t)<0 for t in itertools.combinations(S,3) if t[0][1]>t[1][1]>t[2][1]);assert chains(S,list(range(8)))[0]==3 and chains(S,sorted(range(8),key=lambda i:S[i][1]))[1]==3 and convex(S)<=6
 cnt[tuple(q['order'])]+=1;nassert+=56
assert set(cnt.values())=={10};print('PASS all20 exact physical middle order/sign patterns, actual h3 stocks',cnt,'GP triple tests',nassert)
