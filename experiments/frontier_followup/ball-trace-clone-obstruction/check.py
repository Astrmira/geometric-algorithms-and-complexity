from fractions import Fraction as F
from itertools import combinations,permutations
from math import prod
from pathlib import Path
import sys
root=Path(sys.argv[1])
sys.path.insert(0,str(root/'experiments/three_point_balls'))
from lower import POINTS,witnesses,trace
P=POINTS
n=len(P)
classes={r:witnesses(P,r)for r in (2,3)}
for r,T in classes.items():
 assert all(trace(b,P)==E for E,b in T.items())
assert [len(classes[r])for r in (2,3)]==[82,178]
om=[q for q in combinations(range(n),4)if not any(t in classes[3]for t in combinations(q,3))]
assert len(om)==198
adj={i:[q for q in om if i in q and all(tuple(sorted((i,j)))not in classes[2]for j in q if j!=i)]for i in range(n)}
assert [i for i in adj if adj[i]]==[5,9,10,11,13]

PM={d:[(p,(-1)**sum(p[i]>p[j]for i in range(d)for j in range(i+1,d)))for p in permutations(range(d))]for d in (3,4,5)}
def det(A):return sum(s*prod(A[i][p[i]]for i in range(len(A)))for p,s in PM[len(A)])
def sub(A,i,k):return [[s for j,s in enumerate(z)if j!=k]for l,z in enumerate(A)if l!=i]
radius={p:F(1)for p in adj if adj[p]}
for d in (4,5):
 for Q in combinations(range(n),d):
  A=[(1,*P[i],sum(x*x for x in P[i]))[:d]for i in Q]
  D=det(A);assert D!=0
  for i,p in enumerate(Q):
   if p not in radius:continue
   co=[(-1)**(i+j)*det(sub(A,i,j)) for j in range(1,d)]
   if d==4:L=sum(map(abs,co))
   else:
    L=sum(abs(c+2*x*co[-1])for c,x in zip(co[:3],P[p]))+3*abs(co[-1])
   radius[p]=min(radius[p],F(abs(D),2*max(1,L)))
print('Exhaustive ordinary 3D ball order-cell catalogue of cited 15 sites: pairs=82, triples=178, independent four-sets=198.')
for p,r in radius.items():
 assert r>=F(1,2000)
 print(p,P[p],adj[p][0],len(adj[p]),r)
print('Uniform radius 1/2000 works for all five exact replacement neighborhoods.')
