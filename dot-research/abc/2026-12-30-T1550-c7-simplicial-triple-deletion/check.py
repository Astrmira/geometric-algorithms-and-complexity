
#!/usr/bin/env python3
from itertools import combinations,product
from fractions import Fraction as F
from pathlib import Path
import json
def det(A):
 A=[list(map(int,a)) for a in A];n=len(A);s=1;d=1
 for i in range(n-1):
  k=next((k for k in range(i,n) if A[k][i]),None)
  if k is None:return 0
  if i!=k:A[i],A[k]=A[k],A[i];s=-s
  p=A[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    x=A[j][k]*p-A[j][i]*A[i][k];assert x%d==0;A[j][k]=x//d
  d=p
 return s*A[-1][-1]
def norm(x):return sum(a*a for a in x)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def check(cert):
 raw=[list(map(int,l.split())) for l in cert.splitlines()];D=raw[0][0];X=raw[1:22];n=len(X);N=n+1
 # Physical rational sites scaled by D; clear homogeneous row denominators by D².
 R=[tuple(2*D*x for x in p)+(norm(p)-D*D,norm(p)+D*D)for p in X]+[(0,0,0,1,1)]
 Q={q:det([R[i] for i in q]) for q in combinations(range(N),5)}
 assert all(Q.values())
 facets={};deleted=[{} for _ in range(n)];support=0
 for I in combinations(range(N),4):
  sub=[R[i]for i in I]
  v=tuple((-1)**k*det([[a[j]for j in range(5)if j!=k]for a in sub])for k in range(5))
  a=[j for j in range(N)if j not in I and dot(v,R[j])>0]
  b=[j for j in range(N)if j not in I and dot(v,R[j])<0]
  assert len(a)+len(b)==N-4;support+=N-4
  if not b:facets[I]=v
  elif not a:facets[I]=tuple(-x for x in v)
  elif len(b)==1 and b[0]<n:deleted[b[0]][I]=v
  elif len(a)==1 and a[0]<n:deleted[a[0]][I]=tuple(-x for x in v)
 E={e for I in facets for e in combinations(I,2)}
 tri={e for I in facets for e in combinations(I,3)if n not in e}
 newedges=[{e for I in D1 for e in combinations(I,2)if e not in E}for D1 in deleted]
 good=set(tri);path={}
 for c,EE in enumerate(newedges):
  for a,b in EE:
   if n in (a,b):continue
   q=tuple(sorted((a,b,c)));assert q not in tri
   assert q not in path
   path[q]=(c,(a,b));good.add(q)
 # Independently enumerate all forbidden triple caps from exact affine six-circuits.
 U=set(combinations(range(n),3));bad=set();circs=0;side2=0;side3=0;rels=0
 for C in combinations(range(N),6):
  w=[(-1)**i*Q[C[:i]+C[i+1:]]for i in range(6)];circs+=1
  for k in range(5):
   assert sum(a*R[i][k]for a,i in zip(w,C))==0;rels+=1
  P=tuple(i for i,a in zip(C,w)if a>0);M=tuple(i for i,a in zip(C,w)if a<0)
  assert min(len(P),len(M))>=2
  for A,B in [(P,M),(M,P)]:
   if n in A:continue
   if len(A)==2:
    side2+=1
    for k in range(n):
     if k not in C:bad.add(tuple(sorted(A+(k,))))
   elif len(A)==3:
    side3+=1;bad.add(A)
 assert U-bad==good and bad.isdisjoint(good)
 # Explicit ordinary ball for each positive triple, by supporting facets of full or deletion hull.
 powchecks=0;contacts=0
 for T in sorted(good):
  if T in tri:
   vv=[v for I,v in facets.items()if set(T)<=set(I)]
  else:
   c,e=path[T];vv=[v for I,v in deleted[c].items()if set(e)<=set(I)]
  assert vv
  v=tuple(sum(x[k]for x in vv)for k in range(5));a=v[3]+v[4];assert a>0
  PP=[F(dot(v,p),a*D*D)for p in R[:n]]
  if T in tri:assert all((p==0 if i in T else p>0)for i,p in enumerate(PP))
  else:
   c,e=path[T];assert all((p==0 if i in e else p<0 if i==c else p>0)for i,p in enumerate(PP))
  c=tuple(F(-x,a)for x in v[:3]);S=F(v[4]-v[3],a);rr=norm(c)-S;assert rr>0
  eps=min(p for i,p in enumerate(PP)if i not in T)/2
  for i,x in enumerate(X):
   p=norm(tuple(F(y,D)-u for y,u in zip(x,c)))-rr;assert p==PP[i]
   p-=eps;assert p<0 if i in T else p>0;powchecks+=1
  contacts+=1
 req={tuple([i,7+j,14+4*(i+j)%7]):(i,j)for i,j in product(range(7),repeat=2)}
 rtri=[req[T]for T in tri if T in req];rpath=[req[T]for T in path if T in req]
 rbad=[req[T]for T in bad if T in req]
 original={tuple(r[:2])for r in raw[22:]};assert set(rtri+rpath)==original
 return dict(physical_labels=n,homogeneous_affine_minors=len(Q),literal_facet_signs=support,original_facets=len(facets),original_edges=len(E),new_deletion_facets=sum(map(len,deleted)),new_deletion_edges=sum(map(len,newedges)),ordinary_triple_catalog=len(good),triangular_faces=len(tri),deletion_edge_path_triples=len(path),forbidden_triples=len(bad),six_row_circuits=circs,side2_physical=side2,side3_physical=side3,weighted_homogeneous_relations=rels,explicit_ordinary_ball_certificates=contacts,literal_power_signs=powchecks,Latin_triangles=len(rtri),Latin_paths=len(rpath),Latin_missing=sorted(rbad),Latin_missing_original_edges=[sum(e in E for e in combinations((i,7+j,14+4*(i+j)%7),2))for i,j in sorted(rbad)])
if __name__=="__main__":
 root=Path(__file__).resolve().parent
 print(json.dumps(check((root/"cert.txt").read_text()),indent=2,sort_keys=True))
