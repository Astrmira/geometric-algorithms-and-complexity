#!/usr/bin/env python3
from itertools import combinations,product
from functools import lru_cache
from fractions import Fraction
from math import comb
import json
def orient(a,b,c):return (b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])
def rank(P,kind=0):
 n=len(P);U=[[0]*n for _ in P];V=[[0]*n for _ in P]
 O={(i,j,k):orient(P[i],P[j],P[k]) for i,j,k in combinations(range(n),3)}
 assert all(O.values())
 def edge(i,j):return kind==0 or ((P[j][1]>P[i][1]) if kind==1 else (P[j][1]<P[i][1]))
 for s in range(n):
  a=[[0]*n for _ in P];b=[[0]*n for _ in P]
  for j in range(s+1,n):
   if edge(s,j):a[s][j]=b[s][j]=U[s][j]=V[s][j]=1
  for i in range(s+1,n):
   for j in range(i+1,n):
    if not edge(i,j):continue
    a[i][j]=max([0]+[a[k][i]+1 for k in range(s,i) if a[k][i] and O[k,i,j]>0])
    b[i][j]=max([0]+[b[k][i]+1 for k in range(s,i) if b[k][i] and O[k,i,j]<0])
    U[s][j]=max(U[s][j],a[i][j]);V[s][j]=max(V[s][j],b[i][j])
 return U,V
def maxr(M):return max(map(max,M),default=0)
def maxh(U,V):return max([1]+[U[i][j]+V[i][j] for i,j in combinations(range(len(U)),2)])

from random import Random
def longest_in(P,B=False):
 n=len(P);U=[[0]*n for _ in P];V=[[0]*n for _ in P]
 for j in range(n):
  for i in range(j):
   if B and P[i][1]>=P[j][1]:continue
   U[i][j]=max([1]+[U[k][i]+1 for k in range(i) if U[k][i] and orient(P[k],P[i],P[j])>0])
   V[i][j]=max([1]+[V[k][i]+1 for k in range(i) if V[k][i] and orient(P[k],P[i],P[j])<0])
 return U,V
def prepend(P,low):
 X=min(x for x,y in P)-1;Y=min(y for x,y in P)-1
 S=[Fraction(t[1]-p[1],t[0]-p[0]) for p,t in combinations(P,2) if p[1]<t[1]]
 if low:
  d=1
  while any(Fraction(y-Y,x-(X-d))>=min(S) for x,y in P):d*=2
  X-=d
 else:
  d=1
  while any(Fraction(y-(Y-d),x-X)<=max(S) for x,y in P):d*=2
  Y-=d
 return [(X,Y)]+P
def check(P,a,b):
 n=len(P);p=n-2;q=n-1;r=n-3
 assert [(i,j) for i,j in combinations(range(n),2) if P[i][1]>P[j][1]]==[(p,q)]
 U,V=rank(P);Y,_=rank(sorted((-y,x) for x,y in P));N,_=rank(P,-1)
 assert maxr(U)==a and maxr(V)==b+1 and maxr(Y)==b and maxr(N)==1 and maxh(U,V)<=a+b
 A,B=longest_in(P,True)
 assert A[r][p]==A[r][q]==a and B[r][p]==B[r][q]==b
 return maxh(U,V)
P=[(0,0),(3,2),(4,6),(6,12),(7,11)]
assert [orient(*T) for T in combinations(P,3)]==[10,24,19,12,2,-18,-2,-7,-13,-8]
assert check(P,2,2)==4
stats={'dimension_pairs':0,'physical_points':0,'fixed_endpoint_pairs':0,'recolorings':0,'random_stocks':0}
rng=Random(812381)
samples=[]
for a in range(2,9):
 for b in range(2,9):
  for attempt in range(3):
   Q=P[:];W=[True]*(a-2)+[False]*(b-2);rng.shuffle(W)
   for w in W:Q=prepend(Q,w)
   h=check(Q,a,b)
   assert len(Q)==a+b+1
   stats['dimension_pairs']+=1;stats['physical_points']+=len(Q);stats['fixed_endpoint_pairs']+=comb(len(Q),2)
   if attempt==0 and a==b:samples.append([a,b,h,max(abs(v) for pt in Q for v in pt)])
# independent arbitary recoloring criterion via exhaustive choices of terminal triple colors.
def abstract(P,ending,a,b,F):
 n=len(P);Q=P[:-2]+list(ending)
 U=[[0]*n for _ in Q];V=[[0]*n for _ in Q]
 for j in range(n):
  for i in range(j):
   def cup(k):
    if i==n-2 and j==n-1:return F[k]
    return orient(Q[k],Q[i],Q[j])>0
   U[i][j]=max([1]+[U[k][i]+1 for k in range(i) if cup(k)])
   V[i][j]=max([1]+[V[k][i]+1 for k in range(i) if not cup(k)])
 return maxr(U)<=a and maxr(V)<=b
for t in range(480):
 n=rng.randrange(4,10);X=sorted(rng.sample(range(100000),n));Y=sorted(rng.sample(range(100000),n));Y[-2],Y[-1]=Y[-1],Y[-2]
 Q=list(zip(X,Y))
 if any(not orient(*T) for T in combinations(Q,3)):continue
 U,V=longest_in(Q);a=maxr(U);Y0,_=rank(sorted((-y,x) for x,y in Q));b=maxr(Y0)
 A,B=longest_in(Q,True)
 for k in [n-2,n-1]:
  e=not any(A[i][k]==a and B[i][k]==b for i in range(n-2))
  g=0
  E=(Q[k],Q[2*n-3-k])
  for F in product([False,True],repeat=n-2):
   g+=abstract(Q,E,a,b,F);stats['recolorings']+=1
  assert bool(g)==e
 stats['random_stocks']+=1
print(json.dumps({'counter':{'P':P,'a':2,'b':2,'chi':4,'both_edges':[2,2]},'controls':stats,'samples':samples},sort_keys=True,separators=(',',':')))
