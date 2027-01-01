#!/usr/bin/env python3
"""Exact Laurent polynomial and rational A3 greedy admissible-chain controls."""
from fractions import Fraction as Q
from functools import cmp_to_key
from itertools import combinations
from math import lcm
import json
# A polynomial may have negative integer exponents, to represent remote t.
def P(c=0,k=0):return {k:Q(c)} if c else {}
def add(a,b):
 c=dict(a)
 for k,v in b.items():c[k]=c.get(k,Q(0))+v
 return {k:v for k,v in c.items()if v}
def neg(a):return {k:-v for k,v in a.items()}
def sub(a,b):return add(a,neg(b))
def mul(a,b):
 c={}
 for k,u in a.items():
  for l,v in b.items():c[k+l]=c.get(k+l,Q(0))+u*v
 return {k:v for k,v in c.items()if v}
def sg(a):return 0 if not a else (1 if a[min(a)]>0 else -1)
def cmp(a,b):return sg(sub(a,b))
def ev(a,e):return sum(v*e**k for k,v in a.items())
def dotp(a,b):return add(mul(a[0],b[0]),mul(a[1],b[1]))
def subp(a,b):return tuple(sub(x,y)for x,y in zip(a,b))
def ori(a,b,c):
 u,v=subp(b,a),subp(c,a);return sub(mul(u[0],v[1]),mul(u[1],v[0]))
def ds(a,b):
 v=subp(a,b);return dotp(v,v)
e=P(1,1);a=add(P(1),P(Q(1,2),1))
Y=[P(0),P(1),add(P(1),e),add(P(2),P(-3,1)),add(P(3),P(-5,1)),add(P(4),P(-6,1))]
Z=[(mul(P(1,3),mul(y,sub(a,y))),y)for y in Y]+[(P(-1,-6),P(0))]
N=len(Z);E=list(combinations(range(N),2));T=6
F={(i,i+1)for i in range(6)};expected=F|{(1,3),(1,4),(1,5),(0,5),(0,6)}
def edge(i,j):return min(i,j),max(i,j)
def cross(ab,cd):
 i,j=ab;k,l=cd
 return len({i,j,k,l})==4 and ((i<k<j)!=(i<l<j))
def inspect(D,cmp,order):
 def short(i,j,t):return cmp(D[i][t],D[j][t])<0
 def admiss(i,j):
  A=list(range(i+1,j));B=list(range(j+1,N))+list(range(i))
  return all(short(i,x,t)or short(j,x,t) for S,U in[(A,B),(B,A)]for x in S for t in U)
 adm={ab for ab in E if admiss(*ab)}
 assert all(ab in adm for ab in E if ab[1]!=T)
 H=set()
 for ab in order:
  if ab in adm and not any(cross(ab,cd)for cd in H):H.add(ab)
 assert H==expected
 assert not any(cross(ab,cd)for ab,cd in combinations(H,2))
 forced=set()
 for i in range(N):
  candidates=[j for j in range(N)if j!=i]
  j=min(candidates,key=cmp_to_key(lambda j,k:cmp(D[i][j],D[i][k])))
  assert all(cmp(D[i][j],D[i][k])<0 for k in candidates if k!=j)
  forced.add(edge(i,j))
 assert forced==F
 def fail(G):
  return [(s,t)for s in range(N)for t in range(N)if s!=t and not any(edge(s,j)in G and short(j,s,t)for j in range(N)if j!=s)]
 assert fail(F)==[(0,T)]
 assert all(not fail(G)for G in [H,F|{(0,2)},F|{(0,5)}])
 assert not any(cross(ab,cd)for ab,cd in combinations(F|{(0,2)},2))
 assert {(0,j)for j in range(1,N)if short(j,0,T)}=={(0,j)for j in range(2,N)}
 assert min([j for j in range(1,N)if short(j,0,T)],key=cmp_to_key(lambda j,k:cmp(D[0][j],D[0][k])))==2
 assert min([j for j in range(1,N)if short(j,0,T)and (0,j)in H],key=cmp_to_key(lambda j,k:cmp(D[0][j],D[0][k])))==5
 rng={ab for ab in E if not any(short(w,ab[1],ab[0])and short(w,ab[0],ab[1])for w in range(N)if w not in ab)}
 assert rng<=H
 # Independent per-row exact admissibility and greedy blocker order.
 blockers={str(ab):[list(cd)for cd in order if cd in H and cross(ab,cd)and cmp(D[cd[0]][cd[1]],D[ab[0]][ab[1]])<0]for ab in E if ab in adm-H}
 assert all(blockers.values())
 return dict(admissible=len(adm),forced=sorted(F),greedy=sorted(H),rng=sorted(rng),unpaid=fail(F),blocked=blockers)
D=[[ds(x,y)for y in Z]for x in Z]
order=sorted(E,key=cmp_to_key(lambda ab,cd:cmp(D[ab[0]][ab[1]],D[cd[0]][cd[1]])))
assert all(cmp(D[ab[0]][ab[1]],D[cd[0]][cd[1]])<0 for ab,cd in zip(order,order[1:]))
assert all(sg(ori(Z[i],Z[j],Z[k]))>0 for i,j,k in combinations(range(N),3))
report=inspect(D,cmp,order)
def numeric(K):
 q=Q(1,K);P0=[tuple(ev(x,q)for x in z)for z in Z]
 L=lcm(*(x.denominator for v in P0 for x in v));X=[tuple(int(x*L)for x in v)for v in P0]
 def d(x,y):return sum((a-b)**2 for a,b in zip(x,y))
 def det(x,y,z):return (y[0]-x[0])*(z[1]-x[1])-(y[1]-x[1])*(z[0]-x[0])
 A=[[d(x,y)for y in X]for x in X]
 O=sorted(E,key=lambda ab:A[ab[0]][ab[1]])
 assert O==order and len({A[i][j]for i,j in E})==len(E)
 assert all(det(X[i],X[j],X[k])>0 for i,j,k in combinations(range(N),3))
 assert inspect(A,lambda a,b:(a>b)-(a<b),O)==report
 rat=Q(A[0][5],A[0][2]);assert rat<16
 return dict(K=K,ratioSquared=str(rat),floorRatio100000=__import__('math').isqrt((rat.numerator*10**10)//rat.denominator),scale=str(L))
def merge(gaps):
 # Exact ordered gap model, arbitrary positive rational gaps; tie total order.
 G=list(map(Q,gaps));left=G[0];initial=G[1];W=initial
 while len(G)>=3:
  j=min(range(len(G)-1),key=lambda j:(G[j]+G[j+1],j))
  if j==0:break # first s incident nonboundary chord
  G[j:j+2]=[G[j]+G[j+1]]
  assert G[0]==left
  W=G[1]
 return (left+W)/(left+initial)
def controls():
 from itertools import product
 count=0;best=Q(0)
 for k in range(2,8):
  for b in product([1,2,3,4,5],repeat=k):
   q=merge(b);assert q<4;best=max(best,q);count+=1
 assert merge([1,Q(1,1000),Q(996,1000),Q(998,1000),Q(999,1000)])==Q(3994,1001)
 return dict(count=count,best=str(best))
print(json.dumps(dict(eventualOrder=order,symbolic=report,banks=[numeric(k)for k in [100,1000,10000,100000]],orderedMerge=controls()),indent=2,sort_keys=True))
