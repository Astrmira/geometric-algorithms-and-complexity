#!/usr/bin/env python3
"""Exact replay of single-discordant insertion saturation via four projective slice chains."""
from fractions import Fraction as F
from itertools import combinations
from random import Random
from collections import Counter
import json
rng=Random(230127)
def ori(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def gp(P):return len(set(x for x,y in P))==len(P)and all(ori(*q)for q in combinations(P,3))
def slope(a,b):return(b[1]-a[1])/(b[0]-a[0])
def rank(P):
 E=sorted((slope(P[i],P[j]),i,j)for i,j in combinations(range(len(P)),2));n=len(P)
 def run(E):
  R=[[-1]*n for _ in P]
  for i in range(n):R[i][i]=0
  for w,i,j in E:
   for h in range(i+1):
    if R[h][i]>=0:R[h][j]=max(R[h][j],R[h][i]+1)
  return R
 U=run(E);C=run(reversed(E));return [[a+b for a,b in zip(x,y)]for x,y in zip(U,C)]
def phys(rs):return sorted([(F(r,r+s),F(1,r+s))for r,s in rs])
def fullrank(P):
 H=rank([(F(0),F(0))]+P+[(F(1),F(0))])
 n=len(P);alpha=[H[0][i+1]-2 for i in range(n)];beta=[H[i+1][-1]-2 for i in range(n)]
 return H,alpha,beta
def scans(P):
 A=[(y/x,(1-x)/x)for x,y in P];B=[(y/(1-x),x/(1-x))for x,y in P];n=len(P)
 def comp(i,j):return(A[i][0]-A[j][0])*(B[i][0]-B[j][0])>0
 def scan(phase):
  X=[0]*n;Y=[0]*n;W=['']*n;S=B if phase==1 else A
  E=[]
  for i,j in combinations(range(n),2):
   if S[i][0]>S[j][0]:i,j=j,i
   m=slope(S[i],S[j])
   if m>0:E.append((m,i,j))
  for m,i,j in sorted(E,reverse=True):
   if phase==1:
    d=max(0,Y[j]+1-Y[i]);Y[i]+=d;W[i]+='0'*d
    if comp(i,j):
     d=max(0,X[i]+1-X[j]);X[j]+=d;W[j]+='1'*d
   else:
    d=max(0,X[j]+1-X[i]);X[i]+=d;W[i]+='1'*d
    if comp(i,j):
     d=max(0,Y[i]+1-Y[j]);Y[j]+=d;W[j]+='0'*d
  return X,Y,W
 X1,Y1,W1=scan(1);X2,Y2,W2=scan(2)
 return A,B,comp,X1,Y1,W1,X2,Y2,W2
def chain(A,B,cup):
 if cup:
  return [A]+[B[:p]+'0'+B[p+1:]for p in range(1,len(B))if B[p]=='1']+[B]
 return [A]+[A[:p]+'1'+A[p+1:]for p in range(len(A)-1,0,-1)if A[p]=='0']+[B]
def project(V,map_,first=None):
 J=[]
 for h,z in enumerate(V):
  i=first if h==0 and first is not None else map_(z)
  if not J or J[-1]!=i:J.append(i)
 return J
def strict(P,J,cup,sign=None):
 assert all(P[i][0]<P[j][0]for i,j in zip(J,J[1:]))
 S=[slope(P[i],P[j])for i,j in zip(J,J[1:])]
 assert all((x<y if cup else x>y)for x,y in zip(S,S[1:]))
 if sign is not None:assert all(sign*x>0 for x in S)

from itertools import product
from math import comb
def C(a,b):return 0 if a<0 or b<0 else comb(a+b,a)
def rs(x):return x[0]/x[1],(1-x[0])/x[1]
stats=Counter();sample=None
def check(P):
 global sample
 P=sorted(P);n=len(P)
 if not gp([(F(0),F(0))]+P+[(F(1),F(0))]):return
 H,A,B=fullrank(P);_,_,comp,X1,Y1,W1,X2,Y2,W2=scans(P)
 ME=[(i,j)for i,j in combinations(range(n),2)if not comp(i,j)]
 S={i for i,j in ME};T={j for i,j in ME};I=set(range(n))-S-T
 if S&T or not S or not I:return
 stats['height2_stocks']+=1
 K=[k for k in range(min(len(W1[i])for i in S))if all(W1[i][k]=='0'for i in S)]
 L=[l for l in range(min(len(W2[i])for i in T))if all(W2[i][l]=='1'for i in T)]
 assert 0 in K and 0 in L
 outer=any(not(rs(P[i])[0]>rs(P[j])[0]and rs(P[i])[1]>rs(P[j])[1])for i in I for j in S|T)
 first=False;later=False
 for k,l in product(K,L):
  opts=[]
  for i in range(n):
   if i in S:opts.append(['0'])
   elif i in T:opts.append(['1'])
   else:
    O=['-']
    if k<len(W1[i])and W1[i][k]=='0':O.append('0')
    if l<len(W2[i])and W2[i][l]=='1':O.append('1')
    opts.append(O)
  for tags in product(*opts):
   tagged={i for i,v in enumerate(tags)if v!='-'};untagged=set(range(n))-tagged
   if any(not(rs(P[i])[0]>rs(P[j])[0]and rs(P[i])[1]>rs(P[j])[1])for i in untagged for j in tagged):continue
   U=[];V=[]
   for i,c in enumerate(tags):
    W=[W1[i],W2[i]];a=set();b=set()
    if c=='0':assert W[0][k]=='0';W[0]=W[0][:k]+W[0][k+1:];b.add((2,0))
    elif c=='1':assert W[1][l]=='1';W[1]=W[1][:l]+W[1][l+1:];a.add((2,0))
    for phase,w in enumerate(W):
     for j,s in enumerate(w):(a if s=='1'else b).add((phase,j))
    assert not a&b and len(a)==A[i]and len(b)==B[i];U.append(a);V.append(b)
   assert all(V[i]&U[j]for i,j in combinations(range(n),2))
   stats['certificates']+=1;stats['directed_pairs']+=n*(n-1)//2
   if k==l==0:first=True
   else:later=True;stats['nonfirst_certificates']+=1
 if first or later:
  stats['certified_stocks']+=1;stats['outer_certified_stocks']+=int(outer);stats['first_stocks']+=int(first);stats['later_stocks']+=int(later)
  for a in range(max(A)+4):
   for b in range(max(B)+4):
    assert sum(C(a-x,b-y)for x,y in zip(A,B))<=C(a,b);stats['composition_controls']+=1
  if later and not first:
   stats['strict_nonfirst_advances']+=1
   if sample is None:sample=[(str(x/y),str((1-x)/y))for x,y in P]
for n in range(4,10):
 for z in range(1000):
  check(phys(zip(rng.sample(range(1,100),n),rng.sample(range(1,100),n))))
print(json.dumps(dict(sorted(stats.items())),sort_keys=True,separators=(',',':')))
print(json.dumps({'strict_nonfirst_example':sample}))
