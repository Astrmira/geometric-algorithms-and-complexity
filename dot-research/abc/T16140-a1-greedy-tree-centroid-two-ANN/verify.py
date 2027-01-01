from itertools import combinations
from random import Random
from functools import cmp_to_key
from fractions import Fraction as F
from math import isqrt
from collections import defaultdict
from bisect import bisect_right
import json
def ed(a,b):return tuple(sorted((a,b)))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def d2(a,b):z=sub(a,b);return dot(z,z)
def graph(n,E):
 A=[[]for _ in range(n)]
 for a,b in E:A[a].append(b);A[b].append(a)
 return A
def check(P,E):
 n=len(P);assert len(E)==n-1 and len(set(P))==n;A=graph(n,E);D=[[d2(x,y)for y in P]for x in P]
 for s in range(n):
  for t in range(n):
   if s!=t:assert any(D[u][t]<D[s][t]for u in A[s])
 return A
def components(A,S,p):
 seen={p};R=[]
 for v in A[p]:
  if v not in S or v in seen:continue
  Q=[v];seen.add(v)
  for u in Q:
   for w in A[u]:
    if w in S and w not in seen:seen.add(w);Q.append(w)
  R.append(set(Q))
 assert set().union(*R,{p})==S
 return R
def centroid(A,S):
 root=min(S);parent={root:-1};Q=[root]
 for u in Q:
  for v in A[u]:
   if v in S and v not in parent:parent[v]=u;Q.append(v)
 size={u:1 for u in S}
 for u in Q[:0:-1]:size[parent[u]]+=size[u]
 for p in Q:
  if max([len(S)-size[p]]+[size[v]for v in A[p]if v in S and parent.get(v)==p])<=len(S)//2:return p
 raise AssertionError("no centroid")
stats=defaultdict(int);details=[]
def half(v):return 0 if v[1]>0 or v[1]==0 and v[0]>0 else 1
def acmp(x,y):
 q=half(x)-half(y)
 if q:return q
 z=x[0]*y[1]-x[1]*y[0]
 return (-1 if z>0 else 1)if z else 0
def arccontains(x,a,b):
 s=acmp(a,b);u=acmp(a,x);v=acmp(x,b)
 return (u<=0 and v<=0)if s<=0 else (u<=0 or v<=0)
def caphit(e,w,B,L):
 z=dot(e,w);return z>0 and 4*z*z>(4*L-B)*dot(w,w)
def build_planar(P,A,S,depth=0):
 p=centroid(A,S);C=components(A,S,p);stats['planar_nodes']+=1;stats['planar_build_depth']=max(stats['planar_build_depth'],depth)
 label={x:i for i,T in enumerate(C)for x in T}
 O=sorted(label,key=cmp_to_key(lambda a,b:acmp(sub(P[a],P[p]),sub(P[b],P[p]))))
 if not O:return (p,[],[])
 runs=[]
 if len(C)==1:runs=[(None,None,0)]
 else:
  k=next(i for i in range(len(O))if label[O[i]]!=label[O[i-1]])
  O=O[k:]+O[:k];start=O[0];last=O[0]
  for v in O[1:]:
   if label[v]!=label[last]:runs.append((sub(P[start],P[p]),sub(P[last],P[p]),label[last]));start=v
   last=v
  runs.append((sub(P[start],P[p]),sub(P[last],P[p]),label[last]))
  assert len(runs)<=5
  for i in range(len(runs)):
   a,b,j=runs[i];c,d,k=runs[(i+1)%len(runs)]
   z=dot(b,c);assert z<=0 or 4*z*z<dot(b,b)*dot(c,c)
 stats['planar_runs']+=len(runs)
 return (p,runs,[build_planar(P,A,T,depth+1)for T in C])
def query_planar(P,node,q,A):
 B=None;best=None;depth=0;previous=None
 while node is not None:
  p,runs,C=node;L=d2(P[p],q);depth+=1
  if previous is not None and L>previous:stats['nonmonotone_gate_steps']+=1
  previous=L
  if B is None or L<B:B=L;best=p
  if B==0:break
  e=sub(q,P[p]);hits=set()
  for a,b,j in runs:
   if a is None or arccontains(e,a,b)or caphit(e,a,B,L)or caphit(e,b,B,L):hits.add(j)
  assert len(hits)<=1
  node=C[next(iter(hits))]if hits else None
 assert B<=4*min(d2(x,q)for x in P)
 assert depth<=len(P).bit_length()
 stats['planar_queries']+=1;stats['planar_exact_distances']+=depth;stats['planar_max_query_depth']=max(stats['planar_max_query_depth'],depth)
 return best,B,depth
# Exact upper envelope of affine lines. Equal slopes retain maximal intercept.
def envelope(lines):
 D={}
 for a,b,j in lines:
  if a not in D or b>D[a][0]:D[a]=(b,j)
 H=[];starts=[]
 for a,(b,j)in sorted(D.items()):
  while H:
   aa,bb,jj=H[-1];t=(bb-b)/(a-aa)
   if len(H)==1 or t>starts[-1]:break
   H.pop();starts.pop()
  if H:
   aa,bb,jj=H[-1];starts.append((bb-b)/(a-aa))
  H.append((a,b,j))
 return H,starts
