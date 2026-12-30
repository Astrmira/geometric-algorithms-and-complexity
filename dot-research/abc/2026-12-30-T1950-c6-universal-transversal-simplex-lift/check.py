#!/usr/bin/env python3
from fractions import Fraction as F
import itertools,math,json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(s,a):return tuple(s*x for x in a)
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def sub(a,b):return add(a,mul(-1,b))
def stereo(t):
 s=dot(t,t);return tuple(2*x/(1+s)for x in t)+((1-s)/(1+s),)
def perturb(U,V,d):
 s=d*d*dot(V,V);return mul(F(1,1)/(1+s),add(mul(1-s,U),mul(2*d,V)))
def det(A):
 a=[list(x)for x in A];n=len(a);d=1;s=1
 for i in range(n-1):
  k=next((k for k in range(i,n)if a[k][i]),None)
  if k is None:return 0
  if k!=i:a[k],a[i]=a[i],a[k];s=-s
  p=a[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    x=a[j][k]*p-a[j][i]*a[i][k];assert x%d==0;a[j][k]=x//d
  d=p
 return s*a[-1][-1]
def row(p):
 p=(F(1),)+tuple(p);d=math.lcm(*[x.denominator for x in p]);r=[int(x*d)for x in p];g=math.gcd(*r);return tuple(x//g for x in r)
U0=(F(0),F(0),F(0),F(1));V0=(F(1),F(0),F(0),F(0))

from collections import Counter
def cof(R,I):
 A=[R[i]for i in I]
 return tuple((-1)**j*det([[r[l]for l in range(5)if l!=j]for r in A])for j in range(5))
def hull(R):
 n=len(R);st=Counter();I=next(I for I in itertools.combinations(range(n),5) if det([R[i]for i in I]))
 Fcs={}
 def new(I,inside):
  I=tuple(sorted(I));c=cof(R,I);assert any(c)
  z=dot(c,R[inside]);assert z
  return mul(-1 if z>0 else 1,c)
 for j in range(5):
  ids=I[:j]+I[j+1:];Fcs[ids]=new(ids,I[j])
 placed=set(I)
 for p in range(n):
  if p in placed:continue
  vis=[]
  for f,c in Fcs.items():
   z=dot(c,R[p]);st["incremental_signs"]+=1
   assert z!=0,("coplanar",p,f)
   if z>0:vis.append(f)
  assert vis,("nonexposed",p)
  H={}
  for f in vis:
   for j in range(4):
    t=f[:j]+f[j+1:]
    if t in H:del H[t]
    else:H[t]=f[j]
   del Fcs[f]
  for t,v in H.items():
   # The opposite vertex of a previously visible facet is a valid inner
   # witness for the new facet through its horizon triangle.
   f=tuple(sorted(t+(p,)))
   Fcs[f]=new(f,v)
  placed.add(p)
 st["facets"]=len(Fcs)
 E=set();T=Counter();V=set()
 for f,c in Fcs.items():
  V.update(f);E.update(itertools.combinations(f,2));T.update(itertools.combinations(f,3))
  for j in range(n):
   z=dot(c,R[j]);assert z==0 if j in f else z<0
   st["full_support_signs"]+=1
 assert len(V)==n and all(v==2 for v in T.values())
 assert n-len(E)+len(T)-len(Fcs)==0 and len(T)==2*len(Fcs)
 st["edges"]=len(E);st["ridges"]=len(T)
 return Fcs,st


from random import Random
def section(U,v):
 s=dot(v,v);return mul(F(1,1)/(1+s),add(mul(1-s,U),mul(2,v)))
def allsigns(R):
 return all(det([R[i]for i in I]) for I in itertools.combinations(range(len(R)),5))
def barycentric_contains(q,pts,n):
 # Solve q as convex combination of the projected four points. Equivalently
 # sum of original points weighted equals q+alpha*n for unknown alpha.
 # 5 equations in 5 unknowns, exact homogeneous determinant by Cramer.
 A=[[F(1)]*4+[F(0)]]+[ [p[j] for p in pts]+[-F(n[j])] for j in range(4)]
 rhs=[F(1)]+list(q)
 def fd(B):
  return det([row0 for row0 in [tuple(int(x*math.lcm(*[y.denominator for y in z])) for x in z)for z in B]])/F(math.prod(math.lcm(*[y.denominator for y in z]) for z in B))
 d=fd(A)
 assert d
 out=[]
 for j in range(4):
  B=[row[:]for row in A]
  for i in range(5):B[i][j]=rhs[i]
  out.append(fd(B)/d)
 assert all(x>0 for x in out) and sum(out)==1
 return True
def one(seed,m):
 rng=Random(seed)
 while True:
  U=[stereo(tuple(F(rng.randrange(-20,21),17)for _ in range(3)))for _ in range(m)]
  R0=[row(p)for p in U]
  if len(set(U))==m and allsigns(R0):break
 old,st0=hull(R0)
 clusters=[]
 for i,u in enumerate(U):
  A=[]
  for j in range(1+rng.randrange(4)):
   while True:
    w=tuple(F(rng.randrange(-20,21),13)for _ in range(4))
    v=sub(w,mul(dot(w,u),u))
    if any(v) and v not in A:break
   A.append(v)
  clusters.append(A)
 for le in (12,20,32,48):
  lam=F(1,2**le);P=[];parents=[]
  for i,(u,A) in enumerate(zip(U,clusters)):
   for j,v in enumerate(A):
    # Different cluster-internal scales, independently and much smaller.
    sc=lam**(1+(i+j)%3)
    p=section(u,mul(sc,v))
    assert dot(p,p)==1
    P.append(p);parents.append(i)
  R=[row(p)for p in P]
  new,st=hull(R)
  multi=Counter();cnt=0;projchecks=0;normalchecks=0
  for f,c in new.items():
   J=tuple(sorted(set(parents[i]for i in f)))
   if len(J)==4:
    if J not in old:break
    c0=old[J];assert dot(c[1:],c0[1:])>0;normalchecks+=1
    q=tuple(sum(U[j][t]for j in J)/4 for t in range(4))
    assert barycentric_contains(q,[P[j]for j in f],c0[1:]);projchecks+=1
    multi[J]+=1;cnt+=1
  else:
   if set(multi)==set(old) and max(multi.values())==1:
    break
 else:raise AssertionError(("no sufficiently small checked instance",m))
 assert len(new)==st["facets"] and len(old)==st0["facets"]
 return {"seed":seed,"old_vertices":m,"new_vertices":len(P),"cluster_sizes":list(map(len,clusters)),"scale_exponent":le,
         "old_facets":len(old),"new_facets":len(new),"old_full_signs":st0["full_support_signs"],
         "new_full_signs":st["full_support_signs"],"new_insertion_signs":st["incremental_signs"],
         "unique_transversals":cnt,"projected_barycentric_checks":projchecks,"normal_orientation_checks":normalchecks}
if __name__=="__main__":
 out=[one(14581+73*m,m)for m in range(5,15)]
 print(json.dumps(out,indent=2,sort_keys=True))
