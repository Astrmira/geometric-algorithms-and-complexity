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
def cap_exact(e,w,B,L):
 z=dot(e,w);return z>0 and z*z>(L-B)*dot(w,w)
def exact(P,root,q,A):
 _,B0,cnt0=query_planar(P,root,q,A)
 NN=min(d2(x,q)for x in P)
 if B0==0:
  assert NN==0;stats['zero_queries']+=1;return
 assert B0<=4*NN
 k=sum(d2(x,q)<16*NN for x in P)
 # Actual search visited rooted tree; a node branches only on a true near gate.
 B=B0;visits=0;branching=0;leaf=0;depth=0
 def walk(node,i):
  nonlocal B,visits,branching,leaf,depth
  p,runs,C=node;L=d2(P[p],q);B=min(B,L);visits+=1;depth=max(depth,i)
  if B==0:leaf+=1;return
  e=sub(q,P[p]);hits=set()
  for a,b,j in runs:
   if a is None or arccontains(e,a,b)or cap_exact(e,a,B,L)or cap_exact(e,b,B,L):hits.add(j)
  assert len(hits)<=3
  if len(hits)>1:
   assert L<4*B<=16*NN;branching+=1
  if not hits:leaf+=1
  else:
   for j in sorted(hits):walk(C[j],i+1)
 walk(root,1)
 assert B==NN and branching<=k and leaf<=2*branching+1 and depth<=len(P).bit_length()
 n=len(P);z=0
 while (1<<z)*leaf<n:z+=1
 assert visits<=2*leaf+leaf*(z+2)
 stats['exact_queries']+=1;stats['exact_gate_visits']+=visits;stats['initial_ANN_gate_visits']+=cnt0;stats['exact_max_visits']=max(stats['exact_max_visits'],visits);stats['branching_nodes']+=branching
 if k<=1:stats['small_k_queries']+=1;stats['small_k_gate_visits']+=visits
 details.append([len(P),k,visits,leaf,branching])
rng=Random(15631)
for n in (1,2,3,8,32,128,512):
 for mode in range(3):
  if mode==0:P=[(100*i,0)for i in range(n)]
  elif mode==1:P=[(100*i,rng.randrange(-4,5))for i in range(n)]
  else:
   # Highly nonuniform original coordinates, still a true 1D navigating path.
   x=0;P=[]
   for i in range(n):x+=1+(10**(i%5));P.append((x,0))
  E={(i,i+1)for i in range(n-1)};A=check(P,E);root=build_planar(P,A,set(range(n)))
  for q in [(rng.randrange(min(x for x,y in P)-10,max(x for x,y in P)+11),rng.randrange(-1000,1001))for _ in range(50)]+P[:min(n,10)]:exact(P,root,q,A)
for m in (3,20,80):
 P=[(0,0)];E=set()
 for dx,dy in ((1,0),(-1,2),(-1,-2)):
  a=0
  for j in range(1,m+1):
   b=len(P);P.append((100*j*dx,100*j*dy));E.add(ed(a,b));a=b
 A=check(P,E);root=build_planar(P,A,set(range(len(P))))
 for q in [(rng.randrange(-200*m,200*m+1),rng.randrange(-200*m,200*m+1))for _ in range(100)]:exact(P,root,q,A)
# Record extrema and all data compactly.
print(json.dumps(dict(stats=stats,largest=sorted(details,key=lambda z:z[2],reverse=True)[:10],sparse_cases=sorted((z for z in details if z[1]<=1),key=lambda z:z[0],reverse=True)[:10]),indent=2,sort_keys=True))
