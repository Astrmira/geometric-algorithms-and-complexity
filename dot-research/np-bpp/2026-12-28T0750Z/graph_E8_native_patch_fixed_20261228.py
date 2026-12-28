import json, collections
import sympy as sp
from sympy.polys.matrices import DomainMatrix
from sympy import QQ
# Predeclared E8 Dynkin arms lengths 1,2,4 from center0.
edges=[(0,1),(0,2),(2,3),(0,4),(4,5),(5,6),(6,7)]
patches=[(u,v,k) for u,v in edges for k in (0,1)]
P=len(patches); N=6*P
rows=[]; external=[]; cycles=[[] for _ in range(8)]
G=sp.zeros(N,8)
for p,(u,v,k) in enumerate(patches):
 a,b,c,d,e,f=range(6*p,6*p+6)
 rows.extend([(a,c,e),(a,d,f),(b,c,f),(b,d,e)])
 external.extend([[a,c,e],[b,d,f]])
 cycles[u].append((2*p,0,a))
 cycles[v].append((2*p+1,1,d))
 for i in (a,b):G[i,u]=1
 for i in (c,d):G[i,v]=1
 for i in (e,f):G[i,u]=G[i,v]=-1
for cyc in cycles:
 assert len(cyc)>=2
 for i,(rid,pos,old) in enumerate(cyc):
  assert external[rid][pos]==old
  external[rid][pos]=cyc[(i+1)%len(cyc)][2]
rows.extend(map(tuple,external))
assert len(rows)==N and len({tuple(sorted(r)) for r in rows})==N and all(len(set(r))==3 for r in rows)
deg=collections.Counter(v for r in rows for v in r);assert len(deg)==N and set(deg.values())=={3}
A=sp.zeros(N,N);adj=[[] for _ in range(2*N)]
for i,r in enumerate(rows):
 for j in r:A[i,j]=1;adj[i].append(N+j);adj[N+j].append(i)
assert A*G==sp.zeros(N,8)
seen={0};Q=[0]
while Q:
 i=Q.pop()
 for j in adj[i]:
  if j not in seen:seen.add(j);Q.append(j)
rank=int(DomainMatrix.from_Matrix(A).convert_to(QQ).rank())
gram=sp.eye(8)*2
for u,v in edges:gram[u,v]=gram[v,u]=-1
assert all(gram[:i,:i].det()>0 for i in range(1,9))
assert gram.det()==1
H=G*gram*G.T;assert all(H[i,i]==2 for i in range(N)) and all(v.is_Integer for v in H)
x=[int(i%6 in (4,5)) for i in range(N)]
assert all(sum(x[j] for j in r)==1 for r in rows)
out={'N':N,'edges':edges,'patches':patches,'cycles':cycles,'rows':rows,'rank_A':rank,'rank_G':G.rank(),'nullity':N-rank,'connected_incidence_vertices':len(seen),'unique_rows':len({tuple(sorted(r)) for r in rows}),'degree':3,'gram':list(map(list,gram.tolist())),'gram_det':int(gram.det()),'actual_normal_gram_integer':True,'W':sum(x),'D':0}
# sympy integers to builtin
out['gram']=[[int(x) for x in r] for r in out['gram']]
print(json.dumps({k:v for k,v in out.items() if k not in ('rows','cycles','patches','gram')},sort_keys=True))
open('/tmp/graph_E8_native_patch_fixed_result_20261228.json','w').write(json.dumps(out,sort_keys=True))
