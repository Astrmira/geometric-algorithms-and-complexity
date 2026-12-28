import itertools, json, collections
import sympy as sp
from sympy.polys.matrices import DomainMatrix
from sympy import QQ
m=8
def e(i): return tuple(int(j==i) for j in range(m))
def add(a,b): return tuple(x+y for x,y in zip(a,b))
def scale(k,a): return tuple(k*x for x in a)
def minus(a,b): return add(a,scale(-1,b))
def dot(a,b): return sum(x*y for x,y in zip(a,b))
# doubled E8 roots
roots=[]
for i,j in itertools.combinations(range(m),2):
 for a,b in itertools.product((-2,2),repeat=2):roots.append(add(scale(a,e(i)),scale(b,e(j))))
for a in itertools.product((-1,1),repeat=m):
 if a.count(-1)%2==0:roots.append(a)
roots=sorted(set(roots)); assert len(roots)==240 and all(dot(x,x)==8 for x in roots)
ids={r:i for i,r in enumerate(roots)}
# Predeclared four mutually orthogonal A2 pairs in doubled coordinates
pairs=[
 (scale(2,minus(e(0),e(1))),scale(2,minus(e(1),e(2)))),
 (scale(2,minus(e(3),e(4))),scale(2,minus(e(4),e(5)))),
 (scale(2,minus(e(6),e(7))),(-1,-1,-1,1,1,1,-1,1)),
 (scale(2,add(e(6),e(7))),(1,1,1,1,1,1,-1,-1))]
for i,(a,b) in enumerate(pairs):
 assert a in ids and b in ids and dot(a,b)==-4
 for c,d in pairs[:i]: assert all(dot(x,y)==0 for x in (a,b) for y in (c,d))
def refl(x,r):
 t=dot(x,r);assert t%4==0
 return minus(x,scale(t//4,r))
def g(x):
 for a,b in pairs:x=refl(refl(x,b),a)
 return x
def P(x,j): # e_i -> e_{i+j mod8}
 return tuple(x[(i-j)%m] for i in range(m))
parts=[]
for j in range(3):
 def g_j(x):return P(g(P(x,-j)),j)
 seen=set(); rows=[]
 for x in roots:
  y=g_j(x);z=g_j(y)
  assert y in ids and z in ids and x!=y and y!=z and z!=x and g_j(z)==x
  assert add(add(x,y),z)==(0,)*m
  if x in seen:continue
  R=tuple(sorted((ids[x],ids[y],ids[z])));rows.append(R);seen.update((x,y,z))
 assert len(rows)==80 and len(seen)==240
 parts.append(sorted(rows))
rows=[r for part in parts for r in part]
counts=collections.Counter(rows); deg=collections.Counter(e for r in rows for e in r)
assert len(rows)==240 and set(deg.values())=={3}
N=240; adj=[[] for _ in range(2*N)]
A=sp.zeros(N,N)
for i,R in enumerate(rows):
 for e in R:A[i,e]=1;adj[i].append(N+e);adj[N+e].append(i)
seen={0};Q=[0]
while Q:
 x=Q.pop()
 for y in adj[x]:
  if y not in seen:seen.add(y);Q.append(y)
G=sp.Matrix(roots);assert A*G==sp.zeros(N,m)
dr=DomainMatrix.from_Matrix(A).convert_to(QQ).rank()
out={'N':N,'roots':roots,'A2_pairs':pairs,'parts':parts,'unique_rows':len(counts),'duplicate_row_count':sum(v-1 for v in counts.values()),'max_scope_multiplicity':max(counts.values()),'all_material_degree3':True,'incidence_connected_vertices':len(seen),'rational_rank_A':int(dr),'rank_G':G.rank(),'nullity':N-int(dr),'pair_partition_intersections':[len(set(parts[i])&set(parts[j])) for i,j in itertools.combinations(range(3),2)]}
print(json.dumps({k:v for k,v in out.items() if k not in ('roots','parts')},sort_keys=True))
open('/tmp/graph_E8_three_partition_fixed_result_20261228.json','w').write(json.dumps(out,sort_keys=True))
