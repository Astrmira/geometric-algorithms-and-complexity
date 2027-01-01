import json
from math import gcd
from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict,Counter
from functools import cmp_to_key
from pathlib import Path
def norm(X,Y,D):
 if D<0:X,Y,D=-X,-Y,-D
 g=gcd(gcd(abs(X),abs(Y)),D)
 return X//g,Y//g,D//g
def det(a,b,c):
 x,y,z=a;u,v,w=b;r,s,t=c
 return x*(v*t-w*s)-y*(u*t-w*r)+z*(u*s-v*r)
def line(a,b):
 x,y,z=a;u,v,w=b
 return y*w-z*v,z*u-x*w,x*v-y*u
def meet(p,q):
 a,b,c=p;u,v,w=q
 return norm(b*w-c*v,c*u-a*w,a*v-b*u)
def direction(a,b):
 return b[0]*a[2]-a[0]*b[2],b[1]*a[2]-a[1]*b[2]
def half(v):return 0 if v[1]>0 or (v[1]==0 and v[0]>0) else 1
def polarcmp(a,b):
 h,k=half(a),half(b)
 if h!=k:return -1 if h<k else 1
 c=a[0]*b[1]-a[1]*b[0]
 return -1 if c>0 else 1 if c<0 else 0
def graph(P):
 n=len(P);ch={(i,j):{P[i],P[j]} for i,j in combinations(range(n),2)}
 crossinfo={}
 for i,j,k,l in combinations(range(n),4):
  q=meet(line(P[i],P[k]),line(P[j],P[l]))
  assert q not in crossinfo
  crossinfo[q]=(i,j,k,l)
  ch[i,k].add(q);ch[j,l].add(q)
 G=defaultdict(set)
 for (i,j),S in ch.items():
  axis=0 if P[i][0]*P[j][2]!=P[j][0]*P[i][2] else 1
  path=sorted(S,key=lambda q:F(q[axis],q[2]))
  for a,b in zip(path,path[1:]):G[a].add(b);G[b].add(a)
 order={p:sorted(S,key=cmp_to_key(lambda a,b:polarcmp(direction(p,a),direction(p,b)))) for p,S in G.items()}
 seen=set();faces=[];outside=0
 for p,S in order.items():
  for q in S:
   if (p,q) in seen:continue
   a,b=p,q;C=[]
   while (a,b) not in seen:
    seen.add((a,b));C.append(a)
    N=order[b];r=N[(N.index(a)-1)%len(N)]
    a,b=b,r
   assert (a,b)==(p,q)
   if det(C[0],C[1],C[2])>0:
    assert all(det(C[i-1],C[i],C[(i+1)%len(C)])>0 for i in range(len(C)))
    faces.append(C)
   else:outside+=1
 assert outside==1
 return G,order,faces,crossinfo
def mass(Z,C):
 return sum((w for Q,w in Z if all(det(a,b,Q)>0 for a,b in zip(C,C[1:]+C[:1]))),F(0))
def edge(i,j,n):return (i-j)%n in (1,n-1)

from math import lcm
D=json.loads(Path(__file__).with_name("certificate.json").read_text())
P=[(*q,1) for q in D["points"]];n=len(P)
def center(C):
 x=sum((F(p[0],p[2]) for p in C),F(0))/len(C)
 y=sum((F(p[1],p[2]) for p in C),F(0))/len(C)
 d=lcm(x.denominator,y.denominator);return norm(int(x*d),int(y*d),d)
def sector_signatures(P):
 n=len(P)
 _,_,C,X=graph(P)
 ear=[(P[i-1],P[(i+1)%n]) for i in range(n)]
 Q=[center(c) for c in C];Q=[q for q in Q if all(det(a,b,q)>0 for a,b in ear)]
 S=[]
 for q in Q:
  sig=[]
  for u in range(n):
   hit=[]
   for i in range(n):
    j=(i+1)%n
    if u in ((i-1)%n,i,j,(i+2)%n):continue
    if det(P[u],P[i],q)>0 and det(P[i],P[j],q)>0 and det(P[j],P[u],q)>0:hit.append(i)
   assert len(hit)==1,(u,q,hit)
   sig.append(hit[0])
  S.append(tuple(sig))
 assert len(S)==len(set(S))
 return Q,S
def pair(u,v):
 n=len(P)
 def arc(u,v):
  A=[u];i=u
  while i!=v:i=(i+1)%n;A.append(i)
  return A
 R=[]
 for A in (arc(u,v),arc(v,u)):
  if A[0]==v:flip=True
  else:flip=False
  k=len(A)-1;h=n-k
  for i in range(2,k-2):
   R.append((A[i],A[i]))
  # Adjacent roots: one second pair on long arc. Otherwise first and second
  if k>=3 and h>=2:
   R.append((A[k-1],A[0]) if not flip else (A[0],A[k-1]))
  if k>=4:
   R.append((A[k-2],A[1]) if not flip else (A[1],A[k-2]))
 return R

import random
rng=random.Random(89072)
def test(P):
 n=len(P);Q,S=sector_signatures(P)
 T={'vertices':n,'eligible_cells':len(Q),'root_pairs':0,'matched_pairs':0,'common_pairs':0,
    'unmatched_pairs':0,'adjacent_root_pairs':0,'nonadjacent_root_pairs':0,
    'actual_triangle_membership_checks':0,'chord_nonzero_checks':0}
 for u,v in combinations(range(n),2):
  M=pair(u,v)
  assert len(M)==n-4 and len(set(a for a,b in M))==len(set(b for a,b in M))==n-4
  lookup={(z[u],z[v]):i for i,z in enumerate(S)}
  assert all(p in lookup for p in M)
  ids=[lookup[p] for p in M];assert len(set(ids))==n-4
  for r in (u,v):
   valid={i for i in range(n) if r not in ((i-1)%n,i,(i+1)%n,(i+2)%n)}
   assert {S[j][r] for j in ids}==valid
   for i in valid:
    tri=(P[r],P[i],P[(i+1)%n])
    assert sum(all(det(a,b,Q[j])>0 for a,b in zip(tri,tri[1:]+tri[:1])) for j in ids)==1
    T['actual_triangle_membership_checks']+=3*len(ids)
  for j in ids:
   assert all(det(a,b,Q[j])!=0 for a,b in combinations(P,2))
   T['chord_nonzero_checks']+=n*(n-1)//2
  T['root_pairs']+=1;T['matched_pairs']+=len(M);T['common_pairs']+=sum(a==b for a,b in M)
  T['unmatched_pairs']+=sum(a!=b for a,b in M)
  T['adjacent_root_pairs']+=v-u in (1,n-1)
  T['nonadjacent_root_pairs']+=v-u not in (1,n-1)
 return T
S=[test(P)]
for n in range(5,15):
 for j in range(3):
  while True:
   a=sorted(rng.sample(range(1,400000),n))
   P=[(x,x*x+rng.randrange(-5,6),1) for x in a]
   if not all(det(*T)>0 for T in combinations(P,3)):continue
   X=[meet(line(P[i],P[k]),line(P[j],P[l])) for i,j,k,l in combinations(range(n),4)]
   if len(X)==len(set(X)):break
  S.append(test(P))
print(json.dumps({'stocks':len(S),'min_n':min(x['vertices'] for x in S),'max_n':max(x['vertices'] for x in S),
                  **{k:sum(x[k] for x in S) for k in S[0]}},sort_keys=True))
