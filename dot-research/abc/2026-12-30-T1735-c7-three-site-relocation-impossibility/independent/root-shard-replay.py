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


# Shared exact full 21-site primitive cofactor inventory.
D=A[0][0];FULL=[(sum(x*x for x in p),*(D*x for x in p),D*D)for p in P]+[(1,0,0,0,0)]
BANK=[]
for I in itertools.combinations(range(22),4):
 B=[FULL[i]for i in I]
 w=tuple((-1)**j*det([[row[k]for k in range(5)if k!=j]for row in B])for j in range(5));assert any(w)
 g=math.gcd(*w);w=tuple(x//g for x in w)
 if w[0]<0:w=tuple(-x for x in w)
 for v in ([w]if w[0]else[w,tuple(-x for x in w)]):
  signs=[dot(v,r)for r in FULL];assert signs[-1]>=0 and sum(x==0 for x in signs)==4
  pm=sum(1<<i for i,x in enumerate(signs[:-1])if x>0);nm=sum(1<<i for i,x in enumerate(signs[:-1])if x<0);act=sum(1<<i for i in I if i<21)
  BANK.append((v,act,pm,nm))
assert len(BANK)==math.comb(22,4)+math.comb(21,3)

def mx(a,b,c,lo,hi,d):
 if not a:return c*d*d+d*sum(max(k*l,k*h)for k,l,h in zip(b,lo,hi))
 aa=abs(a);v=4*aa*c*d*d
 for k,l,h in zip(b,lo,hi):
  if a<0 and -2*a*l<=k*d<=-2*a*h:v+=k*k*d*d
  else:v+=4*aa*max(a*l*l+k*l*d,a*h*h+k*h*d)
 return v
@lru_cache(maxsize=550000)
def ext(v,box):
 a,*b,c=v;lo,hi,d,dep,chart=box
 s=max(1,4*abs(c if chart==0 else a))
 if chart:a,c=c,a
 return s*mx(a,b,c,lo,hi,d),s*mx(-a,[-k for k in b],-c,lo,hi,d)

def cover(PAIR,OMIT,fresh=False):
 A=[list(map(int,l.split())) for l in CERT.splitlines()];D=A[0][0];P=A[1:22];S=PAIR
 fixed=[i for i in range(21)if i not in OMIT]
 Q=[{i,7+j,14+4*(i+j)%7}for i,j in itertools.product(range(7),repeat=2)]
 mask=[sum(1<<i for i in q if i not in OMIT)for q in Q]
 R=[(sum(x*x for x in P[i]),*(D*x for x in P[i]),D*D)for i in fixed]+[(1,0,0,0,0)]
 V=[];RAYS=[[]for _ in Q];om=sum(1<<i for i in OMIT);fixedmask=((1<<21)-1)^om
 for v,act,pm,nm in BANK:
  if act&om:continue
  pm&=fixedmask;nm&=fixedmask
  good=[q for q,m in enumerate(mask)if pm&m==0 and nm&~m==0]
  if good:
   j=len(V);V.append(v)
   for q in good:RAYS[q].append(j)
 if fresh:
  # Independent direct fixed-18 cofactor enumeration, rather than filtering the global bank.
  V2=[set()for _ in Q]
  for I in itertools.combinations(range(19),4):
   B=[R[i]for i in I]
   w=tuple((-1)**j*det([[row[k]for k in range(5)if k!=j]for row in B])for j in range(5));assert any(w)
   g=math.gcd(*w);w=tuple(z//g for z in w)
   if w[0]<0:w=tuple(-z for z in w)
   for v in ([w]if w[0]else[w,tuple(-z for z in w)]):
    ss=[dot(v,r)for r in R];assert ss[-1]>=0 and sum(x==0 for x in ss)==4
    for q,J in enumerate(Q):
     if all(z<=0 if i in J else z>=0 for i,z in zip(fixed,ss)):V2[q].add(v)
  assert all(V2[q]=={V[k]for k in L}for q,L in enumerate(RAYS))
 # Strict fixed-label separator per query: sum all primitive rays.
 for q,L in enumerate(RAYS):
  assert len(L)==len(set(L)) and L
  w=tuple(sum(V[j][k] for j in L)for k in range(5))
  assert w[0]>0
  for i,r in zip(fixed,R):
   z=dot(w,r);assert z<0 if i in Q[q] else z>0
 
 # exact signed max, general positive or negative quadratic.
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
 
 @lru_cache(maxsize=5000)
 def midvals(box):
  lo,hi,e,dep,chart=box;x=[l+h for l,h in zip(lo,hi)];e*=2
  if chart and not any(x):return None
  v=[]
  for a,*b,c in V:
   if chart:a,c=c,a
   z=a*sum(k*k for k in x)+sum(k*j for k,j in zip(b,x))*e+c*e*e;v.append((z,-z))
  return v
 def midok(A,B,order):
  U,W=midvals(A),midvals(B)
  if U is None or W is None:return False
  for q in order:
   L=RAYS[q];u=[U[k][needs[0][q]]for k in L];w=[W[k][needs[1][q]]for k in L]
   if not possible(u,w):return False
  return True
 D0=3
 leaves={}
 for site in [0,1]:
  for chart in [0,1]:
   a,pa,la=independent(site,((-1,)*3,(1,)*3,1,0,chart),D0)
   assert sum(F(1,8**b[3])for b in a)+sum(F(1,8**b[3])for b,q in la)==1
   for box,q in la:
    if q==-1:assert not unitok(box)
    else:assert all(vals(box)[k][needs[site][q]]<=0 for k in RAYS[q])
   leaves[site,chart]=a
 out=Counter();order=sorted(range(49),key=lambda q:len(RAYS[q]));maxdepth=0
 for ca,cb in itertools.product([0,1],repeat=2):
  stack=list(itertools.product(leaves[0,ca],leaves[1,cb]));init=len(stack);leafdepth=Counter()
  while stack:
   A,B=stack.pop();out["boxes"]+=1;dep=A[3]+B[3];maxdepth=max(maxdepth,dep)
   if not unitok(A)or not unitok(B):out["pruned"]+=1;leafdepth[dep]+=1;continue
   U,W=vals(A),vals(B);fail=None
   for q in order:
    L=RAYS[q];u=[U[k][needs[0][q]]for k in L];w=[W[k][needs[1][q]]for k in L]
    if not possible(u,w):
     assert not possible_dual(u,w)
     fail=q;break
   if fail is not None:out["pruned"]+=1;leafdepth[dep]+=1;continue
   if midok(A,B,order):raise AssertionError(("projected pair actually feasible",OMIT,PAIR,A,B))
   if dep>=30 or out["boxes"]>=1000000:raise AssertionError(("unresolved",OMIT,PAIR,A,B,dict(out)))
   if A[2]<=B[2]:stack.extend((p,B)for p in kids(A))
   else:stack.extend((A,p)for p in kids(B))
  assert sum(F(n,8**d)for d,n in leafdepth.items())==F(init,8**(2*D0))
 return ("NO",out["boxes"],maxdepth,out["pruned"])

if __name__=="__main__":
 import time
 root=Path(__file__).resolve().parent
 records=json.loads((root/"choices.json").read_text())
 alltriples=[list(I)for I in itertools.combinations(range(21),3)if all(set(I)&s for s in supports)]
 assert len(alltriples)==242
 assert len(records)==241 and {tuple(r["triple"])for r in records}=={tuple(t)for t in alltriples if t!=[3,13,15]}
 import os
 if "CAROLA_SHARD" in os.environ:
  part=int(os.environ["CAROLA_SHARD"]); records=records[part::4]
 args=[x for x in sys.argv[1:]if x!="--fresh"]
 if args:
  wanted=list(map(int,args[0].split(",")));records=[r for r in records if r["triple"]==wanted];assert len(records)==1
 t0=time.monotonic();boxes=pruned=0;maxdepth=0
 for rec in records:
  T=rec["triple"];S=rec["pair"];assert len(S)==2 and set(S)<set(T)
  status,b,d,p=cover(S,T,"--fresh" in sys.argv)
  assert status=="NO" and b==rec["boxes"] and d==rec["maxDepth"],(T,S,b,d,rec)
  boxes+=b;pruned+=p;maxdepth=max(maxdepth,d)
  print(json.dumps(dict(triple=T,pair=S,status=status,boxes=b,pruned=p,maxDepth=d),separators=(',',':')),flush=True)
 print(json.dumps(dict(projected_triples=len(records),joint_boxes=boxes,pruned_leaves=pruned,max_depth=maxdepth,unresolved=0,elapsed_seconds=round(time.monotonic()-t0,3)),sort_keys=True))
