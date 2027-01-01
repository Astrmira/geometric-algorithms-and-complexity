#!/usr/bin/env python3
"""Exact integer stocks: rim-navigation equivalence and local exchange of mark pairs."""
from itertools import combinations,product
from functools import lru_cache
from random import Random
from math import isqrt,cos,sin,pi
from collections import Counter
import json
R=Random(731938)
def orient(a,b,c):
 return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def hull(P):
 P=sorted(set(P))
 if len(P)<3:return []
 A=[]
 for p in P:
  while len(A)>1 and orient(A[-2],A[-1],p)<=0:A.pop()
  A.append(p)
 B=[]
 for p in reversed(P):
  while len(B)>1 and orient(B[-2],B[-1],p)<=0:B.pop()
  B.append(p)
 return A[:-1]+B[:-1]
def edge(i,j):return min(i,j),max(i,j)
def cross(e,f):
 i,j=e;k,l=f
 return len({i,j,k,l})==4 and ((i<k<j)!=(i<l<j))
def ds(a,b):return sum((x-y)**2 for x,y in zip(a,b))
@lru_cache(None)
def rad(n):
 # Factor out exact square divisors by trial primes; native distances <= small grid.
 c=1;d=1;p=2
 while p*p<=n:
  a=0
  while n%p==0:n//=p;a+=1
  c*=p**(a//2)
  if a%2:d*=p
  p+=1 if p==2 else 2
 if n>1:d*=n
 return d,c
def plus(*A):
 M=Counter()
 for a in A:
  for d,c in a:M[d]+=c
 return tuple(sorted((d,c)for d,c in M.items()if c))
def neg(A):return tuple((d,-c)for d,c in A)
def single(n):return (rad(n),)
@lru_cache(None)
def sign(A):
 if not A:return 0
 for k in [6,12,24,48,96,192,384]:
  m=10**k;lo=hi=0
  for d,c in A:
   x=isqrt(d*m*m);y=x+int(x*x!=d*m*m)
   lo+=c*(x if c>0 else y);hi+=c*(y if c>0 else x)
  if lo>0:return 1
  if hi<0:return -1
 raise AssertionError(A)
def compare(A,B):return sign(plus(A,neg(B)))
def pick(A,B):return A if B is None or compare(A,B)<0 else B
def check(P,full=False):
 n=len(P)
 if n<3:return None
 assert all(orient(P[i],P[j],P[k])>0 for i,j,k in combinations(range(n),3))
 E=list(combinations(range(n),2));D=[[ds(x,y)for y in P]for x in P]
 F=set();td=0
 def short(i,j,t):return D[i][t]<D[j][t]
 for i in range(n):
  m=min(D[i][j]for j in range(n)if j!=i)
  s=[j for j in range(n)if j!=i and D[i][j]==m];td+=len(s)>1
  F.update(edge(i,j)for j in s)
 def rim(i,j):return (j-i)%n in (1,n-1)
 def admiss(i,j):
  A=list(range(i+1,j));B=list(range(j+1,n))+list(range(i))
  return all(short(i,s,t)or short(j,s,t)for S,T in [(A,B),(B,A)]for s in S for t in T)
 def Qc():
  for t in range(n):
   O=[(t+i)%n for i in range(1,n)]
   for i,j,k in combinations(O,3):
    if D[j][t]<=min(D[i][t],D[k][t]):return False
  return True
 ad=all(admiss(*e)for e in E)
 ri=all(i==j or short((i-1)%n,i,j)or short((i+1)%n,i,j)for i in range(n)for j in range(n))
 qc=Qc()
 assert ad==ri==qc
 if not ad:return dict(ad=False)
 assert all(rim(*e)for e in F)
 A=[];direc={};marks={};rows=0;helpers=0
 def neighbors(i):return [j for j in range(n)if edge(i,j) in F]
 for i in range(n):
  Ns=neighbors(i)
  assert Ns
  bad=[t for t in range(n)if t!=i and not any(short(j,i,t)for j in Ns)]
  if len(Ns)==2:assert not bad
  if not bad:continue
  assert len(Ns)==1
  direction=-1 if Ns[0]==(i+1)%n else 1
  m=(i+direction)%n
  assert m in bad
  accepted={j for j in range(n)if j!=i and short(j,i,m)}
  expected={j for j in range(n)if j!=i and all(short(j,i,t)for t in bad)}
  assert accepted==expected
  O=[(i+j*direction)%n for j in range(1,n)]
  assert accepted==set(O[:len(accepted)])
  A.append(i);direc[i]=direction;marks[i]=m;rows+=len(bad);helpers+=len(accepted)
 A=sorted(A);idx={i:k for k,i in enumerate(A)}
 def covers(e,i):return i in e and i in idx and short(e[0] if e[1]==i else e[1],i,marks[i])
 E0=[e for e in E if any(covers(e,i)for i in e)]
 assert not (set(E0)&F)
 def assigns(e):
  X=[i for i in e if covers(e,i)]
  return [S for j in range(1,len(X)+1)for S in combinations(X,j)]
 types=Counter()
 # Local replacement by independently enumerate all quadrilateral side subsets
 # plus either original diagonal retained. The proof's exact direction case
 # yields a candidate, but this oracle does not implement its case logic.
 for e,f in combinations(E0,2):
  if not cross(e,f):continue
  V=sorted(e+f);a,b,c,d=V
  assert {e,f}=={(a,c),(b,d)}
  side=[edge(a,b),edge(b,c),edge(c,d),edge(d,a)]
  cost=plus(single(D[e[0]][e[1]]),single(D[f[0]][f[1]]))
  cand=side+[e,f]
  possible=[]
  for mask in range(1,1<<len(cand)):
   X=[cand[k]for k in range(len(cand))if mask>>k&1]
   if any(cross(u,v)for u,v in combinations(X,2)):continue
   co=plus(*(single(D[u][v])for u,v in X))
   if compare(co,cost)<0:possible.append(X)
  for S,T in product(assigns(e),assigns(f)):
   M=set(S+T)
   assert any(all(any(covers(u,i)for u in X)for i in M)for X in possible)
   types[str(sorted([len(S),len(T)]))]+=1
 # Independent exact residual cover DP vs matching DP, and plane exhaustive oracle
 m=len(A)
 weights={e:single(D[e[0]][e[1]])for e in E0}
 mask={e:sum(1<<idx[i]for i in e if covers(e,i))for e in E0}
 L=[[e for e in E0 if mask[e]>>j&1]for j in range(m)]
 @lru_cache(None)
 def dp(M):
  if M==0:return ()
  j=(M&-M).bit_length()-1
  best=None
  for e in L[j]:best=pick(plus(weights[e],dp(M&~mask[e])),best)
  return best
 sng=[min((weights[e]for e in L[j]),key=__import__('functools').cmp_to_key(compare))for j in range(m)]
 @lru_cache(None)
 def match(M):
  if M==0:return ()
  j=(M&-M).bit_length()-1;V=M^(1<<j)
  best=plus(sng[j],match(V))
  for k in range(j+1,m):
   if not (V>>k&1):continue
   e=edge(A[j],A[k])
   if mask.get(e)==(1<<j)|(1<<k):
    best=pick(plus(weights[e],match(V^(1<<k))),best)
  return best
 total=(1<<m)-1
 u=dp(total)
 assert compare(u,match(total))==0
 nsearch=0
 if full or (m<=7 and len(P)<=12):
  C_min=[None]
  def dfs(M,H,c):
   nonlocal nsearch
   nsearch+=1
   if C_min[0] is not None and compare(plus(c,dp(M)),C_min[0])>=0:return
   if M==0:C_min[0]=pick(c,C_min[0]);return
   j=(M&-M).bit_length()-1
   for e in L[j]:
    if any(cross(e,f)for f in H):continue
    dfs(M&~mask[e],H+[e],plus(c,weights[e]))
  dfs(total,[],())
  assert C_min[0] is not None and compare(u,C_min[0])==0
 return dict(ad=True,n=n,tiedNearest=td,active=m,residualRows=rows,helpers=helpers,exchange=dict(types),planeNodes=nsearch)
def main():
 stats=Counter();types=Counter();examples=[];checked=set();tied=0
 # include exact cyclic ties and known non-rim-navigation contrasts.
 banks=[[(0,0),(2,0),(2,2),(0,2)],[(0,0),(6,0),(6,2),(0,2)],
        [(5,0),(3,4),(0,5),(-3,4),(-5,0),(-3,-4),(0,-5),(3,-4)],
        [(-1,12),(-23,0),(-20,-6),(8,-11),(23,-2),(23,0)]]
 for i in range(1800):
  if i%3==0:
   P=[(R.randrange(-80,81),R.randrange(-80,81))for _ in range(R.randrange(8,41))]
  else:
   a=R.uniform(.4,2.5);N=R.randrange(6,17);T=sorted(R.random()*2*pi for _ in range(N))
   if i%9==1:
    # Near clustered pairs at random directions.
    T=sorted((t+v)%(2*pi)for t in T[:N//2]for v in [0,R.uniform(.002,.1)])
   P=[(round(80*a*cos(t)),round(80*sin(t)))for t in T]
  banks.append(P)
 for P in banks:
  H=tuple(hull(P))
  if len(H)<3 or H in checked:continue
  checked.add(H)
  q=check(H)
  if q is None:continue
  stats['stocks']+=1;stats['nonAdmissible']+=int(not q['ad'])
  if not q['ad']:continue
  stats['allAdmissible']+=1
  for k,v in q.items():
   if k not in ['ad','exchange']:stats[k]+=v
  types.update(q['exchange'])
  if q['tiedNearest']:stats['tieStocks']+=1
  if q['planeNodes']:stats['planeStocks']+=1
  if q['exchange'] and len(examples)<8:examples.append(dict(P=H,exchange=q['exchange'],active=q['active']))
 return dict(stats=dict(stats),exchangeTypes=dict(types),examples=examples)
print(json.dumps(main(),sort_keys=True,indent=2))
