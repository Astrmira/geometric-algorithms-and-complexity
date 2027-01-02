#!/usr/bin/env python3
"""Exact ordinary cup-cap extremal stock and induced rank witness minima."""
import itertools,functools,collections,math,json,hashlib,pathlib

def F(a,b):
 if not a or not b:return [(0,0)]
 L=F(a-1,b);R=F(a,b-1);dx=L[-1][0]+1;X=dx+R[-1][0]+1;dy=L[-1][1]+X*(max(L[-1][1],R[-1][1])+1)+1
 return L+[(x+dx,y+dy) for x,y in R]
def check(a,b,exhaust):
 P=F(a,b);n=len(P);assert n==math.comb(a+b,a) and all(P[i][0]<P[i+1][0] and P[i][1]<P[i+1][1] for i in range(n-1));X={};Y={};T=[set() for _ in P]
 @functools.cache
 def det(i,j,k):p,q,r=P[i],P[j],P[k];return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])
 assert all(det(*q) for q in itertools.combinations(range(n),3))
 for j in reversed(range(n)):
  for i in range(j):
   u=X[i,j]=max([1]+[1+X[j,k] for k in range(j+1,n) if det(i,j,k)>0]);c=Y[i,j]=max([1]+[1+Y[j,k] for k in range(j+1,n) if det(i,j,k)<0]);T[i].update(itertools.product(range(1,u+1),range(1,c+1)))
 assert max([0]+list(X.values()))==a and max([0]+list(Y.values()))==b and len({frozenset(t) for t in T})==n
 @functools.cache
 def paths(i,j,l,sg):
  if l==1:return {1<<j}
  return {z|(1<<j) for k in range(j+1,n) if det(i,j,k)*sg>0 and (X if sg==1 else Y)[j,k]>=l-1 for z in paths(j,k,l-1,sg)}
 hist=collections.Counter();mx=0;checked=0;profile=[];witness_union_pairs=0
 for i in range(n):
  M=sorted((u,c) for u,c in T[i] if not any((u,c)!=(v,d) and u<=v and c<=d for v,d in T[i]));r=max([0]+[u for u,c in M]);k=len(M);want=1+r-k+sum(c for u,c in M)
  if exhaust:
   A=[]
   for u,c in M:
    Z={s|t for j in range(i+1,n) if (X[i,j],Y[i,j])==(u,c) for s in paths(i,j,u,1) for t in paths(i,j,c,-1)};assert Z;A.append(Z);witness_union_pairs+=len(Z)
   S={0}
   for Z in A:
    Q={s|z for s in S for z in Z};S=[]
    for q in sorted(Q,key=lambda q:q.bit_count()):
     if not any(r&q==r for r in S):S.append(q)
   m=1+min(s.bit_count() for s in S);assert m==want;checked+=1
  hist[want]+=1;mx=max(mx,want);profile.append(dict(p=i,corners=M,witness=want))
 k=min(a,b);assert mx==1+a-k+k*b-k*(k-1)//2
 return dict(a=a,b=b,n=n,max_witness=mx,hist=dict(hist),exhaustive_marked=checked,distinct_witness_pair_masks=witness_union_pairs,profile=profile,P=[[str(x),str(y)] for x,y in P])
R=[]
for a in range(1,5):
 for b in range(1,5):R.append(check(a,b,a+b<=6))
for a,b in ((5,1),(1,5),(5,2),(2,5),(5,3),(3,5),(5,4),(4,5)):R.append(check(a,b,a+b<=6))
raw=json.dumps(R,separators=(',',':')).encode();pathlib.Path('classical-rank-witness-stocks.json').write_bytes(raw);print(json.dumps(dict(stocks=len(R),points=sum(r['n'] for r in R),exhaustive_marked=sum(r['exhaustive_marked'] for r in R),witness_pair_masks=sum(r['distinct_witness_pair_masks'] for r in R),maxima={f"{r['a']},{r['b']}":r['max_witness'] for r in R},stock_sha=hashlib.sha256(raw).hexdigest()),sort_keys=True))
