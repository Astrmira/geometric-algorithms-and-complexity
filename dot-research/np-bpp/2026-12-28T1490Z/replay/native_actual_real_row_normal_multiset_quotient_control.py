import sys,json,collections,hashlib,heapq
# Exact rational sign-line owner image saturation. Fixed actual math control only.
import json,sys,hashlib,collections,itertools
from fractions import Fraction as F
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];n=len(R)
def add(a,k,c):
 z=a.get(k,0)+c
 if z:a[k]=z
 elif k in a:del a[k]
def sub(a,b,c=1):
 for k,v in b.items():add(a,k,-c*v)
def reduce(a,B):
 a=dict(a)
 while True:
  z=[k for k in a if k in B]
  if not z:return a
  j=max(z);sub(a,B[j],a[j])
def ins(B,a):
 a=reduce(a,B)
 if not a:return False
 k=max(a);x=a[k];B[k]={j:F(v,x) for j,v in a.items()};return True
def chart(B,d):
 M=[];free=[]
 for i in range(d):
  if i not in B:M.append({len(free):F(1)});free.append(i);continue
  a={}
  for k,c in B[i].items():
   if k!=i:sub(a,M[k],c)
  M.append(a)
 return M,len(free)
def comp(M,K):
 ret=[]
 for row in M:
  a={}
  for j,c in row.items():sub(a,K[j],-c)
  ret.append(a)
 return ret
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
B={}
for row in R:ins(B,{i:F(1)for i in row})
M,d=chart(B,n);print('initial exact real rank',len(B),'dimension',d,flush=True)
adj=[[]for _ in range(n)]
for r in R:
 for v in r:adj[v].append(tuple(i for i in r if i!=v))
assert all(len(a)==3 for a in adj)

keys=[tuple(sorted(tuple(sorted(M[i].items()))for i in r))for r in R];groups={};g=[]
for j,k in enumerate(keys):
 if k not in groups:groups[k]=len(groups)
 g.append(groups[k])
adj0=[set()for _ in range(n)]
for j,r in enumerate(R):
 for v in r:adj0[v].add(g[j])
ng=len(groups);G=[set()for _ in range(ng)]
for h in adj0:
 for i in h:G[i].update(h-{i})
seen=set();comps=[]
for i in range(ng):
 if i in seen:continue
 S={i};stack=[i];seen.add(i)
 while stack:
  v=stack.pop()
  for u in G[v]-seen:seen.add(u);S.add(u);stack.append(u)
 comps.append(len(S))
# deterministic exact induced-fill upper bound (not lower)
H=[set(a)for a in G];alive=set(range(ng));heap=[(len(a),i)for i,a in enumerate(H)];heapq.heapify(heap);width=0
while alive:
 deg,v=heapq.heappop(heap)
 if v not in alive or deg!=len(H[v]):continue
 width=max(width,deg);A=sorted(H[v]);alive.remove(v)
 for u in A:
  H[u].discard(v);H[u].update(set(A)-{u});heapq.heappush(heap,(len(H[u]),u))
 H[v].clear()
res={'scope':'exact rational row-normal multiset quotient, graph min-degree elimination width upper bound only','N':n,'raw_sha256':hashlib.sha256(raw).hexdigest(),'real_dimension':d,'groups':ng,'group_size_histogram':dict(collections.Counter(collections.Counter(g).values())),'material_group_count_histogram':dict(collections.Counter(map(len,adj0))),'component_sizes':sorted(comps,reverse=True),'graph_edges':sum(map(len,G))//2,'max_degree':max(map(len,G)),'min_degree_fill_width_upper':width}
print(res);open(sys.argv[2],'w').write(json.dumps(res,indent=2)+'\n')
