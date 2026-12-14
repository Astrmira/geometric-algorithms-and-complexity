"""Verify cross-group deficit inequalities, then sum the deficiencies."""
from pathlib import Path
from itertools import combinations,product
import gzip,base64
P=Path(__file__).resolve().parent
S=[tuple(map(int,l.split())) for l in (P.parent/'c7-int32-621/grid.txt').read_text().splitlines()][:135]
G=list(map(int,(P.parent/'c7-grid-strong-net-75/groups.txt').read_text().split()))
V=[[i for i in range(135) if G[i]==g] for g in range(5)]
M=(13,12,12,14,12)
Q={(0,1):1,(0,2):2,(0,3):3,(0,4):2,(1,2):1,(1,3):1,(1,4):2,(2,3):0,(2,4):2,(3,4):3}
def read(f):
 seen=set()
 data=gzip.decompress(base64.b64decode(f.read_bytes())).decode() if f.suffix==".b64" else f.read_text()
 for l in data.splitlines():
  a,b,c,x,y,z,d,num,den=map(int,l.split())
  T=(a,b,c)
  assert 0<=a<b<c<135 and T not in seen and num>0 and d>0 and den==2*d*d
  seen.add(T)
  for i,(u,v,w) in enumerate(S):
   n=2*((d*u-x)**2+(d*v-y)**2+(d*w-z)**2)
   assert n!=num and (n<num)==(i in T)
  yield T
E=list(read(P.parent/'c7-grid-strong-net-75/centers.tsv'))
F=list(read(P/'cross.tsv.gz.b64'))
assert all(len({G[i] for i in t})==1 for t in E)
assert all(len({G[i] for i in t})==2 for t in F)
B=[[0]*135 for _ in range(135)]
for a,b,c in E+F:
 for v,w,t in ((a,b,c),(a,c,b),(b,c,a)):
  B[v][w]|=1<<t
  B[w][v]|=1<<t
def enum(g,k):
 Vg=V[g]
 freq={i:sum(bool(B[i][j]&(1<<h)) for j,h in combinations(Vg,2)) for i in Vg}
 W=sorted(Vg,key=lambda i:-freq[i])
 def dfs(i,A,C,j,H,forbid):
  if j==0:
   yield A,forbid
   return
  if C.bit_count()<j:return
  while not C>>W[i]&1:i+=1
  v=W[i];t=1<<v;C^=t
  new=0
  for a in H:new|=B[v][a]
  yield from dfs(i+1,A|t,C&~new,j-1,H+[v],forbid|new)
  yield from dfs(i+1,A,C,j,H,forbid)
 return tuple(dfs(0,0,sum(1<<i for i in Vg),k,[],0))
assert all(not enum(g,m+1) for g,m in enumerate(M))
N=[[enum(g,m-d) for d in range(6)] for g,m in enumerate(M)]
for (g,h),k in Q.items():
 cases=0
 for i in range(k):
  for j in range(k-i):
   for a,ban_a in N[g][i]:
    for b,ban_b in N[h][j]:
     assert a&ban_b or b&ban_a,(g,h,i,j)
     cases+=1
 print(g,h,k,cases)
assert all(not all(a[i]+a[j]>=q for (i,j),q in Q.items()) for a in product(range(6),repeat=5) if sum(a)<=5)
def feasible(families):
    if not families:return True
    i=min(range(len(families)),key=lambda j:len(families[j]))
    other=sorted((f for j,f in enumerate(families) if j!=i),key=len)
    for x,bx in families[i]:
        reduced=[]
        for f in other:
            w=tuple((y,by) for y,by in f if not (x&by or y&bx))
            if not w:break
            reduced.append(w)
        else:
            if feasible(reduced):return True
    return False
for k in (6,7,8,9):
    ns=0
    for a in product(range(k+1),repeat=5):
        if sum(a)!=k or not all(a[i]+a[j]>=n for (i,j),n in Q.items()):continue
        ns+=1
        assert all(d<6 for d in a),a
        assert not feasible([N[i][d] for i,d in enumerate(a)]),a
    print('deficit',k,'pair-feasible patterns',ns,'global compatible zero')
print(len(F),'cross traces; total deficit at least ten; all-ball net at least 82')
