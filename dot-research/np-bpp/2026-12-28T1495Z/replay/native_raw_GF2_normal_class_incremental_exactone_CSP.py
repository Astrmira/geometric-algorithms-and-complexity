import sys,json,collections,hashlib,heapq
# Exact rational sign-line owner image saturation. Fixed actual math control only.
import json,sys,hashlib,collections,itertools
from fractions import Fraction as F
raw=open(sys.argv[1],'rb').read();D=json.loads(raw);R=D['rows'] if 'rows'in D else D['physicalRows'];n=len(R)
B={}
for r in R:
 z=sum(1<<i for i in r)
 while z:
  j=z.bit_length()-1
  if j in B:z^=B[j]
  else:B[j]=z;break
M=[];d=0
for i in range(n):
 if i not in B:M.append(1<<d);d+=1;continue
 z=B[i]^(1<<i);w=0
 while z:
  b=z&-z;w^=M[b.bit_length()-1];z^=b
 M.append(w)
assert all(M[i]^M[j]^M[k]==0 for i,j,k in R)
print('GF2 rank',len(B),'phase dimension',d,flush=True)
# Independent binary normal-class exact-one system, literal propagation with exhaustive branch.
normal=M;T={};C=[]
for row in R:
 a=[]
 for i in row:
  k=normal[i]
  if k not in T:T[k]=len(T)
  a.append(T[k])
 C.append(tuple(sorted(a)))
C=list(sorted(set(C)))
V=len(T);# Queue-driven exact-one propagation, static occurrence priority and backtracking trail.
import sys
sys.setrecursionlimit(100000)
CR=[];forced=set()
for r in C:
 for i in set(r):
  if r.count(i)>1:forced.add(i)
 CR.append(tuple(i for i in set(r) if r.count(i)==1))
C=CR
adj=[[]for _ in range(V)]
for j,r in enumerate(C):
 for i in r:adj[i].append(j)
a=[-1]*V;trail=[];ones=[0]*len(C);left=[len(r)for r in C]
def put(v,b,q):
 if a[v]>=0:return a[v]==b
 a[v]=b;trail.append(v)
 for j in adj[v]:
  ones[j]+=b;left[j]-=1;q.append(j)
 return True
def propagate(q):
 while q:
  j=q.popleft();z=ones[j];u=left[j]
  if z>1 or (z==0 and u==0):return False
  if z==1:
   for i in C[j]:
    if a[i]<0 and not put(i,0,q):return False
  elif u==1:
   for i in C[j]:
    if a[i]<0:
     if not put(i,1,q):return False
     break
 return True
def undo(k):
 while len(trail)>k:
  v=trail.pop();b=a[v];a[v]=-1
  for j in adj[v]:ones[j]-=b;left[j]+=1
order=sorted(range(V),key=lambda i:(-len(adj[i]),i));nodes=0;conflicts=0;maxdepth=0;cap=100000
def solve(start,dep):
 global nodes,conflicts,maxdepth
 nodes+=1;maxdepth=max(maxdepth,dep)
 if nodes>cap:return 'UNKNOWN'
 while start<V and a[order[start]]>=0:start+=1
 if start==V:return 'YES'
 v=order[start];k=len(trail)
 for z in (1,0):
  q=collections.deque()
  if put(v,z,q) and propagate(q):
   ans=solve(start+1,dep+1)
   if ans!='NO':return ans
  else:conflicts+=1
  undo(k)
 return 'NO'
q=collections.deque(range(len(C)))
for i in forced:assert put(i,0,q)
if not propagate(q):status='NO';conflicts+=1
else:
 print('initial forced',len(trail),'repeat-role forced0',len(forced),flush=True);status=solve(0,0)
if status=='YES':
 x=[a[T[k]]for k in normal];assert all(sum(x[i]for i in row)==1 for row in R)
p={'scope':'raw complement GF2 normal aliases + incremental exact-one propagation and exhaustive branch under cap; UNKNOWN if capped','N':n,'raw_sha256':hashlib.sha256(raw).hexdigest(),'variables':V,'distinct_rows':len(C),'status':status,'nodes':nodes,'conflicts':conflicts,'maxdepth':maxdepth,'node_cap':cap,'repeat_role_forced_zero':len(forced)}
if status=='YES':
 p['W']=sum(x);p['word_sha256']=hashlib.sha256(bytes(x)).hexdigest();p['actual_exact_rows']=sum(sum(x[i]for i in row)==1 for row in R)
print(p,flush=True);open(sys.argv[2],'w').write(json.dumps(p,indent=2)+'\n')
