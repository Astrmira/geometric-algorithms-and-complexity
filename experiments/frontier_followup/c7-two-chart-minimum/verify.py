"""Exact dual and primal certificates for the additional-cap teaching number."""
import sys
from pathlib import Path
from itertools import combinations
p=Path(__file__).resolve().parent
r=Path(sys.argv[1]) if len(sys.argv)>1 else p.parent
base=Path(sys.argv[2]) if len(sys.argv)>2 else r/'c7-signed-optima'
X=[tuple(map(int,l.split())) for l in (r/'c7-int32-621/grid.txt').read_text().splitlines()][:135]
V=[[*x,sum(v*v for v in x),1] for x in X]
assert len(X)==135 and min(v[3] for v in V)>0
E=[]
for i,row in enumerate((base/'outside.txt').read_text().splitlines()):
 if i not in (0,5,7):continue
 a,b,c,x,y,z=map(int,row.split())
 T={a,b,c}
 q=[sum((10**6*v-w)**2 for v,w in zip(t,[x,y,z])) for t in X]
 assert len(T)==3 and min(q[i] for i in T)>max(x*x+y*y+z*z,max(q[i] for i in range(135) if i not in T))
 E.append(T)
assert len(E)==3
print('Three strict exterior triples excluding the origin:',*[sorted(t) for t in E])
def det(M):
 if len(M)==1:return M[0][0]
 return sum((-1)**j*x*det([row[:j]+row[j+1:] for row in M[1:]]) for j,x in enumerate(M[0]))
C=[]
for path in [base/'all-circuits.txt',p/'supports.txt']:
 for line in path.read_text().splitlines():
  *v,k=map(int,line.split())
  m=len(v)
  assert len(set(v))==m and m in (5,6) and min(v)>=0 and max(v)<135 and k in (2,3)
  W=[V[i] if m==6 else [*X[i],1] for i in v]
  b=[(-1)**i*det(W[:i]+W[i+1:]) for i in range(m)]
  assert all(b) and all((x*b[0]>0)==(i<k) for i,x in enumerate(b))
  assert all(sum(v*w for v,w in zip(col,b))==0 for col in zip(*W))
  assert m==6 or b[0]*sum(x*V[i][3] for x,i in zip(b,v))>=0
  C.append((tuple(sorted(v[:k])),set(v[k:]),m))
L=[{i for i in range(135) if a>>i&1} for a in (17386395810695432478136030558902181472577,7858605572594895253235533069611017611328,16343736552663213747068924722705072437312)]
def cover(U,m):
 K={t for t,B,n in C if n>=m and set(t)<=U and U.isdisjoint(B)}
 for t in combinations(sorted(U),3):
  assert t in K or any(a in K for a in combinations(t,2))
for u in L:
 assert len(u)==48 and sum(t<=u for t in E)==1
 cover(u,5)
for u,v in combinations(L,2):
 cover(u&v,6)
print('Three ordinary optimum omissions fail universality. Pairwise intersections certified cap-free at threshold three:',*[len(u&v) for u,v in combinations(L,2)])
if len(sys.argv)>3:
 G=list(map(int,(r/'c7-grid-strong-net-75/groups.txt').read_text().split()))
 A=[[i for i in range(135) if G[i]==g] for g in range(5)]
 rows=Path(sys.argv[3]).read_text().splitlines()
 assert rows[-1]=='deficit 15 patterns 1744 nodes 1055021'
 H={frozenset(i for g,m in enumerate(map(int,row.split())) for j,i in enumerate(A[g]) if m>>j&1) for row in rows[:-1]}
 F={frozenset(map(int,l.split())) for l in (base/'nets.txt').read_text().splitlines()}
 assert len(H)==10033 and len(F)==16 and F=={U for U in H if not any(t<=U for t in E)}
 print('Three traces suffice:',len(H),'to',len(F))
