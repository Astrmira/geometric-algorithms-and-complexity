"""Independently check actual K3,3 Latin coloring rotation embedding and homology fibers."""
from itertools import permutations,combinations,product
import json
A=list(range(3)); B=list(range(3,6))
E=[(a,b,(a+b-3)%3) for a in A for b in B]
idx={frozenset((a,b)):i for i,(a,b,c) in enumerate(E)}
rot={v:list(B if v in A else A) for v in A+B}
faces=[];seen=set()
for a,b,c in E:
 for dart in [(a,b),(b,a)]:
  if dart in seen:continue
  d=dart;F=[0]*len(E)
  while d not in seen:
   seen.add(d);u,v=d
   F[idx[frozenset(d)]]+=1 if u in A else -1
   j=rot[v].index(u);d=(v,rot[v][(j+1)%3])
  assert d==dart
  faces.append(F)
assert len(faces)==3 and len(A+B)-len(E)+len(faces)==0
for face in faces:
 curl=[sum(face[i] for i,(_,_,c) in enumerate(E) if c==q) for q in range(3)]
 assert curl==[0,0,0]
PM=[set(idx[frozenset((i,3+p[i]))] for i in A) for p in permutations(A)]
def count(M):return [sum(E[i][2]==c for i in M) for c in range(3)]
assert count(PM[0])==[1,1,1]
# Difference null-homologous iff integer combination of bounded-face boundaries.
# On this fixed exact graph, each matching difference in [-1,1], adjacent face
# potential differences in [-1,1]; fixing face0=0 implies |h_i|<=2.
null=0;nonunit=0
for M,N in combinations(PM,2):
 z=[int(i in N)-int(i in M) for i in range(len(E))]
 same=any(z==[sum(h*F[i] for h,F in zip([0,a,b],faces)) for i in range(len(E))] for a,b in product(range(-2,3),repeat=2))
 if same:
  assert count(M)==count(N)
  null+=1
 if sum(abs(x-y) for x,y in zip(count(M),count(N)))>2:nonunit+=1
assert nonunit>0
print(json.dumps(dict(vertices=6,edges=9,faces=len(faces),genus=1,zero_curl_faces=len(faces),perfect_matchings=len(PM),pair_count=15,homologous_pairs=null,nonunit_count_difference_pairs=nonunit,identity_exact=True)))
