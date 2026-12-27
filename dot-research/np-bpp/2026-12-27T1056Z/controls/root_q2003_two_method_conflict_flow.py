"""One fixed initial-word portfolio: independent actual supports from the
previously frozen C3 one-batch and C7 one-batch controls. No new search parameters.
"""
import json,glob,collections
a=json.load(open(glob.glob('*Q2003*recipe*json')[0]));Q=a['Q'];n=a['n'];m=a['m'];sh=a['shifts'];w=a['initial_word'];c3=json.load(open('root_q2003_critical_forest_small_tree_result.json'))['word'];c7=a['repair_word']
rows=[[] for _ in range(m)];occ=[[] for _ in range(n)]
for v in range(n):
 i,x=divmod(v,Q);z=(((v+1)^0x9e3779b9)*0x85ebca6b)&0xffffffff;z^=z>>16;z=(z*0xc2b2ae35)&0xffffffff;z^=z>>13;p=z%5;q=(z>>16)%4
 if q>=p:q+=1
 for j in range(5):
  r=j*Q+((x+sh[5*i+j])%Q);b=int(j==p or j==q);rows[r].append((v,b));occ[v].append(r)
bad=[not any(w[v]==b for v,b in r) for r in rows];assert sum(bad)==279
def bank(y):
 F={i for i in range(n) if y[i]!=w[i]}; discovered=set();out=[];allg=0;used=set()
 for v in sorted(F):
  if v in discovered:continue
  S={v};discovered.add(v);Q=[v];T=set()
  for u in Q:
   for r in occ[u]:
    T.add(r)
    for x,b in rows[r]:
     if x in F and x not in S:S.add(x);discovered.add(x);Q.append(x)
  assert not used&T;used|=T
  gain=sum(bad[r]-(not any((w[x]^int(x in S))==b for x,b in rows[r])) for r in T);allg+=gain
  if gain>0:out.append((gain,S,T))
 assert allg==sum(bad)-sum(not any(y[v]==b for v,b in r) for r in rows)
 return out,allg
A,ga=bank(c3);B,gb=bank(c7);na=len(A);nb=len(B);s=na+nb;t=s+1;G=[[] for _ in range(t+1)]
def add(u,v,c):
 G[u].append([v,c,len(G[v])]);G[v].append([u,0,len(G[u])-1])
total=sum(x[0] for x in A+B);INF=total+1
for i,(g,S,T) in enumerate(A):add(s,i,g)
for j,(g,S,T) in enumerate(B):add(na+j,t,g)
ac=collections.defaultdict(list)
for j,(g,S,T) in enumerate(B):
 for r in T:ac[r].append(j)
edges=set()
for i,(g,S,T) in enumerate(A):
 for r in T:
  for j in ac[r]:edges.add((i,j))
for i,j in sorted(edges):add(i,na+j,INF)
# Integer Dinic.
flow=0
while True:
 lev=[-1]*len(G);lev[s]=0;dq=collections.deque([s])
 while dq:
  u=dq.popleft()
  for v,c,_ in G[u]:
   if c>0 and lev[v]<0:lev[v]=lev[u]+1;dq.append(v)
 if lev[t]<0:break
 it=[0]*len(G)
 def dfs(u,b):
  if u==t:return b
  while it[u]<len(G[u]):
   k=it[u];v,c,j=G[u][k]
   if c>0 and lev[v]==lev[u]+1:
    z=dfs(v,min(b,c))
    if z:G[u][k][1]-=z;G[v][j][1]+=z;return z
   it[u]+=1
  return 0
 while True:
  z=dfs(s,INF)
  if z==0:break
  flow+=z
selA=[i for i in range(na) if lev[i]>=0];selB=[j for j in range(nb) if lev[na+j]<0]
assert not any(i in selA and j in selB for i,j in edges)
new=w.copy();seen=set();gain=0
for g,S,T in [A[i] for i in selA]+[B[j] for j in selB]:
 assert not seen&T;seen|=T;gain+=g
 for v in S:new[v]^=1
after=sum(not any(new[v]==b for v,b in r) for r in rows);assert gain==total-flow==279-after and gain>=max(ga,gb)
print(json.dumps(dict(n=n,m=m,before=279,C3_gain=ga,C7_gain=gb,C3_positive_components=na,C7_positive_components=nb,conflict_edges=len(edges),flow=flow,chosen_C3=len(selA),chosen_C7=len(selB),combined_gain=gain,after=after,all_actual_rows_checked=m,word=new)))
