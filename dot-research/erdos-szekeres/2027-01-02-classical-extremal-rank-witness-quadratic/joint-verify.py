#!/usr/bin/env python3
"""Exact ordinary cup-cap extremal stock and induced rank witness minima."""
import itertools,functools,collections,math,json,hashlib,pathlib

def F(a,b):
 if not a or not b:return [(0,0)]
 L=F(a-1,b);R=F(a,b-1);dx=L[-1][0]+1;X=dx+R[-1][0]+1;dy=L[-1][1]+X*(max(L[-1][1],R[-1][1])+1)+1
 return L+[(x+dx,y+dy) for x,y in R]
def check(P,a,b,exhaust):
 n=len(P);assert n==math.comb(a+b,a) and all(P[i][0]<P[i+1][0] and P[i][1]<P[i+1][1] for i in range(n-1));X={};Y={};T=[set() for _ in P]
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
R=[];J=[];points=0;mark=0;masks=0
for a,b in itertools.product(range(1,5),repeat=2):
 P=F(a,b);Q=[(-x,-y) for x,y in P[::-1]];ex=a+b<=6;X=check(P,a,b,ex);Y=check(Q,b,a,ex);n=len(P);mx=0
 for i in range(n):
  T=set().union(*(set(itertools.product(range(1,u+1),range(1,c+1))) for u,c in X['profile'][i]['corners'])) if X['profile'][i]['corners'] else set()
  I=set().union(*(set(itertools.product(range(1,c+1),range(1,u+1))) for u,c in Y['profile'][n-1-i]['corners'])) if Y['profile'][n-1-i]['corners'] else set()
  assert T==set(itertools.product(range(1,a+1),range(1,b+1)))-{(a+1-u,b+1-c) for u,c in I}
  j=X['profile'][i]['witness']+Y['profile'][n-1-i]['witness']-1;mx=max(mx,j)
  J.append(dict(a=a,b=b,p=i,out=X['profile'][i]['witness'],inc=Y['profile'][n-1-i]['witness'],joint=j))
 assert mx==a*b+1;points+=n;mark+=X['exhaustive_marked']+Y['exhaustive_marked'];masks+=X['distinct_witness_pair_masks']+Y['distinct_witness_pair_masks'];R.append(dict(a=a,b=b,n=n,max_joint=mx))
raw=json.dumps(J,separators=(',',':')).encode();pathlib.Path('classical-joint-rank-witness-profiles.json').write_bytes(raw);print(json.dumps(dict(stocks=len(R),points=points,exhaustive_direction_marked=mark,witness_pair_masks=masks,results=R,profiles_sha=hashlib.sha256(raw).hexdigest()),sort_keys=True))
