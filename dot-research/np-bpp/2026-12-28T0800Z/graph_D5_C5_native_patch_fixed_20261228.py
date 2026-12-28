import json,collections
import sympy as sp
from sympy.polys.matrices import DomainMatrix
from sympy import QQ
edges=[(0,1),(1,2),(2,3),(3,4),(0,4)]
patches=[(u,v,k) for u,v in edges for k in (0,1)]
N=6*len(patches); rows=[];external=[];cycles=[[] for _ in range(5)]
G=sp.zeros(N,5)
for p,(u,v,k) in enumerate(patches):
 a,b,c,d,e,f=range(6*p,6*p+6)
 rows.extend([(a,c,e),(a,d,f),(b,c,f),(b,d,e)])
 external.extend([[a,c,e],[b,d,f]])
 cycles[u].append((2*p,0,a));cycles[v].append((2*p+1,1,d))
 for i in (a,b):G[i,u]=1
 for i in (c,d):G[i,v]=1
 for i in (e,f):G[i,u]=G[i,v]=-1
for C in cycles:
 assert len(C)>=2
 for i,(rid,pos,old) in enumerate(C):
  assert external[rid][pos]==old
  external[rid][pos]=C[(i+1)%len(C)][2]
rows.extend(map(tuple,external))
assert len(rows)==N and len({tuple(sorted(r)) for r in rows})==N
assert all(len(set(r))==3 for r in rows)
deg=collections.Counter(v for row in rows for v in row);assert len(deg)==N and set(deg.values())=={3}
A=sp.zeros(N,N);adj=[[] for _ in range(2*N)]
for i,row in enumerate(rows):
 for j in row:A[i,j]=1;adj[i].append(N+j);adj[N+j].append(i)
assert A*G==sp.zeros(N,5)
seen={0};Q=[0]
while Q:
 i=Q.pop()
 for j in adj[i]:
  if j not in seen:seen.add(j);Q.append(j)
rank=int(DomainMatrix.from_Matrix(A).convert_to(QQ).rank())
R=sp.Matrix([[1,-1,0,0,0],[0,1,-1,0,0],[0,0,1,-1,0],[1,0,0,1,0],[-1,0,0,0,1]])
assert abs(R.det())==2
P=R*R.T;assert P.det()==4
H=G*P*G.T;assert all(H[i,i]==2 for i in range(N)) and all(v.is_Integer for v in H)
roots=G*R;assert all(sum(int(roots[i,j])**2 for j in range(5))==2 for i in range(N))
x=[int(i%6 in (4,5)) for i in range(N)];assert all(sum(x[j] for j in row)==1 for row in rows)
out={'N':N,'edges':edges,'patches':patches,'cycles':cycles,'rows':rows,'rank_A':rank,'rank_G':G.rank(),'nullity':N-rank,'connected_incidence_vertices':len(seen),'unique_rows':len({tuple(sorted(row)) for row in rows}),'degree':3,'root_anchor_matrix':[[int(z) for z in row] for row in R.tolist()],'gram':[[int(z) for z in row] for row in P.tolist()],'gram_det':int(P.det()),'actual_normal_gram_integer':True,'W':sum(x),'D':0}
print(json.dumps({k:v for k,v in out.items() if k not in ('rows','cycles','patches')},sort_keys=True))
open('/tmp/graph_D5_C5_native_patch_fixed_result_20261228.json','w').write(json.dumps(out,sort_keys=True))
