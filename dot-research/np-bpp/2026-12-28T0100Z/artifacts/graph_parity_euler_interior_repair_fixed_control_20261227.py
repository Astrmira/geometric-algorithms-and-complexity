from collections import defaultdict,deque
import json
def div(n,edges,f):
 d=[0]*n
 for (u,v),x in zip(edges,f):d[u]+=x;d[v]-=x
 return d
def solve(n):
 edges=[(u,v) for u in range(n) for v in range(u+1,n)]
 O=[i for i,(u,v) in enumerate(edges) if v!=u+1]
 J=[i for i,(u,v) in enumerate(edges) if v==u+1]
 F=[1]*len(edges);target=div(n,edges,F)
 T=[0]*n
 for i in O:
  u,v=edges[i];T[u]^=1;T[v]^=1
 P=[];s=0
 for i in reversed(J):
  u,v=edges[i];s^=T[v]
  if s:P.append(i)
 assert s==T[0]
 chosen=set(O+P)
 adj=defaultdict(list)
 for i in chosen:
  u,v=edges[i];adj[u].append((v,i));adj[v].append((u,i))
 assert all(len(adj[i])%2==0 for i in range(n))
 seen=set();delta=[0]*len(edges)
 for root in range(n):
  stack=[root]
  while stack:
   u=stack[-1]
   while adj[u] and adj[u][-1][1] in seen:adj[u].pop()
   if not adj[u]:stack.pop();continue
   v,i=adj[u].pop();seen.add(i);delta[i]=1 if edges[i]==(u,v) else -1
   stack.append(v)
 assert seen==chosen and div(n,edges,delta)==[0]*n
 out=[x+y for x,y in zip(F,delta)]
 assert div(n,edges,out)==target and all(0<=x<=2 for x in out) and all(out[i]%2==0 for i in O)
 bits=[]
 for i,val in enumerate(out):
  if i in O:bits.append(val//2)
  else:bits.extend([int(val>=1),int(val>=2)])
 return dict(n=n,target=target,odd_edges=len(O),T=[i for i in range(n) if T[i]],join_edges=[edges[i] for i in sorted(P)],final_flow=out,old_bits=bits)
r=[solve(n) for n in (6,7,10)]
edges=[(0,2),(0,1),(1,2)]
assert div(3,edges,[1,0,0])==div(3,edges,[0,1,1])
print(json.dumps(dict(success=r,interior_failure_but_exact=dict(initial=[1,0,0],final=[0,1,1],target=div(3,edges,[1,0,0]),T=[0,2],J=[])),indent=2))
