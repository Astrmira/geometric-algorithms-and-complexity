"""Independent cycle Gram and bicycle-rank verification on predeclared actual 120-var stock."""
import json,sys,math
from collections import Counter
from pathlib import Path
raw=json.loads(Path(sys.argv[1]).read_text())
n=raw.get("n",120);rows=raw["rows"];m=len(rows)
assert all(len(row)==3 and len({v for v,b in row})==3 for row in rows)
degrees=[sum(v==u for row in rows for v,b in row) for u in range(n)]
assert all(d%2==1 for d in degrees)
dmax=max(degrees)
tmax=max(max(sum(v==u and b==q for row in rows for v,b in row) for q in [0,1]) for u in range(n))
E=[(v,n+i,int(b)) for i,row in enumerate(rows) for v,b in row]
V=n+m
adj=[[] for _ in range(V)];p=[-1]*V;dep=[0]*V;path=[0]*V;tree=set();c=0
for j,(u,v,b) in enumerate(E):adj[u].append((v,j));adj[v].append((u,j))
for root in range(V):
 if p[root]>=0:continue
 c+=1;p[root]=root;q=[root]
 for u in q:
  for v,j in adj[u]:
   if p[v]<0:p[v]=u;path[v]=path[u]^(1<<j);dep[v]=dep[u]+1;tree.add(j);q.append(v)
C=[path[u]^path[v]^(1<<j) for j,(u,v,b) in enumerate(E) if j not in tree]
def rank(A):
 p={}
 for a in A:
  while a:
   j=a.bit_length()-1
   if j in p:a^=p[j]
   else:p[j]=a;break
 return len(p)
G=[sum(((x&y).bit_count()%2)<<i for i,y in enumerate(C)) for x in C]
R=rank(G);beta=len(C)
A=[sum(1<<v for v,b in row) for row in rows]
At=[sum(((a>>v)&1)<<i for i,a in enumerate(A)) for v in range(n)]
P=[(1<<i)^sum(((x&y).bit_count()%2)<<j for j,y in enumerate(At)) for i,x in enumerate(At)]
rho=rank(P)
assert beta==len(E)-n-m+c
assert R==len(E)-2*n-m+2*c+rho
Q=[((x.bit_count()//2)+sum((1-b) for j,(u,v,b) in enumerate(E) if x>>j&1))%2 for x in C]
assert all(x.bit_count()%2==0 for x in C)
print(json.dumps(dict(n=n,m=m,edges=len(E),components=c,cycle_dimension=beta,polar_rank=R,rho=rho,basis_bad_cycles=sum(Q),max_degree=dmax,max_signed_degree=tmax,pure_variable_deletion_lower=math.ceil(R/(2*(dmax-1))),true_total_pin_lower=math.ceil(R/(2*(dmax-1+tmax))))))
