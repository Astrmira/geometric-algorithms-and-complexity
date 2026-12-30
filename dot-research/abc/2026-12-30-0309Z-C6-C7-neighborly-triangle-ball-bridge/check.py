#!/usr/bin/env python3
from itertools import combinations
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
    x=A[j][k]*p-A[j][i]*A[i][k]
    assert x%d==0;A[j][k]=x//d
  d=p
 return s*A[-1][-1]
def norm(p):return sum(x*x for x in p)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def check(stock):
 X=stock["physical_coordinates"];n=len(X);N=n+1
 assert N==17
 R=[tuple(2*x for x in p)+(norm(p)-1,norm(p)+1)for p in X]+[(0,0,0,1,1)]
 Q={q:det([R[i] for i in q]) for q in combinations(range(N),5)}
 assert all(Q.values())
 facets={};signs=0
 for I in combinations(range(N),4):
  A=[R[i] for i in I];v=tuple((-1)**k*det([[a[j] for j in range(5) if j!=k] for a in A]) for k in range(5))
  a=[dot(v,R[j])for j in range(N)if j not in I];signs+=len(a);assert all(a)
  if min(a)>0:facets[I]=v
  elif max(a)<0:facets[I]=tuple(-x for x in v)
 assert set(facets)==set(map(tuple,stock["facets"])) and len(facets)==119
 pairs={e for I in facets for e in combinations(I,2)}
 assert len(pairs)==N*(N-1)//2
 triangles={e for I in facets for e in combinations(I,3) if n not in e}
 forbid=set();circuits=0;relations=0
 for C in combinations(range(N),6):
  w=[(-1)**i*Q[C[:i]+C[i+1:]] for i in range(6)];circuits+=1
  for k in range(5):
   assert sum(a*R[i][k]for a,i in zip(w,C))==0
   relations+=1
  pos=tuple(i for i,a in zip(C,w)if a>0);neg=tuple(i for i,a in zip(C,w)if a<0)
  assert len(pos)==len(neg)==3
  for J in [pos,neg]:
   if n not in J:forbid.add(J)
 U=set(combinations(range(n),3));assert U-forbid==triangles and triangles.isdisjoint(forbid)
 contacts=0;supports=0;totalPower=0
 for I in triangles:
  vv=[v for J,v in facets.items() if set(I)<=set(J)]
  v=tuple(sum(a[k]for a in vv)for k in range(5));a=v[3]+v[4]
  assert a>0
  power=[F(dot(v,p),a)for p in R[:n]]
  for k,x in enumerate(power):
   assert (x==0 if k in I else x>0);supports+=1
  c=tuple(F(-x,a)for x in v[:3]);S=F(v[4]-v[3],a)
  rr=norm(c)-S;assert rr>0
  e=min(x for k,x in enumerate(power)if k not in I)/2
  for k,p in enumerate(X):
   w=norm(tuple(x-y for x,y in zip(p,c)))-rr
   assert w==power[k]
   w-=e;assert (w<0 if k in I else w>0)
   totalPower+=1
  contacts+=1
 return dict(vertices=N,literal_affine_minors=len(Q),actual_facets=len(facets),support_signs=signs,neighborly_edges=len(pairs),physical_triples=len(U),physical_triangular_faces=len(triangles),forbidden_triples=len(forbid),balanced_six_row_circuits=circuits,weighted_homogeneous_relations=relations,actual_empty_sphere_contacts=contacts,triangle_support_signs=supports,strict_open_ball_signs=totalPower)
if __name__=="__main__":
 root=Path(__file__).resolve().parent
 print(json.dumps(check(json.loads((root/"stock.json").read_text())),indent=2,sort_keys=True))
