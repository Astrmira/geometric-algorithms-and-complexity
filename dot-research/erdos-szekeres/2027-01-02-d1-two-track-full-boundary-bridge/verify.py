#!/usr/bin/env python3
from itertools import combinations_with_replacement
checks=0;total=0;cases=0
def ck(x):
 global checks
 assert x;checks+=1
def ideal(rows):return {(u,c+1) for c,w in enumerate(rows) for u in range(1,w+1)}
def transpose(S):return {(c,u) for u,c in S}
def check(a,b):
 global total,cases
 cases+=1;n=0
 for d0 in combinations_with_replacement(range(a),b-1):
  d=tuple(reversed(d0));D=ideal(d);e=tuple(sum((u,c) in D for c in range(1,b)) for u in range(1,a))
  h=(a,)+tuple(x+1 for x in d[:-1]) if b>1 else ()
  k=(b,)+tuple(x+1 for x in e[:-1]) if a>1 else ()
  A=ideal(h);B=transpose(ideal(k));ck(len(h)==b-1 and len(k)==a-1)
  J=[ideal(h[:j]+d[j:]) for j in range(b)];K=[transpose(ideal(k[:i]+e[i:])) for i in range(a)]
  ck(J[0]==D and J[-1]==A and K[0]==D and K[-1]==B)
  for j in range(1,b):ck(J[j-1]<J[j])
  for i in range(1,a):ck(K[i-1]<K[i])
  for j in range(2,b):ck(max(u for u,c in J[j]-J[j-1])<=min(u for u,c in J[j-1]-J[j-2]))
  for i in range(2,a):ck(max(c for u,c in K[i]-K[i-1])<=min(c for u,c in K[i-1]-K[i-2]))
  ck({p for p in A if p[0]<a}=={p for p in B if p[1]<b})
  ck(all(u==a for u,c in A-B));ck(all(c==b for u,c in B-A))
  if a>1:
   ck(all(c<=min(b-1,e[-1]+1) for u,c in A-B));ck(min(c for u,c in K[-1]-K[-2])>=e[-1]+1)
  if b>1:
   ck(all(u<=min(a-1,d[-1]+1) for u,c in B-A));ck(min(u for u,c in J[-1]-J[-2])>=d[-1]+1)
  if a>1 and b>1:ck(A!=B and A!=D and B!=D)
  n+=1;total+=1
 return n
for a in range(1,9):
 for b in range(1,9):print(a,b,check(a,b))
print('EXACT PASS',cases,total,checks)
