#!/usr/bin/env python3
from pathlib import Path
from collections import Counter
from functools import lru_cache
from fractions import Fraction as F
import itertools, math, json, sys
CERT=(Path(__file__).resolve().parent/"cert.txt").read_text()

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

A=[list(map(int,l.split()))for l in CERT.splitlines()];P=A[1:22]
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

PAIRS=[[15,i]for i in range(21)if i!=15]+two_without_moving
assert len(PAIRS)==23
def cover(PAIR):
 A=[list(map(int,l.split())) for l in CERT.splitlines()];D=A[0][0];P=A[1:22];S=PAIR
 fixed=[i for i in range(21)if i not in S]
 Q=[{i,7+j,14+4*(i+j)%7}for i,j in itertools.product(range(7),repeat=2)]
 mask=[sum(1<<i for i in q if i not in S)for q in Q]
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
 for I in itertools.combinations(range(20),4):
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
 assert counts==4845
 # Strict fixed-label separator per query: sum all primitive rays.
 for q,L in enumerate(RAYS):
  assert len(L)==len(set(L)) and L
  w=tuple(sum(V[j][k] for j in L)for k in range(5))
  assert w[0]>0
  for i,r in zip(fixed,R):
   z=dot(w,r);assert z<0 if i in Q[q] else z>0
 
 # exact signed max, general positive or negative quadratic.
 def mx(a,b,c,lo,hi,d):
  if not a:return c*d*d+d*sum(max(k*l,k*h)for k,l,h in zip(b,lo,hi))
  aa=abs(a);v=4*aa*c*d*d
  for k,l,h in zip(b,lo,hi):
   if a<0 and -2*a*l<=k*d<=-2*a*h:v+=k*k*d*d
   else:v+=4*aa*max(a*l*l+k*l*d,a*h*h+k*h*d)
  return v
 def ext(v,box):
  a,*b,c=v;lo,hi,d,dep,chart=box
  s=max(1,4*abs(c if chart==0 else a))
  if chart:a,c=c,a
  return s*mx(a,b,c,lo,hi,d),s*mx(-a,[-k for k in b],-c,lo,hi,d)
 needs=[[int(s in q)for q in Q]for s in S]
 @lru_cache(maxsize=10000)
 def vals(box):return [ext(v,box)for v in V]
 def possible(A,B):
  if any(x>0 and y>0 for x,y in zip(A,B)):return True
  L=None;R=None
  for x,y in zip(A,B):
   if x>0 and (L is None or (-y)*L[0]<(-L[1])*x):L=(x,y)
   if y>0 and (R is None or (-x)*R[1]<(-R[0])*y):R=(x,y)
  return L is not None and R is not None and L[0]*R[1]>L[1]*R[0]
 def possible_dual(A,B):
  # Dual nonnegative functional lambda*x+(1-lambda)*y <=0.
  lo=(0,1);hi=(1,1)
  for x,y in zip(A,B):
   z=x-y
   if z==0:
    if y>0:return True
   elif z>0:
    k=(-y,z)
    if k[0]*hi[1]<hi[0]*k[1]:hi=k
   else:
    k=(y,-z)
    if k[0]*lo[1]>lo[0]*k[1]:lo=k
   if lo[0]*hi[1]>hi[0]*lo[1]:return True
  return False
 def kids(B):
  lo,hi,d,dep,chart=B
  md=tuple(x+y for x,y in zip(lo,hi));l0=tuple(2*x for x in lo);h0=tuple(2*x for x in hi)
  for b in itertools.product([0,1],repeat=3):
   a=tuple(md[i]if b[i]else l0[i]for i in range(3));c=tuple(h0[i]if b[i]else md[i]for i in range(3))
   yield (a,c,2*d,dep+1,chart)
 def unitok(B):
  lo,hi,d,dep,chart=B
  return sum(0 if l<=0<=h else min(l*l,h*h)for l,h in zip(lo,hi))<=d*d
 # first point bounded by its finite-sphere query. second by two Euclidean/inversion charts.
 def independent(s,B,depth):
  stack=[B];out=[];pruned=0;leaves=[];order=sorted(range(49),key=lambda q:(len(RAYS[q]),not needs[s][q]))
  while stack:
   b=stack.pop()
   if not unitok(b):pruned+=1;leaves.append((b,-1));continue
   U=vals(b);f=next((q for q in order if not any(U[k][needs[s][q]]>0 for k in RAYS[q])),None)
   if f is not None:pruned+=1;leaves.append((b,f));continue
   if b[3]>=depth:out.append(b);continue
   stack.extend(kids(b))
  return out,pruned,leaves
 
 # independent exact box extremum controls, using direct rational endpoints/stationary points.
 from random import Random
 rng=Random(4123+sum(S))
 for test in range(100):
  v=V[rng.randrange(len(V))];a,*b,c=v
  chart=test%2;scale=max(1,4*abs(a))*max(1,4*abs(c))
  if chart:a,c=c,a
  d=2**rng.randrange(5);lo=tuple(rng.randrange(-d,d)for _ in range(3));hi=tuple(rng.randrange(l+1,d+1)for l in lo)
  B=(lo,hi,d,0,chart)
  E=ext(v,B)
  for sign in [1,-1]:
   M=F(sign*c)
   for l,h,k in zip(lo,hi,b):
    l,h=F(l,d),F(h,d)
    pts=[l,h]
    if a and l<=F(-k,2*a)<=h:pts.append(F(-k,2*a))
    M+=max(sign*(a*x*x+k*x)for x in pts)
   assert M*scale*d*d==E[sign<0]
 D0=3
 leaves_by_site={}
 for site in [0,1]:
  for chart in [0,1]:
   a,pa,la=independent(site,((-1,)*3,(1,)*3,1,0,chart),D0)
   assert sum(F(1,8**b[3])for b in a)+sum(F(1,8**b[3])for b,q in la)==1
   # independent leaf proof: all failed requests re-evaluated without propagation.
   for b,q in la:
    if q==-1:assert not unitok(b)
    else:assert all(vals(b)[k][needs[site][q]]<=0 for k in RAYS[q])
   leaves_by_site[site,chart]=(a,pa)
 records=[]
 for ca,cb in itertools.product([0,1],repeat=2):
  a,pa=leaves_by_site[0,ca];b,pb=leaves_by_site[1,cb]
  out=Counter();stack=[(i,j)for i in a for j in b];order=sorted(range(49),key=lambda q:len(RAYS[q]));maxdepth=0;depths=Counter()
  while stack:
   A,B=stack.pop();out["boxes"]+=1;dep=A[3]+B[3];maxdepth=max(maxdepth,dep)
   if not unitok(A)or not unitok(B):out["pruned"]+=1;out["unit"]+=1;depths[dep]+=1;continue
   U,W=vals(A),vals(B);fail=None
   for q in order:
    L=RAYS[q];u=[U[k][needs[0][q]]for k in L];w=[W[k][needs[1][q]]for k in L]
    poss=possible(u,w)
    if not poss or out["boxes"]%101==0:
     assert poss==possible_dual(u,w);out["dual_checks"]+=1
    if not poss:fail=q;break
   if fail is not None:out["pruned"]+=1;out["q"+str(fail)]+=1;depths[dep]+=1;continue
   assert dep<29 and out["boxes"]<2000000,("unresolved",S,ca,cb,A,B,dict(out))
   if A[2]<=B[2]:stack.extend((p,B)for p in kids(A))
   else:stack.extend((A,p)for p in kids(B))
  assert sum(F(n,8**d)for d,n in depths.items())==F(len(a)*len(b),8**(2*D0))
  records.append(dict(charts=[ca,cb],coarse_live=[len(a),len(b)],coarse_pruned=[pa,pb],counts=dict(out),max_total_depth=maxdepth,leaf_depths=dict(depths)))
 return dict(pair=S,quadruples=counts,rays=len(V),memberships=sum(map(len,RAYS)),strict_fixed_sums=49,exact_extrema_controls=200,charts=records)
if __name__=="__main__":
 allrows=[]
 for pair in PAIRS:
  if len(sys.argv)>1 and pair!=list(map(int,sys.argv[1].split(","))):continue
  r=cover(pair);allrows.append(r);print(json.dumps(r,separators=(',',':')),flush=True)
 if len(sys.argv)==1:
  assert len(allrows)==23
  print(json.dumps({"total_pairs":len(allrows),"immutable_supports":len(supports),"uncovered_pairs":0,"joint_boxes":sum(c["counts"].get("boxes",0)for r in allrows for c in r["charts"]),"joint_pruned":sum(c["counts"].get("pruned",0)for r in allrows for c in r["charts"]),"dual_checks":sum(c["counts"].get("dual_checks",0)for r in allrows for c in r["charts"])},sort_keys=True))
