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
stats=Counter()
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
 P=sorted(P);n=len(P)
 if not gp([(F(0),F(0))]+P+[(F(1),F(0))]):return
 H,A,B=fullrank(P)
 if H[0][-1]>4:return
 H,A,B,U,V,ah,bh,E,D,S,T,I,W1,W2=graph(P)
 _,_,comp,*_=scans(P);ME=[(i,j)for i,j in combinations(range(n),2)if not comp(i,j)]
 rank=[1]*n
 for i,j in ME:rank[j]=max(rank[j],rank[i]+1)
 h=max(rank);base=[]
 for i,(x,y)in enumerate(zip(W1,W2)):
  p=[k for k,w in enumerate([x,y])if w.startswith('0')]
  q=[k for k,w in enumerate([x,y])if w.startswith('1')]
  c=(p[0]if len(p)==1 else 1-q[0]if len(q)==1 else 0)
  if len(p)==len(q)==1:assert c==1-q[0]
  base.append(c)
 for i,j in E:
  if comp(i,j):assert base[i]!=base[j]
  else:assert base[i]==base[j]==0 and rank[i]<rank[j]
 colors=[h+1 if base[i] else rank[i]for i in range(n)]
 assert all(colors[i]!=colors[j]for i,j in E)
 stats['stocks']+=1;stats['max_height']=max(stats['max_height'],h);stats['chromatic_edge_controls']+=len(E)
 Q={i for i in range(n)if base[i]and ah[i]<=1 and bh[i]<=1};P0=set(range(n))-Q
 EE=[(i,j)for i,j in combinations(range(n),2)if not V[i]&U[j]]
 assert all(not(i in Q and j in Q)for i,j in EE)
 ap=[set()for i in range(n)];bp=[set()for i in range(n)]
 F0=[]
 for i,j in EE:
  if i in P0 and j in Q:bp[i].add((2,0));ap[j].add((2,0))
  elif i in Q and j in P0:bp[i].add((2,1));ap[j].add((2,1))
  else:F0.append((i,j))
 for z in range(3):
  aa=[a+rng.randrange(3)for a in A];bb=[max([B[i],2-aa[i]]+[H[i+1][j+1]-aa[j]for j in range(i+1,n)])for i in range(n)]
  a=[aa[i]-len(U[i])-len(ap[i])for i in range(n)];b=[bb[i]-len(V[i])-len(bp[i])for i in range(n)]
  stats['tables']+=1
  if min(a+b)<0 or any(b[i]<1 or a[j]<1 for i,j in F0):stats['capacity_reject']+=1;continue
  edges=[(i,j,a[j]+b[i]-1)for i,j in F0]+[(j,i,-1)for i,j in F0]
  R=[0]*n
  for t in range(n):
   change=False
   for i,j,w in edges:
    if R[j]>R[i]+w:R[j]=R[i]+w;change=True
   if not change:break
  if change:stats['cycle_reject']+=1;continue
  assert all(1<=R[j]-R[i]<=a[j]+b[i]-1 for i,j in F0)
  A2=[];B2=[]
  for i in range(n):
   x=U[i]|ap[i];y=V[i]|bp[i]
   if i in P0:
    x|={(3,k)for k in range(R[i]-a[i],R[i])};y|={(3,k)for k in range(R[i],R[i]+b[i])}
   assert not x&y and len(x)<=aa[i]and len(y)<=bb[i];A2.append(x);B2.append(y)
  assert all(B2[i]&A2[j]for i,j in combinations(range(n),2))
  stats['interval_certified']+=1;stats['beyond_two_head_bipartite']+=int(color(D)is None);stats['internal_defect_edges']+=len(F0);stats['directed_pairs']+=n*(n-1)//2
  for x in range(max(aa)+3):
   for y in range(max(bb)+3):
    assert sum(C(x-a0,y-b0)for a0,b0 in zip(aa,bb))<=C(x,y);stats['composition_controls']+=1
for n in range(3,10):
 for z in range(400):check(phys(zip(rng.sample(range(1,100),n),rng.sample(range(1,100),n))))
print(json.dumps(dict(sorted(stats.items())),sort_keys=True,separators=(',',':')))
