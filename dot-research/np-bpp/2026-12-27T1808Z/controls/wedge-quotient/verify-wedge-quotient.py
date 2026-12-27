"""Exact GF2 free-wedge quotient, character counting, and minimal residual cycle form on fixed source."""
from pathlib import Path
import runpy,contextlib,io,itertools,json
with contextlib.redirect_stdout(io.StringIO()):
 d=runpy.run_path(str(Path(__file__).with_name('verify-cycle-erasure.py')))
rank,K,free,basis,e,bil=[d[k] for k in ('rank','K','free','basis','e','bil')]
beta=len(K);coords=list(itertools.combinations(range(beta),2));D=len(coords)
A=sum(bil(K[i],K[j],basis)<<z for z,(i,j) in enumerate(coords))
L=[]
for i,j in free:
 w=0
 for z,(u,v) in enumerate(coords):
  a,b=K[u],K[v]
  w|=(((a>>i&1)*(b>>j&1))^((a>>j&1)*(b>>i&1)))<<z
 L.append(w)
def ker(A,n):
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
Dual=ker(L,D);q=len(Dual)
target=sum(((w&A).bit_count()%2)<<i for i,w in enumerate(Dual))
def mat(w):
 M=[0]*beta
 for z,(i,j) in enumerate(coords):
  if w>>z&1:M[i]|=1<<j;M[j]|=1<<i
 return M
characters=[]
for mask in range(1<<q):
 w=0
 for i,v in enumerate(Dual):
  if mask>>i&1:w^=v
 characters.append((1<<(2*beta-rank(mat(w)))))
counts=[sum((-1)**((t&a).bit_count()%2)*z for a,z in enumerate(characters))//(1<<q) for t in range(1<<q)]
assert sum(counts)==1<<(2*beta) and min(counts)>=0
# Independent direct class counts by each u and the actual linear image of v.
Ms=[mat(w) for w in Dual]
direct=[0]*(1<<q)
for u in range(1<<beta):
 # Each v coordinate gives syndrome column.
 columns=[sum(((M[j]&u).bit_count()%2)<<i for i,M in enumerate(Ms)) for j in range(beta)]
 image={0}
 for c in columns:image|={x^c for x in image}
 for t in image:direct[t]+=(1<<beta)//len(image)
assert counts==direct
# Exact minimal number of wedges by positive convolution coefficient.
least=next(k for k in range(beta//2+1) if sum((-1)**((target&a).bit_count()%2)*z**k for a,z in enumerate(characters))>0)
assert least>0
print(json.dumps(dict(beta=beta,alternating_coordinates=D,free_wedge_rank=rank(L),quotient_dim=q,target=target,counts=counts,min_wedge_count=least,min_attainable_cycle_rank=2*least,all_character_counts_verified=True)))
