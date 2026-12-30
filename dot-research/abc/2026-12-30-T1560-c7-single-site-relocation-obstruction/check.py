#!/usr/bin/env python3
from pathlib import Path
CERT=(Path(__file__).resolve().parent/"cert.txt").read_text()

import itertools,json,math
from fractions import Fraction as F
A=[list(map(int,l.split())) for l in CERT.splitlines()];D=A[0][0];P=A[1:22];moving=15
fixed=[i for i in range(21)if i!=moving]
Q=[{i,7+j,14+4*(i+j)%7}for i,j in itertools.product(range(7),repeat=2)]
mask=[sum(1<<i for i in q if i!=moving)for q in Q]
R=[(sum(x*x for x in P[i]),*(D*x for x in P[i]),D*D)for i in fixed]+[(1,0,0,0,0)]
def det(A):
 a=[list(x) for x in A];n=len(a);d=1;s=1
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
def dot(a,b):return sum(x*y for x,y in zip(a,b))
V=[];VI={};RAYS=[[]for _ in Q];counts=0
for I in itertools.combinations(range(21),4):
 counts+=1;B=[R[i]for i in I]
 w=tuple((-1)**j*det([[row[k]for k in range(5)if k!=j]for row in B])for j in range(5))
 assert any(w)
 g=math.gcd(*w);w=tuple(z//g for z in w)
 if w[0]<0:w=tuple(-z for z in w)
 choices=[w]if w[0]else[w,tuple(-z for z in w)]
 for v in choices:
  signs=[dot(v,r) for r in R]
  assert signs[-1]>=0 and sum(x==0 for x in signs)==4
  pm=sum(1<<i for i,x in zip(fixed,signs)if x>0)
  nm=sum(1<<i for i,x in zip(fixed,signs)if x<0)
  good=[q for q,m in enumerate(mask)if pm&m==0 and nm&~m==0]
  if good:
   k=VI.get(v)
   if k is None:k=len(V);V.append(v);VI[v]=k
   for q in good:RAYS[q].append(k)
assert counts==5985
# Strict fixed-label separator per query: sum all primitive rays.
for q,L in enumerate(RAYS):
 assert len(L)==len(set(L)) and L
 w=tuple(sum(V[j][k] for j in L)for k in range(5))
 assert w[0]>0
 for i,r in zip(fixed,R):
  z=dot(w,r);assert z<0 if i in Q[q] else z>0
Pmove=(sum(x*x for x in P[moving]),*(D*x for x in P[moving]),D*D)
old=[]
for q,L in enumerate(RAYS):
 want=-1 if moving in Q[q]else 1
 if any(want*dot(V[j],Pmove)>0 for j in L):old.append(q)
assert len(old)==48 and 27 not in old

RAYS={"D":D,"moving":moving,"rays":V,"lists":RAYS,"inside":[q for q in range(49)if moving in Q[q]],"old_successes":len(old),"extreme_cone_constraints":21,"quadruples":counts,"ray_count":len(V),"ray_memberships":sum(map(len,RAYS)),"per_query_counts":list(map(len,RAYS))}


from fractions import Fraction as F
from collections import Counter
import itertools,json,time
V=[tuple(map(int,v))for v in RAYS["rays"]];inside=set(RAYS["inside"])
for j in RAYS["lists"][27]:
 a,*b,c=V[j];assert a>0
 center=[F(-x,2*a)for x in b];r2=sum(x*x for x in center)-F(c,a)
 assert r2>0
 for x in center:assert abs(x)<2 and r2<(2-abs(x))**2
def can(v,lo,hi,d,negative):
 a,b1,b2,b3,c=v;bs=(b1,b2,b3)
 if not negative:
  # exact maximum numerator times d², convex coordinate endpoint
  x=c*d*d
  for b,l,h in zip(bs,lo,hi):x+=max(a*l*l+b*l*d,a*h*h+b*h*d)
  return x>0
 if a==0:
  x=c*d+sum(min(b*l,b*h)for b,l,h in zip(bs,lo,hi))
  return x<0
 # exact min times 4*a*d², allows interior coordinate critical point
 x=4*a*c*d*d
 for b,l,h in zip(bs,lo,hi):
  if 2*a*l<=-b*d<=2*a*h:x-=b*b*d*d
  else:x+=4*a*min(a*l*l+b*l*d,a*h*h+b*h*d)
 return x<0
init={q:RAYS["lists"][q]for q in range(49)}
stack=[((-2,-2,-2),(2,2,2),1,0,init)]
out=Counter();levels=Counter();maxdepth=0;check=0;t0=time.time()
while stack:
 lo,hi,d,dep,L=stack.pop();out["boxes"]+=1;levels[dep]+=1;maxdepth=max(maxdepth,dep)
 # target and tightest surviving lists first
 order=sorted(L,key=lambda q:(len(L[q]),q!=27,q))
 M={};fail=None
 for q in order:
  A=[]
  for j in L[q]:
   check+=1
   if can(V[j],lo,hi,d,q in inside):A.append(j)
  if not A:fail=q;break
  M[q]=A
 if fail is not None:
  out["pruned"]+=1;out["q"+str(fail)]+=1;continue
 if dep>=21:
  raise AssertionError(("unresolved",lo,hi,d,dep))
 # exact 8 children covering closed parent
 midd=tuple(x+y for x,y in zip(lo,hi));l0=tuple(2*x for x in lo);h0=tuple(2*x for x in hi)
 for b in itertools.product([0,1],repeat=3):
  a=tuple(midd[i]if b[i]else l0[i]for i in range(3));c=tuple(h0[i]if b[i]else midd[i]for i in range(3))
  stack.append((a,c,2*d,dep+1,M))
 
else:
 coverage=dict(counts=dict(out),levels=dict(levels),maxdepth=maxdepth,exact_ranges=check)


# Independent full support inventory of the original missing row, in the
# physical paraboloid homogeneous lift. These certify immutable blockers.
lift=[tuple([1,*p,sum(x*x for x in p)])for p in P]
target={3,13,15};minor={}
def aff(I):
 if I not in minor:minor[I]=det([lift[i]for i in I])
 return minor[I]
supports=[];types=Counter();relations=0;tested=0
for I in itertools.combinations(range(21),6):
 if not set(I)&target:continue
 tested+=1
 w=[(-1)**k*aff(I[:k]+I[k+1:])for k in range(6)]
 if not all(w):continue
 i0=next(k for k,i in enumerate(I)if i in target)
 if w[i0]<0:w=[-x for x in w]
 if all((x>0)==(i in target)for i,x in zip(I,w)):
  for k in range(5):assert sum(a*lift[i][k]for i,a in zip(I,w))==0;relations+=1
  supports.append(set(I));types[tuple(sorted(set(I)&target))]+=1
assert tested==35700 and len(supports)==432
common=set.intersection(*supports);assert common=={15}
hits={}
for size in [1,2,3,4]:
 H=[list(I)for I in itertools.combinations(sorted(set(range(21))-target),size)if all(set(I)&s for s in supports)]
 hits[size]=H
 assert not H if size<4 else H==[[0,8,14,16],[0,8,16,17]]
# Can two sites fix all supports without moving C1?
two_without_moving=[list(I)for I in itertools.combinations(sorted(set(range(21))-{15}),2)if all(set(I)&s for s in supports)]
# Verify previously supplied independent missing-row seed on omitted C1.
seed=[-205044848,250650659,420971285];rr=459000000000000000
wanted={3,13};dist=[(i,sum((a-b)**2 for a,b in zip(p,seed)))for i,p in enumerate(P)if i!=15]
maxwant=max(k for i,k in dist if i in wanted);minout=min(k for i,k in dist if i not in wanted);assert maxwant<rr<minout
# All other printed 48 witnesses continue to realize their restricted rows,
# and full original positive table is independently checked.
for i,j,*c,r in A[22:]:
 I={i,7+j,14+4*(i+j)%7}
 assert all((r>sum((x-y)**2 for x,y in zip(p,c)))if k in I else (r<sum((x-y)**2 for x,y in zip(p,c)))for k,p in enumerate(P))
out=dict(ray_count=RAYS["ray_count"],ray_memberships=RAYS["ray_memberships"],per_query_counts=RAYS["per_query_counts"],inside_rows=RAYS["inside"],extreme_quadruples=RAYS["quadruples"],strict_sum_witnesses=49,original_rows_by_ray_test=RAYS["old_successes"],target_inside_balls=len(RAYS["lists"][27]),coverage=coverage,missing_supports=dict(tested=tested,retained=len(supports),exact_affine_relations=relations,insider_types={str(k):v for k,v in types.items()},single_movable_intersection=sorted(common),outsider_only_min_hitting_sets=hits[4],two_site_hitting_sets_without_C1=two_without_moving),omitted_seed=dict(max_wanted_squared=maxwant,min_unwanted_squared=minout,radius_squared=rr))
print(json.dumps(out,indent=2,sort_keys=True))
