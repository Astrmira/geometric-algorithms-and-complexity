from itertools import combinations
from pathlib import Path
import sys
p=Path(__file__).resolve().parent
r=Path(sys.argv[1]) if len(sys.argv)>1 else p.parent
X=[list(map(int,s.split())) for s in (r/'c7-int32-621/grid.txt').read_text().splitlines()][:135]
assert len(X)==135 and all(x[0] or x[1] for x in X)
V=[x+[sum(t*t for t in x),1] for x in X]
def det(M):
 if len(M)==1:return M[0][0]
 return sum((-1)**j*x*det([row[:j]+row[j+1:] for row in M[1:]]) for j,x in enumerate(M[0]))
from itertools import product
import base64,gzip
def dot(u,v):return sum(x*y for x,y in zip(u,v))
def check(n,z,w):
 U=set(map(int,(p/f'omitted{n}.txt').read_text().split()))
 assert len(U)==135-n and U<=set(range(135))
 assert all(max(abs(x),abs(y),abs(h-z))>w for x,y,h in X)
 corners=[[x,y,z+h,z*z+2*z*h+k,1] for x,y,h,k in product([-w,w],[-w,w],[-w,w],[0,3*w*w])]
 D=[]
 path=p/f'basis{n}.txt'
 for line in path.read_text().splitlines():
  v=list(map(int,line.split()))
  assert len(v)==len(set(v))==5 and min(v)>=0 and max(v)<135
  A=[V[i] for i in v]
  s=det(A)
  assert s
  rows=[]
  for i in range(5):
   k=1 if v[i] in U else -1
   C=A[:i]+A[i+1:]
   rows.append([(-1)**(i+j)*det([t[:j]+t[j+1:] for t in C])*k*(1 if s>0 else -1) for j in range(5)])
  T=tuple(sorted(U&set(v)))
  assert len(T) in (2,3)
  D.append((T,rows))
 count=0
 for f in corners:
  good={t for t,rows in D if all(dot(row,f)>=0 for row in rows)}
  for t in combinations(sorted(U),3):
   assert t in good or any(a in good for a in combinations(t,2))
   count+=1
 print(n,'upper',len(D),'bases',count,'corner-triples')
 T=set()
 for a,b,c,x,y,h,d in inputs(n):
  m=abs(d);s=1 if d>0 else -1
  assert 0<=a<b<c<135 and m
  t=(a,b,c)
  q=[s*sum((m*r-u)**2 for r,u in zip(row,[x,y,h])) for row in X]
  M=max(q[i] for i in t)
  assert M<min(q[j] for j in range(135) if j not in t)
  if s*sum(max(0,abs(r)-s*m*w)**2 for r in [x,y,h-m*z])>M:T.add(t)
 print(n,'lower',len(T),'uniform triples')
 if len(sys.argv)>2:
  with open(Path(sys.argv[2])/str(n),'w') as f:
   for t in sorted(T):print(*t,file=f)
def inputs(n):
 for f in [r/'c7-grid-strong-net-75/centers.tsv',*(r/'c7-grid-strong-net-compatibility'/s for s in ('cross.tsv.gz.b64','three-groups.tsv.gz.b64')),r/'c7-vertical-optimum-phase/extra.txt',r/'c7-pole-cubes-78-79/extra78.txt',r/'c7-pole-cubes-78-79/extra79.txt',p/'extra80.txt']:
  data=gzip.decompress(base64.b64decode(f.read_bytes())).decode() if f.suffix=='.b64' else f.read_text()
  for row in data.splitlines():yield tuple(map(int,row.split()[:7]))
check(80,-1050000,10000)
check(81,-700000,10000)
check(82,-300000,5000)