def build_line(P,A,S,q0,V,depth=0):
 p=centroid(A,S);C=components(A,S,p);stats['line_nodes']+=1;label={x:i for i,T in enumerate(C)for x in T}
 lines=[]
 for x in label:
  w=sub(P[x],P[p]);d=dot(w,w);r=isqrt(d);assert r*r==d and r>0
  lines.append((F(dot(w,V),r),F(dot(w,sub(q0,P[p])),r),label[x]))
 H,T=envelope(lines);stats['line_hull_lines']+=len(H);stats['line_raw_lines']+=len(lines)
 return (p,H,T,[build_line(P,A,x,q0,V,depth+1)for x in C],lines)
def query_line(P,node,q0,V,t,coeff):
 q=tuple(a+t*b for a,b in zip(q0,V));B=None;best=None;depth=0
 while node is not None:
  p,H,T,C,lines=node;L=d2(P[p],q);depth+=1
  if B is None or L<B:B=L;best=p
  if B==0 or not H:break
  i=bisect_right(T,t);a,b,j=H[i];s=a*t+b
  assert s==max(a0*t+b0 for a0,b0,j0 in lines)
  hits={j0 for a0,b0,j0 in lines if a0*t+b0>0 and 4*(a0*t+b0)**2>4*L-B}
  assert len(hits)<=1
  if s>0 and 4*s*s>4*L-B:
   assert hits=={j};node=C[j]
  else:assert not hits;node=None
 A0=dot(V,V);assert B<=4*min(A0*t*t+b*t+c for b,c in coeff)and depth<=len(P).bit_length()
 stats['line_queries']+=1;stats['line_exact_distances']+=depth;stats['line_max_query_depth']=max(stats['line_max_query_depth'],depth)
 return best,B,depth
rng=Random(52928)
# Planar line-like paths include exact collinear rays and perturbed path stocks.
for n in (1,2,3,5,10,31,101,257):
 for tag in ("collinear","wiggle"):
  P=[(100*i,0 if tag=="collinear" else rng.randrange(-3,4))for i in range(n)];E={(i,i+1)for i in range(n-1)}
  A=check(P,E);z=build_planar(P,A,set(range(n)));stats['planar_stocks']+=1
  Q=P+[(rng.randrange(-100,100*n+101),rng.randrange(-100*n-1,100*n+1))for _ in range(120)]
  for q in Q:query_planar(P,z,q,A)
# Actual multi-branch 120° navigating trees, long radial arms, and a tiny exterior greedy sink.
for m in (1,4,20,80):
 P=[(0,0)];E=set()
 for dx,dy in ((1,0),(-1,2),(-1,-2)):
  a=0
  for j in range(1,m+1):
   b=len(P);P.append((100*j*dx,100*j*dy));E.add(ed(a,b));a=b
 A=check(P,E);z=build_planar(P,A,set(range(len(P))));stats['planar_stocks']+=1
 for q in P+[(rng.randrange(-200*m-1,200*m+1),rng.randrange(-200*m-1,200*m+1))for _ in range(150)]:query_planar(P,z,q,A)
P=[(0,0),(100,0),(60,1000)];E={(0,1),(1,2)};A=check(P,E);z=build_planar(P,A,set(range(3)));q=(49,1000)
answer=query_planar(P,z,q,A);assert answer[0]==2 and d2(q,P[1])>d2(q,P[0]);details.append(dict(tag='external sink at p0',query=q,answer=answer))
# High-D balanced orthogonal radial stars-of-paths, centroid root at origin; every remaining normalized direction rational.
for d in (3,8,32,64):
 for m in (1,4,12):
  P=[(0,)*d];E=set()
  for axis in range(d):
   a=0
   for j in range(1,m+1):
    b=len(P);P.append(tuple(100*j if i==axis else 0 for i in range(d)));E.add(ed(a,b));a=b
  # check cross-arm site navigation by exact radial dot: pair rays orthogonal, along an arm distance decreases when moving toward target/center.
  A=graph(len(P),E)
  assert centroid(A,set(range(len(P))))==0
  assert all(dot(P[i],P[j])==0 for i,j in combinations([1+axis*m for axis in range(d)],2))
  q0=tuple(17 if i%3==0 else -3 if i%5==0 else 0 for i in range(d))
  V=tuple(5 if i%2 else -7 for i in range(d))
  z=build_line(P,A,set(range(len(P))),q0,V);stats['line_stocks']+=1
  coeff=[(2*dot(sub(q0,x),V),d2(q0,x))for x in P]
  for t in [F(i,3)for i in range(-60,61)]+[F(rng.randrange(-100*m,100*m),7)for _ in range(60)]:query_line(P,z,q0,V,t,coeff)
print(json.dumps(dict(stats=stats,details=details),indent=2,sort_keys=True))
