from pathlib import Path
from itertools import combinations
from functools import lru_cache
from random import Random
import json,hashlib
from geometry import bits,V,ordermodel,hull
P=Path(__file__).resolve().parent;M=json.loads((P/'manifest.json').read_text())
for k,v in M['files'].items():
 b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256']
H=tuple(range(54,60))
class Tree:
 def __init__(self,order):
  self.pos,sg=ordermodel(order);self.sg=lru_cache(None)(sg);self.nodes=[]
  def make(S):
   i=len(self.nodes);self.nodes.append(None)
   rep=min(S);m=sum(1<<x for x in S);l=r=None
   if len(S)>1:
    f=next(f for f in order if len({bits[x]>>f&1 for x in S})>1)
    L=[x for x in S if not bits[x]>>f&1];R=[x for x in S if bits[x]>>f&1]
    l=make(L);r=make(R)
   self.nodes[i]=(tuple(S),m,rep,l,r);return i
  make(list(range(54)))
  self.convex=lru_cache(None)(lambda J:len(J)<=2 or len(hull(J,self.pos,self.sg))==len(J))
 def module_check(self):
  z=0
  for S,m,rep,l,r in self.nodes:
   A=[i for i in range(60)if i not in S]
   for a,b in combinations(A,2):
    t=self.sg(a,b,rep)
    for p in S:assert self.sg(a,b,p)==t;z+=1
  return z
 def profile_max(self,A):
  mask=sum(1<<x for x in A)
  @lru_cache(None)
  def M(i,E):
   S,m,p,l,r=self.nodes[i];cap=7-len(E)
   if not(mask&m)or not self.convex(tuple(sorted(E+(p,)))):return 0
   assert cap>=1
   if cap==1 or l is None:return 1
   a=M(l,E);b=M(r,E);v=max(a,b)
   if a==0 or b==0:return v
   x,y=self.nodes[l][2],self.nodes[r][2]
   if not self.convex(tuple(sorted(E+(x,y)))):return v
   u=M(l,tuple(sorted(E+(y,))));w=M(r,tuple(sorted(E+(x,))))
   assert u and w
   return min(cap,max(v,u+w))
  best=6
  for k in range(7):
   for E in combinations(H,k):
    z=M(0,E)
    if z+len(E)>=7:return 7
    best=max(best,z+len(E))
  return best
 def direct_max(self,A):
  A=sorted(list(A)+list(H),key=lambda u:self.pos[u]);n=len(A);T={(i,j,k):self.sg(A[i],A[j],A[k])>0 for i,j,k in combinations(range(n),3)}
  z=0
  for a in range(n-1):
   U=[[0]*n for i in range(n)];V0=[[0]*n for i in range(n)]
   for j in range(a+1,n):
    U[a][j]=V0[a][j]=1
    for i in range(a+1,j):
     U[i][j]=max((U[h][i]+1 for h in range(a,i)if U[h][i]and T[h,i,j]),default=0)
     V0[i][j]=max((V0[h][i]+1 for h in range(a,i)if V0[h][i]and not T[h,i,j]),default=0)
    z=max(z,max(U[i][j]for i in range(a,j))+max(V0[i][j]for i in range(a,j)))
    if z>=7:return 7
  return z
rng=Random(9162);tests=0;mods=0
G=[i for i,A in enumerate(V)if(A[1][0]>0)==(A[-2][0]<4)]
for s in range(6):
 order=list(range(10));Random(s).shuffle(order);T=Tree(order);mods+=T.module_check()
 cases=[G,G[:13],list(range(54)),[],[0]]
 for k in (4,6,8,12,16,20,24,27):cases.append(rng.sample(range(54),k))
 for Q in cases:
  a=T.profile_max(Q);b=T.direct_max(Q);assert a==b,(s,Q,a,b);tests+=1
 print('priority',s,'nodes',len(T.nodes),'module comparisons cumulative',mods,'cases',len(cases),flush=True)
print('MATCH:',tests,'exact convexity cross-checks and',mods,'module orientation equalities.')
