#!/usr/bin/env python3
"""Exact seven-site counterexample: optimal graph buys only admissible chords but crosses."""
from itertools import combinations
from math import isqrt
from fractions import Fraction
import json
P=[(-877,982),(-956,-478),(-820,-904),(227,-398),(897,-58),(855,754),(-81,903)]
def ds(a,b):return sum((x-y)**2 for x,y in zip(a,b))
def ori(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def edge(i,j):return min(i,j),max(i,j)
def cross(e,f):i,j=e;k,l=f;return len({i,j,k,l})==4 and ((i<k<j)!=(i<l<j))
n=len(P);E=list(combinations(range(n),2));D=[[ds(a,b)for b in P]for a in P]
assert all(ori(P[i],P[j],P[k])>0 for i,j,k in combinations(range(n),3))
assert len({D[i][j]for i,j in E})==len(E)
F=set()
for i in range(n):
 j=min([j for j in range(n)if j!=i],key=lambda j:D[i][j]);F.add(edge(i,j))
assert F=={(0,6),(1,2),(3,4),(4,5)} and all((j-i)%n in (1,n-1)for i,j in F)
def admiss(i,j):
 A=list(range(i+1,j));B=list(range(j+1,n))+list(range(i))
 return all(min(D[i][t],D[j][t])<D[s][t]for S,T in [(A,B),(B,A)]for s in S for t in T)
adm={e for e in E if admiss(*e)}
assert set(E)-adm=={(0,2),(1,4),(2,4)}
E0=[e for e in E if e not in F];un=[]
for i in range(n):
 for j in range(n):
  if i==j or any(edge(i,h)in F and D[h][j]<D[i][j] for h in range(n)if h!=i):continue
  M=sum(1<<k for k,e in enumerate(E0)if i in e and D[e[0] if e[1]==i else e[1]][j]<D[i][j])
  un.append((i,j,M))
rows=[]
for M in sorted(set(u[2]for u in un),key=int.bit_count):
 if not any(M&Q==Q for Q in rows):rows.append(M)
M0=10**12;w=[]
for i,j in E0:
 a=isqrt(D[i][j]*M0*M0);w.append((a,a+(a*a!=D[i][j]*M0*M0)))
best=[None,None];second=[None,None];counts=[0,0]
for mask in range(1<<len(E0)):
 if not all(mask&M for M in rows):continue
 Q=[E0[k]for k in range(len(E0))if mask>>k&1]
 lo=sum(w[k][0]for k in range(len(E0))if mask>>k&1)
 hi=sum(w[k][1]for k in range(len(E0))if mask>>k&1)
 plane=not any(cross(e,f)for e,f in combinations(Q+list(F),2))
 for i in ([0,1]if plane else [0]):
  counts[i]+=1;z=(lo,hi,Q)
  if best[i] is None or lo<best[i][0]:second[i]=best[i];best[i]=z
  elif second[i]is None or lo<second[i][0]:second[i]=z
assert best[0][2]==[(0,3),(1,6),(2,3),(5,6)] and best[1][2]==[(0,1),(1,3),(2,3),(3,5),(5,6)]
for i in [0,1]:assert best[i][1]<second[i][0]
assert best[0][1]<best[1][0]
assert all(e in adm for e in best[0][2]+list(F))
assert cross((0,3),(1,6))
def outlines(G):
 return [[str(i)+str(j),[h for h in range(n)if h!=i and edge(i,h)in G and D[h][j]<D[i][j]]]for i in range(n)for j in range(n)if i!=j]
for i in [0,1]:assert all(a[1]for a in outlines(F|set(best[i][2])))
out=dict(points=P,forced=sorted(F),nonadmissible=sorted(set(E)-adm),minimalRows=[[E0[k]for k in range(len(E0))if M>>k&1]for M in rows],allMasks=1<<len(E0),feasible=counts,best=best,second=second,scale=M0,ratioLower=str(Fraction(best[1][0],best[0][1])),ratioUpper=str(Fraction(best[1][1],best[0][0])))
print(json.dumps(out,sort_keys=True,indent=2))
