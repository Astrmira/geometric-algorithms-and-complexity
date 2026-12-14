from pathlib import Path
import sys,gzip,base64
p=Path(__file__).resolve().parent
r=Path(sys.argv[1]) if len(sys.argv)>1 else p.parent
X=[list(map(int,s.split())) for s in (r/'c7-int32-621/grid.txt').read_text().splitlines()][:135]
assert len(X)==135 and len({tuple(x) for x in X})==135 and all(any(x) and len(x)==3 for x in X)
def inputs():
 for f in [r/'c7-grid-strong-net-75/centers.tsv',*(r/'c7-grid-strong-net-compatibility'/s for s in ('cross.tsv.gz.b64','three-groups.tsv.gz.b64'))]:
  data=gzip.decompress(base64.b64decode(f.read_bytes())).decode() if f.suffix=='.b64' else f.read_text()
  for row in data.splitlines():
   a,b,c,x,y,z,d,n,m=map(int,row.split())
   if m*(x*x+y*y+z*z)>n*d*d:yield (a,b,c,x,y,z,d)
 for row in (p/'extra.txt').read_text().splitlines():
  yield tuple(map(int,row.split()))
T=set()
for a,b,c,x,y,z,k in inputs():
 t=(a,b,c)
 assert 0<=a<b<c<135 and k
 d=abs(k)
 q=[(1 if k>0 else -1)*sum((u*d-v)**2 for u,v in zip(w,(x,y,z))) for w in X+[[0]*3]]
 assert max(q[i] for i in t)<min(q[j] for j in range(136) if j not in t)
 T.add(t)
print(len(T),'distinct triples')
from itertools import combinations
U={6,8,11,12,13,15,18,19,24,27,31,32,34,37,41,47,49,50,52,53,55,65,66,67,70,81,84,86,87,89,91,92,94,98,99,100,104,105,106,107,109,112,115,117,123,124,128,129,130}
W=[x+[sum(q*q for q in x)] for x in X]
def det(M):
 if len(M)==1:return M[0][0]
 return sum((-1)**j*x*det([row[:j]+row[j+1:] for row in M[1:]]) for j,x in enumerate(M[0]))
P=set()
for row in (p/'supports.txt').read_text().splitlines():
 *v,m=map(int,row.split())
 assert len(v)==len(set(v))==5 and 0<=min(v)<=max(v)<135 and 2<=m<=3
 assert set(v[:m])<=U and U.isdisjoint(v[m:])
 pts=[W[i] for i in v];w=[(-1)**h*det(pts[:h]+pts[h+1:]) for h in range(5)]
 assert all(w) and all((k*w[0]>0)==(i in U) for i,k in zip(v,w)) and sum(w)*w[0]>=0
 assert all(sum(a*b for a,b in zip(w,c))==0 for c in zip(*pts))
 P.add(tuple(sorted(v[:m])))
assert len(U)==49 and len(P)==1049
for t in combinations(sorted(U),3):
 assert t in P or any(a in P for a in combinations(t,2))
print(len(U),'omitted;',len(P),'exact supports; all 18424 triples covered; size 86 net')
assert len(T)==6732
if len(sys.argv)>2:
 with open(sys.argv[2],'w') as f:
  for t in sorted(T):print(*t,file=f)
M=[1,1,1]
def valid(a,b,c,e,h):
 return abs(a)*M[0]+abs(b)*M[1]+abs(c)*M[2]+max(e,0)*sum(m*m for m in M)<h
def test():
 for a,b,c,x,y,z,k in inputs():
  d=abs(k)
  if not valid(2*d*x,2*d*y,2*d*z,d*d if k<0 else 0,min((1 if k>0 else -1)*(2*d*(x*X[i][0]+y*X[i][1]+z*X[i][2])-d*d*W[i][-1]) for i in (a,b,c))):return False
 for row in (p/'supports.txt').read_text().splitlines():
  *v,m=map(int,row.split())
  A=[W[i]+[1] for i in v]
  assert det(A)!=0
  for i in range(5):
   C=A[:i]+A[i+1:]
   a,b,c,e,h=[(-1)**(i+j)*det([t[:j]+t[j+1:] for t in C]) for j in range(5)]
   if not valid(a,b,c,-e if h>0 else e,abs(h)):return False
 return True
assert all(max(map(abs,x))>1 for x in X) and test()
print('Uniform for all inversion poles in [-1,1]^3')
