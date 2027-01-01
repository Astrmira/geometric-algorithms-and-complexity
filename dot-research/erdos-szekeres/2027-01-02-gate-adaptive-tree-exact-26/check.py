from itertools import combinations
from pathlib import Path
from fractions import Fraction as F
from random import Random
from math import lcm
import hashlib,json
from dp import ALL,B,HullC,node,merge_profile,fixed,features,bits,H,ray
P=Path(__file__).resolve().parent
# A physical adaptive split tree, with each edge's local direction feature.
def make(m,rng,order=None):
 S=node(m)
 if not S.var:return(m,None,None,None)
 f=rng.choice(S.var)if order is None else next(f for f in order if f in S.var)
 return(m,f,make(m&~B[f],rng,order),make(m&B[f],rng,order))
def evaluate(T,sel):
 m,f,L,R=T;P=node(m)
 if not m&sel:return bytes(len(P.ctx))
 if f is None:return bytes([1]*len(P.ctx))
 X=evaluate(L,sel);Y=evaluate(R,sel)
 return merge_profile(P,node(L[0]),node(R[0]),f,X,Y,bool(L[0]&sel and R[0]&sel))
def physical(T,sel):
 # Every ancestor split gets larger power than its descendants;
 # unrelated nodes have disjoint leaf support.
 F0=[]
 def walk(T):
  m,f,L,R=T
  if f is not None:F0.append((m,f,R[0]));walk(L);walk(R)
 walk(T)
 # All feature rays positive x, exact rational hull rays chosen as original.
 U=[tuple(map(int,r))for r in ray[:10]]
 C=lcm(*(x.denominator for p in H for x in p));H0=[tuple(int(C*x)for x in p)for p in H]
 C=max(abs(x)for p in H0+U for x in p);B0=64*C*C+1
 A=[i for i in range(54)if sel>>i&1]
 Q=[tuple(sum(B0**(len(F0)-i-1)*U[f][d]for i,(m,f,r)in enumerate(F0)if r>>j&1)for d in range(2))for j in A]
 R0=100*(C+max((abs(x)for p in Q for x in p),default=0))**2
 return[(x*R0,y*R0)for x,y in H0]+Q
def direct(P):
 def sg(a,b,c):
  x,y=P[a];u,v=P[b];r,s=P[c];d=(u-x)*(s-y)-(v-y)*(r-x);assert d;return d>0
 n=len(P);A=sorted(range(n),key=lambda i:P[i][0]);assert len({P[i][0]for i in A})==n
 T={(i,j,k):sg(A[i],A[j],A[k])for i,j,k in combinations(range(n),3)};z=0
 for a in range(n-1):
  U=[[0]*n for _ in range(n)];V=[[0]*n for _ in range(n)]
  for j in range(a+1,n):
   U[a][j]=V[a][j]=1
   for i in range(a+1,j):
    U[i][j]=max((U[h][i]+1 for h in range(a,i)if U[h][i]and T[h,i,j]),default=0)
    V[i][j]=max((V[h][i]+1 for h in range(a,i)if V[h][i]and not T[h,i,j]),default=0)
   z=max(z,max(U[i][j]for i in range(a,j))+max(V[i][j]for i in range(a,j)))
   if z>=7:return 7
 return z
if __name__=='__main__':
 M=json.loads((P/'manifest.json').read_text())
 for k,v in M['files'].items():
  b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256']
 O=(6,9,0,2,4,3,5,1,7,8);R=fixed(ALL,O);assert R[0].n==26
 # independently actual-realize selected labels in several adaptive trees;
 # compare direction-only profile decision to full exact integer convexity.
 rng=Random(40126);P0=node(ALL)
 for s in range(8):
  tree=make(ALL,Random(s),O if s==0 else None)
  for k in (6,12,20,26,30):
   sel=sum(1<<i for i in rng.sample(range(54),k));x=evaluate(tree,sel)
   a=7 if any(x[i]>=P0.cap[i]for i in P0.prune)else 6
   b=direct(physical(tree,sel));assert a==b,(s,k,a,b)
  print('physical adaptive tree',s,'5 selectors MATCH',flush=True)
 print('MATCH: fixed-priority exact max26 plus 40 genuine adaptive tree direction-profile comparisons.')
