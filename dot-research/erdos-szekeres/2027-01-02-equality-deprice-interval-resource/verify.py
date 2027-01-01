#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
from random import Random
from collections import Counter
import json
rng=Random(480513)
def area(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def rank(P):
 n=len(P);SL={(i,j):F(P[j][1]-P[i][1],P[j][0]-P[i][0])for i,j in combinations(range(n),2)}
 U=[[0]*n for _ in P];C=[[0]*n for _ in P]
 for k in range(2,n+1):
  for J in combinations(range(n),k):
   S=[SL[i,j]for i,j in zip(J,J[1:])]
   if all(x<y for x,y in zip(S,S[1:])):U[J[0]][J[-1]]=k-1
   if all(x>y for x,y in zip(S,S[1:])):C[J[0]][J[-1]]=k-1
 return U,C,[max(U[i][j]for i in range(j+1))for j in range(n)],[max(row)for row in C]
def solve(R,t):
 U,C,u,v=R;E=[];D=0;n=len(t)
 for j in range(n):
  E.append(max([u[j]]+[E[i]-t[i]+U[i][j]+C[i][j]-1 for i in range(j)]));D=max(D,E[j]-t[j]+v[j])
 return D,E
def hall(I,T,L):
 scale=1<<T;atoms=[]
 for i,(a,b)in enumerate(I):
  ell=b-a
  for mask in range(1,1<<ell):atoms.append((tuple(a+r for r in range(ell)if mask>>r&1),1<<(T-ell)))
 n=len(atoms);S=n+L;Z=S+1;G=[[]for _ in range(Z+1)];inf=1+L*scale
 def edge(i,j,c):
  G[i].append([j,c,len(G[j])]);G[j].append([i,0,len(G[i])-1])
 for i,(A,w)in enumerate(atoms):
  edge(S,i,w)
  for r in A:edge(i,n+r,inf)
 for r in range(L):edge(n+r,Z,scale)
 flow=0
 while 1:
  par=[None]*len(G);par[S]=(-1,-1);Q=[S]
  for i in Q:
   for z,(j,c,k)in enumerate(G[i]):
    if c>0 and par[j]is None:par[j]=(i,z);Q.append(j)
   if par[Z]is not None:break
  if par[Z]is None:break
  k=Z;d=inf
  while k!=S:
   i,z=par[k];d=min(d,G[i][z][1]);k=i
  k=Z
  while k!=S:
   i,z=par[k];e=G[i][z];e[1]-=d;G[k][e[2]][1]+=d;k=i
  flow+=d
 assert flow==L*scale
 return n,flow
def control(P,t,stats):
 U,C,u,v=R=rank(P);D,E=solve(R,t);n=len(P);T=max(t);w=[F(1,1<<x)for x in t]
 if sum(w)!=D+1:return None
 L=n-1-D;Fv=[D+t[i]-E[i]for i in range(n)];I=[(i-E[i],i-E[i]+t[i])for i in range(n)]
 assert E[0]==0 and I[-1][1]>=L and all(I[i+1][0]<=I[i][1]for i in range(n-1))
 for i,x in enumerate(t):
  if x:
   assert 0<=I[i][0]<I[i][1]<=L
   # Independent suffix maximum as scan in reverse x order (same H).
   B=[None]*n
   for h in reversed(range(n)):B[h]=max([v[h]]+[B[j]-t[j]+U[h][j]+C[h][j]-1 for j in range(h+1,n)])
   assert Fv[i]==B[i]
  else:assert I[i][0]==I[i][1]
 atoms,flow=hall(I,T,L);stats['hall_atoms']+=atoms;stats['hall_microflow']+=flow
 G=[];tight=[]
 for mask in range(1<<L):
  tt=[t[i]-sum(mask>>r&1 for r in range(*I[i]))for i in range(n)]
  g=sum(F(1,1<<x)-y for x,y in zip(tt,w));assert g<=mask.bit_count()
  dv,_=solve(R,tt);assert dv<=D+mask.bit_count()
  if g==mask.bit_count():tight.append(mask)
  G.append(g);stats['layer_subsets']+=1
 assert G[-1]==L
 layer=[G[1<<r]for r in range(L)];assert all(x>0 for x in layer)
 if all(ti<=1 for ti in t):assert all(x==1 for x in layer);stats['binary_equalities']+=1
 reach=[0]*n
 for i in reversed(range(n)):
  for j in range(i+1,n):
   sig=E[j]-E[i]+t[i]-U[i][j]-C[i][j]+1;assert sig>=0
   assert sig==j-i-U[i][j]-C[i][j]+1+I[i][1]-I[j][0]
   if sig==0:reach[i]|=1<<j|reach[j]
 # Enumerate all positive antichains, exact maximum weight; finite diagnostic only.
 A=[i for i,x in enumerate(t)if x];width=F(0);best=None
 for mask in range(1<<len(A)):
  J=[A[h]for h in range(len(A))if mask>>h&1]
  if any(reach[i]>>j&1 for i,j in combinations(J,2)):continue
  s=sum(w[i]for i in J);assert s<=1
  if s>width:width=s;best=J
 stats['bank_D_'+str(D)]+=1;stats['banks']+=1;stats['zero_price_outside_interval']+=sum(t[i]==0 and I[i][0]>L for i in range(n))
 return {'E':E,'F':Fv,'D':D,'I':I,'layer':[str(x)for x in layer],'tight_masks':tight,'width':str(width),'antichain':best}
stats=Counter();P=[[0,0],[1,4],[2,5],[3,5],[4,32],[5,32],[6,33],[7,256]];assert all(area(*J)for J in combinations(P,3));ex=control(P,[2]*8,stats)
assert ex['layer']==['1/2','3/4','3/4','3/4','3/4','1/2']and ex['tight_masks']==[0,12,14,15,28,30,31,60,62,63]
assert ex['width']=='1'and ex['antichain']==[0,1,2,4]
for n in range(1,11):
 got=0
 for z in range(1000):
  while True:
   Q=[[i,rng.randrange(-1000,1001)]for i in range(n)]
   if all(area(*J)for J in combinations(Q,3)):break
  R=rank(Q)
  Ts=[[0]*n]if z==0 else []
  Ts.extend([[rng.randrange(4)for i in range(n)]for _ in range(30)])
  Ts.append([R[2][i]+R[3][i]for i in range(n)])
  for t in Ts:
   if max(t)>4:continue
   D,E=solve(R,t)
   if sum(F(1,1<<x)for x in t)!=D+1:continue
   control(Q,t,stats);got+=1
   if got>=30:break
  if got>=30:break
print(json.dumps({'actual_example':ex,'controls':dict(sorted(stats.items()))},sort_keys=True,separators=(',',':')))
