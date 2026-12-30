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
 for I in itertools.combinations(range(19),4):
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
 assert counts==3876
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
 
 def poss3(rows):
  # positive orthant iff no nonnegative dual vector
  if any(all(x>0 for x in r)for r in rows):return True
  poly=[(1,0,0),(0,1,0),(0,0,1)]
  for w in rows:
   if max(w)<=0:continue
   e=[dot(w,p)for p in poly]
   if min(e)>0:return True
   if max(e)<=0:continue
   nxt=[]
   for j,p in enumerate(poly):
    q=poly[(j+1)%len(poly)];x=e[j];y=e[(j+1)%len(poly)]
    if x<=0:nxt.append(p)
    if x*y<0:
     r=tuple(abs(y)*p_i+abs(x)*q_i for p_i,q_i in zip(p,q))
     g=math.gcd(*r);r=tuple(z//g for z in r)
     nxt.append(r)
   poly=list(dict.fromkeys(nxt))
   if not poly:return True
  assert poly and sum(poly[0])>0 and min(poly[0])>=0 and all(dot(poly[0],r)<=0 for r in rows)
  return False
 needs=[[int(s in q)for q in Q]for s in S]
 order=sorted(range(49),key=lambda q:len(RAYS[q]))
 @lru_cache(maxsize=100000)
 def pairfail(i,j,A,B):
  U,W=vals(A),vals(B)
  for q in order:
   L=RAYS[q];u=[U[k][needs[i][q]]for k in L];w=[W[k][needs[j][q]]for k in L]
   if not possible(u,w):
    assert not possible_dual(u,w)
    return q
  return -1
 def trigfail(ABC):
  U=[vals(A)for A in ABC]
  for q in order:
   L=RAYS[q];rows=[tuple(U[j][k][needs[j][q]]for j in range(3))for k in L]
   if not poss3(rows):return q
  return -1
 D0=3
 leaves_by_site={}
 for site in range(3):
  for chart in [0,1]:
   a,pa,la=independent(site,((-1,)*3,(1,)*3,1,0,chart),D0)
   assert sum(F(1,8**b[3])for b in a)+sum(F(1,8**b[3])for b,q in la)==1
   leaves_by_site[site,chart]=(a,pa)
 print("TRIPLE",S,"rays",len(V),sum(map(len,RAYS)),"coarse",[[len(leaves_by_site[i,c][0])for c in [0,1]]for i in range(3)],flush=True)
 records=[]
 for charts in itertools.product([0,1],repeat=3):
  A=[leaves_by_site[i,c][0]for i,c in enumerate(charts)]
  out=Counter();stack=list(itertools.product(*A));initial=len(stack);maxdepth=0;depths=Counter()
  while stack:
   ABC=stack.pop();out["boxes"]+=1;dep=sum(b[3]for b in ABC);maxdepth=max(maxdepth,dep)
   if any(not unitok(b)for b in ABC):out["pruned"]+=1;out["unit"]+=1;depths[dep]+=1;continue
   fail=-1
   for i,j in [(0,1),(0,2),(1,2)]:
    fail=pairfail(i,j,ABC[i],ABC[j])
    if fail>=0:out["pair"]+=1;break
   if fail<0:
    fail=trigfail(ABC)
    if fail>=0:out["triple"]+=1
   if fail>=0:out["pruned"]+=1;out["q"+str(fail)]+=1;depths[dep]+=1;continue
   if dep>=33 or out["boxes"]>=1000000:
    print("UNRESOLVED",S,charts,ABC,"left",len(stack),"counts",dict(out),flush=True);return None
   i=min(range(3),key=lambda k:ABC[k][2])
   for b in kids(ABC[i]):stack.append(ABC[:i]+(b,)+ABC[i+1:])
   if out["boxes"]%2000==0:print("PROG",S,charts,out["boxes"],"depth",maxdepth,"left",len(stack),flush=True)
  assert sum(F(n,8**d)for d,n in depths.items())==F(initial,8**(3*D0))
  records.append(dict(charts=charts,coarse_live=[len(x)for x in A],counts=dict(out),max_total_depth=maxdepth,leaf_depths=dict(depths)))
  print("CHART",S,charts,"initial",initial,"boxes",out["boxes"],"pruned",out["pruned"],"triple",out["triple"],"depth",maxdepth,flush=True)
 return dict(triple=S,quadruples=counts,rays=len(V),memberships=sum(map(len,RAYS)),charts=records)
TRIPLE=[3,13,15] if len(sys.argv)==1 else list(map(int,sys.argv[1].split(',')))
assert len(TRIPLE)==3 and all(set(TRIPLE)&s for s in supports)
r=cover(TRIPLE)
if r is not None:print("DONE",json.dumps(r,separators=(',',':')),flush=True)
