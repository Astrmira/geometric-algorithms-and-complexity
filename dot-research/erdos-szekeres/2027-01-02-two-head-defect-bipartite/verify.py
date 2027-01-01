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

def G(H,t):
 n=len(t);E=[0]*(n+1)
 for j in range(1,n+1):E[j]=max([H[0][j]-1]+[E[i]-t[i-1]+H[i][j]-1 for i in range(1,j)])
 return max(H[0][-1]-2,max(E[i]-t[i-1]+H[i][-1]-2 for i in range(1,n+1)))

from math import comb
def C(a,b):return 0 if a<0 or b<0 else comb(a+b,a)
stats=Counter();first_odd=None
def graph(P):
 H,A,B=fullrank(P);_,_,comp,X1,Y1,W1,X2,Y2,W2=scans(P)
 ME=[(i,j)for i,j in combinations(range(len(P)),2)if not comp(i,j)]
 S={i for i,j in ME};T={j for i,j in ME};I=set(range(len(P)))-S-T
 U=[];V=[];ah=[];bh=[]
 for i,(x,y)in enumerate(zip(W1,W2)):
  a=(x[:1]+y[:1]).count('1');b=(x[:1]+y[:1]).count('0');ah.append(a);bh.append(b)
  U.append({(k,j)for k,w in enumerate([x[1:],y[1:]])for j,c in enumerate(w)if c=='1'})
  V.append({(k,j)for k,w in enumerate([x[1:],y[1:]])for j,c in enumerate(w)if c=='0'})
  assert len(U[-1])+a==A[i]and len(V[-1])+b==B[i]
 E=[];D=[set()for i in P]
 for i,j in combinations(range(len(P)),2):
  if V[i]&U[j]:continue
  assert bh[i]>=1 and ah[j]>=1
  if bh[i]==ah[j]==1:D[i].add(j);D[j].add(i);E.append((i,j))
 return H,A,B,U,V,ah,bh,E,D,S,T,I,W1,W2
def color(D):
 col={}
 for i in range(len(D)):
  if i in col:continue
  col[i]=0;Q=[i]
  for u in Q:
   for v in D[u]:
    if v in col:
     if col[u]==col[v]:return None
    else:col[v]=1-col[u];Q.append(v)
 return col
def check(P):
 global first_odd
 P=sorted(P);n=len(P)
 if not gp([(F(0),F(0))]+P+[(F(1),F(0))]):return
 H,A,B=fullrank(P)
 if H[0][-1]>4:return
 H,A,B,U,V,ah,bh,E,D,S,T,I,W1,W2=graph(P)
 stats['stocks']+=1;stats['noncompatible_stocks']+=int(bool(S));stats['height2_isolate_stocks']+=int(not S&T and bool(I)and bool(S))
 stats['head_defect_edges']+=len(E);stats['max_n']=max(stats['max_n'],n)
 col=color(D)
 if col is None:
  stats['nonbipartite']+=1
  if first_odd is None:first_odd=[(str(x/y),str((1-x)/y))for x,y in P]
  return
 stats['bipartite']+=1
 for i in range(n):
  if bh[i]==2:V[i]|={(2,0),(2,1)}
  elif bh[i]==1:V[i].add((2,col[i]))
  if ah[i]==2:U[i]|={(2,0),(2,1)}
  elif ah[i]==1:U[i].add((2,1-col[i]))
  assert not U[i]&V[i] and len(U[i])==A[i]and len(V[i])==B[i]
 assert all(V[i]&U[j]for i,j in combinations(range(n),2))
 stats['directed_pairs']+=n*(n-1)//2
 if S and T and not S&T and I:
  # Standard one-tag no-spare fixed source/sink certificate.
  U0=[];V0=[]
  for i,(x,y)in enumerate(zip(W1,W2)):
   if i in S:x=x[1:]
   if i in T:y=y[1:]
   a={(k,j)for k,w in enumerate([x,y])for j,c in enumerate(w)if c=='1'}
   b={(k,j)for k,w in enumerate([x,y])for j,c in enumerate(w)if c=='0'}
   if i in S:b.add((2,0))
   if i in T:a.add((2,0))
   U0.append(a);V0.append(b)
  if any(not V0[i]&U0[j]for i,j in combinations(range(n),2)):stats['two_tag_beyond_fixed_one']+=1
 for a in range(max(A)+4):
  for b in range(max(B)+4):
   assert sum(C(a-x,b-y)for x,y in zip(A,B))<=C(a,b);stats['composition_controls']+=1
for n in range(3,11):
 for z in range(750):check(phys(zip(rng.sample(range(1,100),n),rng.sample(range(1,100),n))))
# Double-loss genuine eq n4 repaired by two tags.
P=phys([(35,42),(12,13),(79,79),(45,37)]);H,A,B,U,V,ah,bh,E,D,S,T,I,W1,W2=graph(P)
assert H[0][-1]==4 and [a+b-1 for a,b in zip(A,B)]==[1]*4
assert G(H,[1]*4)==2 and color(D)is not None
stats['explicit_eq_double_loss_repaired']=1
# Actual height-two odd triangle diagnostic.
P=phys([(37,28),(27,20),(93,45),(95,41),(59,22)]);H,A,B,U,V,ah,bh,E,D,S,T,I,W1,W2=graph(P)
assert H[0][-1]==4 and not S&T and all((i,j)in E for i,j in combinations([1,2,3],2)) and color(D)is None
aa=[a+2 for a in A];bb=[b+2 for b in B]
assert G(H,[a+b-1 for a,b in zip(aa,bb)])<=2
stats['explicit_odd_triangle']=1
# Tight odd triangle has legal equality prices despite restricted tag obstruction.
P=phys([(11,32),(29,82),(30,48),(98,49)]);H,A,B,U,V,ah,bh,E,D,S,T,I,W1,W2=graph(P)
assert H[0][-1]==4 and not S&T and all((i,j)in E for i,j in combinations([0,1,2],2)) and color(D)is None
assert [a+b-1 for a,b in zip(A,B)]==[1]*4 and G(H,[1]*4)==2
assert all(B[i]+A[j]>=H[i+1][j+1]for i,j in combinations(range(4),2))
stats['explicit_tight_odd_triangle']=1
print(json.dumps(dict(sorted(stats.items())),sort_keys=True,separators=(',',':')))
print(json.dumps({'first_random_odd':first_odd}))
