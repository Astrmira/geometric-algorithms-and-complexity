from fractions import Fraction as F
from itertools import combinations
from collections import Counter
from math import isqrt,lcm
import sympy as S
import json
r3=S.sqrt(3)
def E(x):return S.expand(x)
def T(x):
 x=S.expand(x);a=x.coeff(r3,0);b=x.coeff(r3,1)
 assert S.expand(x-a-b*r3)==0 and a.is_Rational and b.is_Rational
 return F(int(a.p),int(a.q)),F(int(b.p),int(b.q))
def sign(x):
 a,b=T(x)
 sa=(a>0)-(a<0);sb=(b>0)-(b<0)
 if not b:return sa
 if not a or sa==sb:return sb
 t=a*a-3*b*b
 return sa*((t>0)-(t<0))
def add(a,b):return tuple(E(x+y) for x,y in zip(a,b))
def sub(a,b):return tuple(E(x-y) for x,y in zip(a,b))
def mul(s,a):return tuple(E(s*x) for x in a)
def dot(a,b):return E(sum(x*y for x,y in zip(a,b)))
def cross(a,b):return tuple(map(E,(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])))
def eq(a,b):return all(E(x-y)==0 for x,y in zip(a,b))
Q=S.Rational
centers=[(Q(0),Q(0),Q(0)),(Q(1,2),Q(0),Q(0)),(Q(-1,2),Q(0),Q(0)),(Q(0),Q(2,3),Q(0)),(Q(0),Q(1,3),r3/3)]
radii=[Q(1),Q(1,2),Q(1,2),Q(1,3),Q(1,3)]
P=[];tags=[];ns=[];C=Counter()
for i,j in combinations(range(5),2):
 d=sub(centers[i],centers[j])
 if i==0:
  assert E(dot(d,d)-(radii[i]-radii[j])**2)==0
  p=mul(1/(1-radii[j]),centers[j])
 else:
  assert E(dot(d,d)-(radii[i]+radii[j])**2)==0
  p=mul(1/(radii[i]+radii[j]),add(mul(radii[j],centers[i]),mul(radii[i],centers[j])))
 n1=sub(p,centers[i]);n2=sub(p,centers[j])
 assert all(not v for v in cross(n1,n2))
 assert E(dot(n1,n1)-radii[i]**2)==0 and E(dot(n2,n2)-radii[j]**2)==0
 tags.append((i,j));P.append(p);ns.append(n1)
 C['exact_tangent_pairs']+=1
assert len(set(P))==10
def power(p,i):
 q=sub(p,centers[i]);return E((dot(q,q)-radii[i]**2)*(1 if i else -1))
Fsets=[]
for i in range(5):
 face=tuple(j for j,(a,b) in enumerate(tags) if i in (a,b));Fsets.append(face)
 assert len(face)==4
 M=S.Matrix([[1,*P[j]] for j in face]);assert sign(M.det())
 for j,p in enumerate(P):
  assert sign(power(p,i))==(0 if j in face else 1)
  C['exact_macro_power_signs']+=1
 C['actual_macro_tangent_facets']+=1
# Enumerate all exact qualifying supports at every source, including both signs.
for i,p in enumerate(P):
 got=set()
 for s in [-1,1]:
  n=mul(s,ns[i]);ds=[sub(q,p) for q in P];hs=[dot(n,d) for d in ds];ws=[dot(d,d) for d in ds]
  pos=[S.radsimp(w/(2*h)) for h,w in zip(hs,ws) if sign(h)>0]
  cand=[]
  if pos:
   a=pos[0];b=pos[0]
   for t in pos:
    if sign(t-a)<0:a=t
    if sign(t-b)>0:b=t
   cand.append((a,1))
   if len(pos)==len(P)-1:cand.append((b,-1))
  elif any(j!=i and not sign(h) for j,h in enumerate(hs)):
   face=tuple(j for j,h in enumerate(hs) if not sign(h))
   got.add(face)
  for t,sig in cand:
   vals=[sig*E(w-2*t*h) for h,w in zip(hs,ws)]
   assert all(sign(x)>=0 for x in vals)
   got.add(tuple(j for j,x in enumerate(vals) if not sign(x)))
   C['exact_tangent_support_candidate_signs']+=len(vals)
 assert got=={Fsets[j] for j in tags[i]}
 C['source_exactly_two_tangent_supports']+=1
masks=[sum(1<<j for j in v) for v in Fsets]
assert min(t.bit_count() for t in range(1<<10) if all(t&m for m in masks))==3
C['all_macro_subsets']=1<<10
C['tangent_support_macro_cover']=3
def det(a):
 a=[list(r) for r in a];n=len(a);prev=1;sg=1
 for k in range(n-1):
  i=next((i for i in range(k,n) if a[i][k]),None)
  if i is None:return 0
  if i!=k:a[k],a[i]=a[i],a[k];sg=-sg
  p=a[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    v=a[i][j]*p-a[i][k]*a[k][j]
    assert v%prev==0
    a[i][j]=v//prev
  for i in range(k+1,n):a[i][k]=0
  prev=p
 return sg*a[-1][-1]
def normal(A):
 return tuple((-1)**j*det([[a[k] for k in range(5) if k!=j] for a in A]) for j in range(5))
def approx(p,bits=160):
 a,b=T(p);r=F(isqrt(3<<(2*bits)),1<<bits)
 assert r*r<3<(r+F(1,1<<bits))**2
 return a+b*r
for pw in [6,10,14]:
 e=Q(1,2**pw);rows=[]
 for i,p in enumerate(P):
  n=ns[i];u=cross(n,(Q(1),0,0))
  if not any(u):u=cross(n,(0,Q(1),0))
  v=cross(n,u)
  for a,y in enumerate([(0,0,0),u,v,mul(-1,add(u,v))]):
   if tags[i][0]==0:
    r=radii[tags[i][1]];h=dot(y,y)*(1+1/r)/4
    x=add(add(p,mul(e,y)),mul(-e*e*h,p))
   else:x=add(p,mul(e,y))
   for j in range(5):
    assert sign(power(x,j))==(0 if a==0 and j in tags[i] else 1)
    C['exact_algebraic_cluster_support_signs']+=1
   xx=tuple(approx(t) for t in x)
   sq=sum(t*t for t in xx);row=(F(1),*xx,sq)
   den=lcm(*(t.denominator for t in row));rows.append(tuple(int(t*den) for t in row))
 for i,face in enumerate(Fsets):
  ids=[4*j for j in face];n=normal([rows[j] for j in ids])
  if (n[4]<0)!=(i==0):n=tuple(-x for x in n)
  assert n[4]!=0
  vals=[sum(x*y for x,y in zip(n,row)) for row in rows]
  assert all(v==0 if j in ids else v>0 for j,v in enumerate(vals))
  C['literal_rational_cluster_facets']+=1;C['literal_rational_support_signs']+=len(rows)
 C['physical_cluster_banks']+=1;C['physical_sites_total']+=len(rows)
print(json.dumps(dict(C),sort_keys=True))
