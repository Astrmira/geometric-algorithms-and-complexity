#!/usr/bin/env python3
"""Exterior ellipse cyclic search and optimal rim witnesses, exact rational."""
from fractions import Fraction as Q
from random import Random
from itertools import combinations
from functools import cmp_to_key
import json
R=Random(7723)
def cs(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def order(P):
 def half(p):return 0 if p[1]>0 or (not p[1] and p[0]>=0)else 1
 def cmp(a,b):
  if half(a)!=half(b):return half(a)-half(b)
  d=a[0]*b[1]-a[1]*b[0]
  return (d<0)-(d>0)
 return sorted(set(P),key=cmp_to_key(cmp))
def ds(a,b,K):return K*(a[0]-b[0])**2+(a[1]-b[1])**2
def search(P,t,K,seed,k,ids):
 n=len(P);cache={};calls=0
 def f(i):
  i%=n
  if i not in cache:cache[i]=ds(P[i],t,K)
  return cache[i]
 if n<=2:return sorted(range(n),key=lambda i:(f(i),ids[i]))[:k],len(cache)
 v=f(seed);a=(seed+1)%n;b=(seed-1)%n
 if f(a)<v or f(b)<v:
  sig=1 if f(a)<v else -1
  lo,hi=1,n # hi=n is seed, false sentinel
  while lo+1<hi:
   m=(lo+hi)//2
   if f(seed+sig*m)<v:lo=m
   else:hi=m
  last=lo;lo,hi=1,last
  while lo<hi:
   m=(lo+hi)//2
   if f(seed+sig*m)<=f(seed+sig*(m+1)):hi=m
   else:lo=m+1
  first=(seed+sig*lo)%n
 else:first=seed
 # exact stable ID tie between adjacent minima
 first=min([i for i in [first,(first-1)%n,(first+1)%n]if f(i)==f(first)],key=lambda i:ids[i])
 out=[first];L=(first-1)%n;U=(first+1)%n
 while len(out)<k:
  if L==U:out.append(L);break
  if (f(L),ids[L])<(f(U),ids[U]):out.append(L);L=(L-1)%n
  else:out.append(U);U=(U+1)%n
 assert len(set(out))==len(out)==k
 return out,len(cache)
def banks():
 records=[]
 for K in map(Q,["1","5/4","49/25","1999/1000","2"]):
  tests=rows=queries=reads=0;ratio=(0,1);ties=0;edges=0
  for N in range(1,80):
   P=order([cs(Q(R.randrange(-500,501),R.randrange(1,501)))for i in range(N)])
   n=len(P);ids=list(range(n));R.shuffle(ids)
   qlist=[(Q(0),Q(2)),(Q(2),Q(0)),(Q(0),Q(-1001,1000))]
   for j in range(4):
    u,v=cs(Q(R.randrange(-50,51),R.randrange(1,51)));r=1+Q(R.randrange(1,1000),R.randrange(1,1000));qlist.append((u*r,v*r))
   for t in qlist:
    assert t[0]**2+t[1]**2>1
    d=[ds(p,t,K)for p in P];ans=sorted(range(n),key=lambda i:(d[i],ids[i]))
    for i in range(n):
     if d[i]>d[ans[0]]:assert min(d[(i-1)%n],d[(i+1)%n])<d[i]
     rows+=1
    for _ in range(3):
     seed=R.randrange(n);k=R.randrange(1,n+1)
     got,rd=search(P,t,K,seed,k,ids);assert got==ans[:k]
     assert rd<=min(n,6+4*n.bit_length()+k)
     if ratio[0]*n<rd*ratio[1]:ratio=rd,n
     tests+=1;reads+=rd
    queries+=1;ties+=len(set(d))<n
   # Exact exterior top-two necessity certificate for every actual rim edge
   if n>=3:
    for i in range(n):
     j=(i+1)%n;p,q=P[i],P[j]
     dx=q[0]-p[0];dy=q[1]-p[1]
     # weighted actual outward normal ray represented in unit coordinates:
     # metric dot K*dx*n_x+dy*n_y=0; clockwise perp points exterior.
     v=(dy,-K*dx)
     T=Q(1)
     while True:
      r=(p[0]+T*v[0],p[1]+T*v[1])
      D=[ds(z,r,K)for z in P]
      if r[0]**2+r[1]**2>1 and D[i]<D[j]<min(D[l]for l in range(n)if l not in [i,j]):break
      T*=2
     edges+=1
  records.append(dict(K=str(K),queries=queries,searches=tests,greedyRows=rows,distanceReads=reads,tieQueries=ties,exteriorMandatoryRimEdges=edges))
 return records
def counter():
 out=[]
 for K in map(Q,["2000001/1000000","21/10","3","9"]):
  for targetRatio in [10,10000,1000000]:
   e=min((K-2)/4,Q(1,targetRatio))
   p=(Q(0),-1-e);q=(Q(0),Q(1));B=(Q(0),Q(-1))
   assert p[1]<-1 and (2+e)<K
   m=2
   while True:
    c,s=cs(Q(1,m));a=(s,c);b=(-s,c)
    if ds(a,p,K)>ds(q,p,K):break
    m*=2
   P=[q,b,B,a];D=[ds(z,p,K)for z in P]
   assert D[1]>D[0] and D[-1]>D[0] and D[2]==e**2
   assert D[0]>targetRatio**2*D[2]
   out.append(dict(K=str(K),requestedRatio=targetRatio,epsilon=str(e),angleDenominator=m,exactSinkRatio=str((2+e)/e)))
 return out
print(json.dumps(dict(banks=banks(),unboundedOutsideSink=counter()),sort_keys=True,indent=2))
