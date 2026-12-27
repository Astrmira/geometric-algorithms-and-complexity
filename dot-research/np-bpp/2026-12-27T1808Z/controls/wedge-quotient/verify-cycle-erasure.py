"""Independent actual fixed source free-erasure linear system for zero restricted cycle form."""
from pathlib import Path
import runpy,contextlib,io,itertools,json
with contextlib.redirect_stdout(io.StringIO()):
 d=runpy.run_path(str(Path(__file__).with_name("verify.py")))
edges,e,q,rank=d["edges"],d["e"],d["q"],d["rank"]
# Actual endpoint incidence maps pair edges to row parity.
E=[sum(1<<j for j,x in enumerate(edges) if i in x[:2]) for i in range(d["m"])]
def gf2kernel(A,n):
 piv={}
 for a in A:
  while a:
   j=a.bit_length()-1
   if j in piv:a^=piv[j]
   else:piv[j]=a;break
 out=[]
 for k in range(n):
  if k in piv:continue
  v=1<<k
  for j,a in sorted(piv.items()):
   if (a&v).bit_count()%2:v|=1<<j
  out.append(v)
 return out
K=gf2kernel(E,e)
free=[(i,j) for i in range(e) for j in range(i) if set(edges[i][:2])&set(edges[j][:2])]
fixed=[[int((max(i,j),min(i,j)) in q) for j in range(e)] for i in range(e)]
basis=[sum(x<<j for j,x in enumerate(row)) for row in fixed]
def bil(u,v,A):
 return sum((A[i]&v).bit_count()%2 for i in range(len(A)) if u>>i&1)%2
constraints=[]
for u,v in itertools.combinations(K,2):
 a=0
 for k,(i,j) in enumerate(free):
  if ((u>>i&1)*(v>>j&1) ^ (u>>j&1)*(v>>i&1)):a|=1<<k
 constraints.append((a,bil(u,v,basis)))
piv={}
sol=0
for a,b in constraints:
 while a:
  j=a.bit_length()-1
  if j in piv:
   c,f=piv[j];a^=c;b^=f
  else:piv[j]=(a,b);break
 else:
  if b:sol=None;break
if sol is not None:
 for j,(a,b) in sorted(piv.items()):
  if ((a&sol).bit_count()&1)^b:sol|=1<<j
 A=[row[:] for row in fixed]
 for k,(i,j) in enumerate(free):
  if sol>>k&1:A[i][j]^=1;A[j][i]^=1
 comp=[sum(x<<j for j,x in enumerate(row)) for row in A]
 assert all(bil(u,v,comp)==0 for u,v in itertools.combinations(K,2))
else:comp=None
print(json.dumps(dict(actual_pair_edges=e,endpoint_cycle_dim=len(K),free_pairs=len(free),constraints=len(constraints),constraint_rank=rank([a for a,b in constraints]),A0_feasible=(sol is not None),completed_full_rank=rank(comp) if comp else None)))
