from fractions import Fraction as F
from itertools import combinations
from collections import Counter
from math import lcm
import random,json
C=Counter()
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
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
def all_candidates(P,normals):
 for i,p in enumerate(P):
  allsupport=[]
  for s in [-1,1]:
   n=[s*z for z in normals[i]]
   ds=[sub(q,p) for q in P];projs=[dot(n,d) for d in ds]
   rhs=[dot(d,d) for d in ds]
   positive=[(rhs[j]/(2*h),j) for j,h in enumerate(projs) if h>0]
   poss=[]
   if positive:poss.append(('empty',min(x[0] for x in positive)))
   else:
    js=[j for j,h in enumerate(projs) if j!=i and h==0]
    if js:
     assert all(h<=0 for h in projs)
     allsupport.append(('plane',s,tuple(js)))
     C['plane_candidates']+=1;C['macro_power_signs']+=len(P)
   if len(positive)==len(P)-1:poss.append(('containing',max(x[0] for x in positive)))
   for kind,t in poss:
    vals=[r-2*t*h for r,h in zip(rhs,projs)]
    assert all((v>=0 if kind=='empty' else v<=0) for v in vals)
    js=[j for j,v in enumerate(vals) if j!=i and not v]
    assert js
    allsupport.append((kind,s,tuple(js)))
    C[kind+'_candidates']+=1;C['macro_power_signs']+=len(P)
  strict=[q for q in allsupport if len(q[-1])==1]
  assert len(strict)<=2
  C['strict_pair_candidates']+=len(strict)
  C['weak_multicontact_candidates']+=len(allsupport)-len(strict)
  C['source_macros']+=1
  yield i,allsupport
def physical(P,groups,expected,exp):
 e=F(1,2**exp);rows=[];phys=[];tags=[]
 for i,p in enumerate(P):
  ys=[(a,b) for a,b,h in groups[i]]
  assert all((ys[j][0]-ys[i0][0])*(ys[k][1]-ys[i0][1])-(ys[j][1]-ys[i0][1])*(ys[k][0]-ys[i0][0])!=0 for i0,j,k in combinations(range(len(ys)),3))
  for a,b,h in groups[i]:
   point=(p[0]+e*a,p[1]+e*b,p[2]+e*e*h)
   tags.append((i,len(phys)-sum(len(g) for g in groups[:i])))
   phys.append(point)
   row=(F(1),)+point+(dot(point,point),)
   den=lcm(*(x.denominator for x in row));rows.append(tuple(int(x*den) for x in row))
 lookup={tag:j for j,tag in enumerate(tags)}
 for kind,facet,source,contacts in expected:
  # Verify source pair of direction labels is not a convex hull edge, by both-side direction witnesses.
  ya=[groups[source][j][:2] for j in contacts]
  signs=[]
  for j,g in enumerate(groups[source]):
   if j in contacts:continue
   a,b=ya;d=g[:2];z=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])
   assert z;signs.append((z>0)-(z<0))
  assert -1 in signs and 1 in signs
  # All selected cross-macro pairs (both clusters here) are nonboundary,
  # not merely the source pair.
  for i in sorted(set(j for j,k in facet)):
   contacts2=[k for j,k in facet if j==i]
   assert len(contacts2)==2
   a,b=[groups[i][j][:2] for j in contacts2]
   turns=[(b[0]-a[0])*(g[1]-a[1])-(b[1]-a[1])*(g[0]-a[0]) for j,g in enumerate(groups[i]) if j not in contacts2]
   assert min(turns)<0<max(turns) and all(turns)
   C['literal_nonboundary_contact_pairs']+=1
  ids=[lookup[x] for x in facet];n=normal([rows[j] for j in ids])
  out=[dot(n,row) for row in rows]
  if any(v<0 for q,v in enumerate(out) if q not in ids):n=tuple(-x for x in n);out=[-v for v in out]
  assert all(out[q]==0 for q in ids)
  assert all(v>0 for q,v in enumerate(out) if q not in ids)
  assert (n[4]>0 if kind=='empty' else n[4]<0 if kind=='containing' else n[4]==0)
  C['actual_strict_facets_'+kind]+=1
  C['actual_support_comparisons']+=len(rows)
 C['literal_physical_stocks']+=1;C['actual_sites']+=len(rows)
def tuples(P):return [tuple(map(F,p)) for p in P]
def square(h=0):return tuples([(-1,-1,h),(-1,1,h),(1,-1,h),(1,1,h)])
def xp(a,h=0):return [(F(-a),F(0),F(h)),(F(a),F(0),F(h))]
def yp(a,h=0):return [(F(0),F(-a),F(h)),(F(0),F(a),F(h))]
P=tuples([(0,0,0),(0,0,2),(0,0,-2)])
G=[square()+xp(F(1,4)),square()+yp(F(1,4)),square()+yp(F(1,4))]
E=[('empty',[(0,4),(0,5),(1,4),(1,5)],0,(4,5)),('empty',[(0,4),(0,5),(2,4),(2,5)],0,(4,5))]
for pw in [3,6,12]:
 physical(P,G,E,pw)
list(all_candidates(P,[(0,0,1)]*len(P)))
P=tuples([(0,0,0),(0,0,2),(0,0,4)])
G=[square()+xp(F(1,4),1)+yp(F(1,6),-1),square()+yp(F(1,4)),square()+xp(F(1,6),1)]
E=[('empty',[(0,4),(0,5),(1,4),(1,5)],0,(4,5)),('containing',[(0,6),(0,7),(2,4),(2,5)],0,(6,7))]
for pw in [3,6,12]:
 physical(P,G,E,pw)
list(all_candidates(P,[(0,0,1)]*len(P)))
P=tuples([(0,0,0),(2,0,0),(0,0,2)])
G=[square(1)+xp(F(1,4)),square(1)+yp(F(1,3)),square()+yp(F(1,4))]
E=[('plane',[(0,4),(0,5),(1,4),(1,5)],0,(4,5))]
for pw in [3,6,12]:
 physical(P,G,E,pw)
list(all_candidates(P,[(0,0,1)]*len(P)))
P=tuples([(0,0,0),(1,0,1),(-1,0,1),(0,0,2),(0,0,-2)])
list(all_candidates(P,[(0,0,1)]*len(P)))
P=tuples([(0,0,0),(1,0,0),(0,1,0),(2,1,0)])
list(all_candidates(P,[(0,0,1)]*len(P)))
R=random.Random(20261229)
for m in [3,7,15,30]:
 for z in range(12):
  P=[]
  while len(P)<m:
   a=tuple(F(R.randrange(-30,31),7) for _ in range(3))
   if a not in P:P.append(a)
  normals=[]
  while len(normals)<m:
   n=tuple(map(F,[R.randrange(-5,6) for _ in range(3)]))
   if any(n):normals.append(n)
  list(all_candidates(P,normals))
print(json.dumps(dict(C),sort_keys=True))
