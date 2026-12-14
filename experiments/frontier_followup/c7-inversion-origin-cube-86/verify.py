from pathlib import Path
from itertools import combinations,product

import sys,base64,gzip
p=Path(__file__).resolve().parent
r=Path(sys.argv[1])
root=r/'c7-inverted-86'
X=[tuple(map(int,l.split())) for l in (r/'c7-int32-621/grid.txt').read_text().splitlines()][:135]
V=[list(x)+[sum(q*q for q in x),1] for x in X]
U={6,8,11,12,13,15,18,19,24,27,31,32,34,37,41,47,49,50,52,53,55,65,66,67,70,81,84,86,87,89,91,92,94,98,99,100,104,105,106,107,109,112,115,117,123,124,128,129,130}
def det(M):
    if len(M)==1:return M[0][0]
    return sum((-1)**j*x*det([row[:j]+row[j+1:] for row in M[1:]]) for j,x in enumerate(M[0]))
bs=[]
for line in (p/'bases-10000.txt').read_text().splitlines():
    z=list(map(int,line.split()));A=[V[i] for i in z]
    T=tuple(sorted(set(z)&U)); dv=det(A); assert dv; sign=1 if dv>0 else -1
    rows=[]
    for i,ix in enumerate(z):
        C=A[:i]+A[i+1:]
        rows.append([(-1)**(i+j)*det([r[:j]+r[j+1:] for r in C])*sign*(1 if ix in U else -1) for j in range(5)])
    bs.append((T,rows))
alltrip=[(t,tuple(combinations(t,2))) for t in combinations(sorted(U),3)]
def up(w):
    ways=[set() for _ in range(16)]
    for ix,q in enumerate(product([-w,w],[-w,w],[-w,w],[0,3*w*w])):
        f=q+(1,)
        for T,L in bs:
            if all(sum(a*b for a,b in zip(row,f))>=0 for row in L): ways[ix].add(T)
    return min(sum(t in c or any(x in c for x in p) for t,p in alltrip) for c in ways)

assert all(max(map(abs,x))>10000 for x in X)
assert up(10000)==18424
print("Size 86 upper throughout [-10000,10000]^3; all sixteen lifted corners, 18424 triples")
inputs=[r/'c7-grid-strong-net-75/centers.tsv',
        *(r/'c7-grid-strong-net-compatibility'/s for s in ('cross.tsv.gz.b64','three-groups.tsv.gz.b64')),
        *(r/c/f for c,f in [
           ('c7-inverted-86','extra.txt'),('c7-vertical-optimum-phase','extra.txt'),
           ('c7-pole-cubes-78-79','extra78.txt'),('c7-pole-cubes-78-79','extra79.txt'),
           ('c7-pole-cubes-80-82','extra80.txt')])]
T=set(); w=5000
for path in inputs:
 text=gzip.decompress(base64.b64decode(path.read_bytes())).decode() if path.suffix=='.b64' else path.read_text()
 for row in text.splitlines():
  i,j,k,x,y,z,d=map(int,row.split()[:7]); assert 0<=i<j<k<135 and d
  m=abs(d); sgn=1 if d>0 else -1; triple=(i,j,k)
  q=[sgn*sum((m*a-b)**2 for a,b in zip(site,(x,y,z))) for site in X]
  cutoff=max(q[i] for i in triple)
  assert cutoff<min(h for j,h in enumerate(q) if j not in triple)
  if sgn*sum(max(0,abs(c)-sgn*m*w)**2 for c in (x,y,z))>cutoff:T.add(triple)
print(len(T),"certified triples throughout [-5000,5000]^3")
Path(sys.argv[2]).write_text("".join(" ".join(map(str,t))+"\n" for t in sorted(T)))
