"""Independent exact total relaxed altern. rank over free matching pairs and endpoint corrections."""
from pathlib import Path
import runpy,contextlib,io,itertools,json
with contextlib.redirect_stdout(io.StringIO()):
 d=runpy.run_path(str(Path(__file__).with_name('verify-wedge-quotient.py')))
e,rank,ker,free=[d[k] for k in ('e','rank','ker','free')]
E,fixed=[d['d'][k] for k in ('E','fixed')]
coords=list(itertools.combinations(range(e),2));K=len(coords);pos={ij:i for i,ij in enumerate(coords)}
L=[1<<pos[min(i,j),max(i,j)] for i,j in free]
for u,v in itertools.combinations(E,2):
 w=sum((((u>>i&1)*(v>>j&1))^((u>>j&1)*(v>>i&1)))<<k for k,(i,j) in enumerate(coords))
 L.append(w)
A=sum(fixed[i][j]<<k for k,(i,j) in enumerate(coords))
D=ker(L,K);q=len(D)
t=sum(((A&w).bit_count()%2)<<i for i,w in enumerate(D))
def mat(w):
 M=[0]*e
 for k,(i,j) in enumerate(coords):
  if w>>k&1:M[i]|=1<<j;M[j]|=1<<i
 return M
chars=[]
for a in range(1<<q):
 w=0
 for i,z in enumerate(D):
  if a>>i&1:w^=z
 chars.append(1<<(2*e-rank(mat(w))))
def N(k):
 s=sum((-1)**((a&t).bit_count()%2)*x**k for a,x in enumerate(chars))
 assert s%(1<<q)==0
 return s//(1<<q)
k=next(i for i in range(e//2+1) if N(i)>0)
print(json.dumps(dict(edges=e,alternating_coordinates=K,free_plus_endpoint_rank=rank(L),quotient_dim=q,target=t,min_wedge_count=k,relaxed_min_total_rank=2*k,count_previous=N(k-1) if k else 0,count_at_min=N(k),realization_scope="arbitrary endpoint form; row order must separately be realized")))
