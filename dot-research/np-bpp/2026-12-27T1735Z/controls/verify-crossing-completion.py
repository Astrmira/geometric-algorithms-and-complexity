"""Independent fixed-order bounded-erasure alternating rank completion check."""
import contextlib,io,runpy,json
from pathlib import Path
with contextlib.redirect_stdout(io.StringIO()):
 d=runpy.run_path(str(Path(__file__).with_name('verify-pfaffian-witness.py')))
edges,e,q,rank=d['edges'],d['e'],d['q'],d['rank']
fixed=[[int((max(i,j),min(i,j)) in q) for j in range(e)] for i in range(e)]
share=lambda i,j:bool(set(edges[i][:2])&set(edges[j][:2]))
def inverse(A):
 n=len(A);b=[sum(x<<j for j,x in enumerate(row))|(1<<(n+i)) for i,row in enumerate(A)]
 for j in range(n):
  k=next(k for k in range(j,n) if b[k]>>j&1);b[j],b[k]=b[k],b[j]
  for i in range(n):
   if i!=j and b[i]>>j&1:b[i]^=b[j]
 return [[(b[i]>>(n+j))&1 for j in range(n)] for i in range(n)]
P=[]
while True:
 inv=inverse([[fixed[i][j] for j in P] for i in P])
 G=[i for i in range(e) if i not in P and all(not share(i,j) for j in P)]
 def pred(i,j):return sum(fixed[i][a]*inv[u][v]*fixed[b][j] for u,a in enumerate(P) for v,b in enumerate(P))%2
 bad=next(((i,j) for i in G for j in G if i<j and not share(i,j) and fixed[i][j]^pred(i,j)),None)
 if bad is None:break
 P.extend(bad)
A=[r[:] for r in fixed]
for i in G:
 for j in G:
  if i<j and share(i,j):A[i][j]=A[j][i]=pred(i,j)
def matrix_rank(A):return rank([sum(x<<j for j,x in enumerate(row)) for row in A])
R=matrix_rank(A);R0=matrix_rank(fixed)
D=max(sum(i!=j and share(i,j) for j in range(e)) for i in range(e))
assert R<=len(P)*(1+2*D) and R0>=len(P)
for i in range(e):
 for j in range(e):
  if not share(i,j):assert A[i][j]==fixed[i][j]
# Complete quadratic values agree on every actual matching (no shared physical row).
checked=0
from itertools import combinations
for k in range(3):
 for M in combinations(range(e),k):
  endpoints=[u for i in M for u in edges[i][:2]]
  if len(set(endpoints))!=len(endpoints):continue
  assert sum(A[i][j] for i,j in combinations(M,2))%2==sum(fixed[i][j] for i,j in combinations(M,2))%2
  checked+=1
print(json.dumps(dict(original_crossing_rank=R0,fixed_matching_pivot=len(P),completed_rank=R,max_free_degree=D,actual_matchings_checked=checked,rank_bound=len(P)*(1+2*D))))
