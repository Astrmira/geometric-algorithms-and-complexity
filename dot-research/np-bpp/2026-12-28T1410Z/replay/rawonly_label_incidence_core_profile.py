import json,sys,collections,hashlib,itertools
sys.setrecursionlimit(1000000)
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R)
B={}
for r in R:
 v=sum(1<<i for i in r)
 while v:
  j=v.bit_length()-1
  if j in B:v^=B[j]
  else:B[j]=v;break
A=[];d=0
for i in range(N):
 if i not in B:A.append(1<<d);d+=1;continue
 v=B[i]^(1<<i);q=0
 while v:
  bit=v&-v;q^=A[bit.bit_length()-1];v^=bit
 A.append(q)
S=sorted(set(A)-{0});idx={v:i for i,v in enumerate(S)};s=len(S)
P=collections.Counter(tuple(sorted(idx[A[i]] for i in r)) for r in R if all(A[i] for i in r))
G=[set() for _ in range(s+len(P))]
for k,p in enumerate(sorted(P)):
 for i in p:G[i].add(s+k);G[s+k].add(i)
deg=[len(x) for x in G];alive=set(range(len(G)));queue=collections.deque(i for i,d in enumerate(deg) if d<2)
while queue:
 v=queue.popleft()
 if v not in alive:continue
 alive.remove(v)
 for x in G[v]:
  if x in alive:
   deg[x]-=1
   if deg[x]<2:queue.append(x)
C={v:set(x for x in G[v] if x in alive) for v in alive}
# Tarjan biconnected edge-blocks.
tin={};low={};stack=[];blocks=[];clock=0
def visit(v,parent):
 global clock
 clock+=1;tin[v]=low[v]=clock
 for u in C[v]:
  if u==parent:continue
  if u not in tin:
   stack.append((v,u));visit(u,v);low[v]=min(low[v],low[u])
   if low[u]>=tin[v]:
    bl=set()
    while stack:
     x,y=stack.pop();bl.update((x,y))
     if (x,y)==(v,u):break
    blocks.append(bl)
  elif tin[u]<tin[v]:
   stack.append((v,u));low[v]=min(low[v],tin[u])
for v in C:
 if v not in tin:visit(v,None);assert not stack
res={'raw_sha256':hashlib.sha256(raw).hexdigest(),'N':N,'d':d,'s':s,'factor_types':len(P),'label_degree_hist':dict(collections.Counter(len(G[i]) for i in range(s))),'core_labels':sum(i<s for i in C),'core_factor_count':sum(i>=s for i in C),'core_label_degree_hist':dict(collections.Counter(len(C[i]) for i in C if i<s)),'block_count':len(blocks),'largest_block_size':max(map(len,blocks),default=0),'block_label_high_incidence_counts_hist':dict(collections.Counter(sum(1 for i in bl if i<s and sum(j in bl for j in C[i])>2) for bl in blocks))}
open(sys.argv[2],'w').write(json.dumps(res,indent=2)+'\n');print(res,flush=True)
