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

def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(s,a):return tuple(s*x for x in a)
def plane_normal(A):
 return tuple((-1)**j*det([[r[k] for k in range(4) if k!=j] for r in A]) for j in range(4))
def irow(row):
 d=lcm(*(x.denominator for x in row));return tuple(int(x*d) for x in row)
def tangent_candidates(P,normals,i):
 out=[]
 p=P[i]
 for s in [-1,1]:
  n=mul(s,normals[i]);ds=[sub(q,p) for q in P];hs=[dot(n,d) for d in ds];ws=[dot(d,d) for d in ds]
  pos=[w/(2*h) for h,w in zip(hs,ws) if h>0]
  if pos:out.append((F(1),mul(-2*min(pos),n),'empty'))
  elif any(h==0 and j!=i for j,h in enumerate(hs)):out.append((F(0),mul(-1,n),'plane'))
  if len(pos)==len(P)-1:out.append((F(-1),mul(2*max(pos),n),'containing'))
 assert len(out)<=2
 return out
def dir_edges(x):
 out=set()
 for i,j in combinations(range(len(x)),2):
  a,b=x[i],x[j]
  signs=[(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]) for k,d in enumerate(x) if k not in [i,j]]
  assert all(signs)
  if all(t>0 for t in signs) or all(t<0 for t in signs):out.add((i,j))
 return out
def hull_ED(Q):
 R=[irow((F(1),)+q) for q in Q]
 if any(det([R[j] for j in I])==0 for I in combinations(range(len(R)),4)):return None
 E=set()
 for I in combinations(range(len(R)),3):
  n=plane_normal([R[j] for j in I])
  vals=[dot(n,a) for a in R]
  if all(v>=0 for v in vals) or all(v<=0 for v in vals):
   assert all(vals[j]==0 for j in I)
   assert len([v for v in vals if not v])==3
   E.update(combinations(I,2))
 return E
def lower_ED(Q):
 R=[irow((F(1),)+q) for q in Q]
 if any(det([R[j] for j in I])==0 for I in combinations(range(len(R)),4)):return None
 E=set()
 for I in combinations(range(len(R)),3):
  n=plane_normal([R[j] for j in I]);vals=[dot(n,a) for a in R]
  if all(v<=0 for v in vals):n=mul(-1,n);vals=mul(-1,vals)
  if all(v>=0 for v in vals) and n[3]>=0:E.update(combinations(I,2))
 E.update(dir_edges([q[:2] for q in Q]))
 return E

def generate(P,x,R,mode):
 ns=P;Y=[];Z=[];rad=[];allowed=[];stats=Counter()
 if mode=='zero':
  weights=[F(0)]*len(P)
 else:weights=[F(R.randrange(-7,8)) for p in P]
 for i,p in enumerate(P):
  u=cross(p,(F(1),F(0),F(0)))
  if not any(u):u=cross(p,(F(0),F(1),F(0)))
  v=cross(p,u)
  yi=[add(mul(a,u),mul(b,v)) for a,b in x]
  ell=(F(0),)*3 if mode in ['zero','weight'] else add(mul(F(R.randrange(-5,6)),u),mul(F(R.randrange(-5,6)),v))
  AA=[(weights[i]-dot(y,y))/2 for y in yi]
  BB=[dot(ell,y)/2 for y in yi]
  zi=[mul(a,p) for a in AA]
  vp=[]
  for s in [-1,1]:
   v0=mul(-s,ell)
   ts=[]
   for j,q in enumerate(P):
    if j==i:continue
    d=sub(q,p);den=-dot(p,d);assert den>0
    ts.append((F(s)*(weights[j]-weights[i])+dot(v0,d))/den)
   t=min(ts);vi=add(v0,mul(t,p))
   vals=[F(s)*(weights[j]-weights[i])+dot(vi,sub(q,p)) for j,q in enumerate(P)]
   assert all(a>=0 for a in vals) and vals[i]==0
   z=sum(a==0 for a in vals)-1;assert z>=1
   stats['weighted_macro_contact_comparisons']+=len(P)
   stats['weighted_macro_contacts']+=z
   stats['weighted_weak_multicontacts']+=int(z>1)
   vp.append((s,vi))
  for trial in range(100):
   h=[F(R.randrange(-50,51)) for a in x]
   dy=dir_edges(x);E=set(dy);good=True
   for s,vi in vp:
    L=[xx+(s*a+dot(vi,z),) for xx,a,z in zip(x,h,zi)]
    H=hull_ED(L);Hlo=lower_ED(L)
    if H is None or Hlo is None:good=False;break
    assert dy<=Hlo<=H
    assert len(H)<=3*len(x)-6 and len(Hlo)<=3*len(x)-6
    E.update(Hlo)
   if good:break
  else:raise AssertionError('higher lift genericity')
  CC=[(a-b*b)/2 for a,b in zip(h,AA)]
  DD=[F(R.randrange(-50,51)) for a in x]
  Y.append(yi);Z.append(zi);rad.append((AA,BB,CC,DD))
  allowed.append(E);stats['allowed_pairs']+=len(E);stats['next_lift_banks']+=2
 return Y,rad,allowed,stats
def check(P,x,R,tag,mode):
 Y,rad,allowed,stats=generate(P,x,R,mode)
 for exp in [8,12,16,20,24,32,40]:
  e=F(1,2**exp)
  tags=[];rows=[]
  for i,p in enumerate(P):
   for j,(y,a,b,c,d) in enumerate(zip(Y[i],*rad[i])):
    rr=e*e*a+e**3*b+e**4*c+e**5*d
    q=add(add(p,mul(e,y)),mul(rr,p))
    tags.append((i,j));rows.append(irow((F(1),)+q+(dot(q,q),)))
  cnt=Counter();good=True
  for I in combinations(range(len(rows)),4):
   n=normal([rows[j] for j in I])
   if not any(n):continue
   vals=[dot(n,row) for row in rows]
   if any(v<0 for v in vals) and any(v>0 for v in vals):continue
   if len([v for v in vals if not v])!=4:good=False;break
   cnt['actual_strict_facets']+=1
   ii=[tags[j][0] for j in I]
   if len(set(ii))==1:cnt['wholly_local_facets']+=1;continue
   if len(set(ii))==4:cnt['four_singleton_facets']+=1;continue
   cnt['actual_cross_repeated_facets']+=1
   for a,b in combinations(I,2):
    i,j=tags[a];h,k=tags[b]
    if i==h:
     cnt['actual_repeated_pairs']+=1
     if tuple(sorted((j,k))) not in allowed[i]:good=False;break
   if not good:break
  if good:
   cnt.update(stats);cnt['physical_stocks']=1;cnt['labels']=len(rows);cnt['max_micro_exponent']=exp
   print(tag,json.dumps(dict(cnt),sort_keys=True),flush=True)
   return cnt
 raise AssertionError(tag)
R=random.Random(20261229)
interior=[tuple(map(F,q)) for q in [(0,0),(5,0),(6,4),(0,5),(1,2),(2,1)]]
convex=[(F(i),F(i*i)) for i in range(6)]
total=Counter();exponents=[]
P=[tuple(map(F,p)) for p in [(1,0,0),(-1,0,0),(0,1,0),(0,0,1)]]
for x,tag,mode in [(interior,'weak_zero_interior','zero'),(convex,'weighted_convex','weight'),(interior,'tilted_interior','tilt'),(convex,'tilted_convex','tilt')]:
 z=check(P,x,R,tag,mode);exponents.append(z.pop('max_micro_exponent'));total.update(z)
P=[tuple(map(F,p)) for p in [(1,0,0),(0,-1,0),(0,1,0),(0,0,-1),(0,0,1)]]
for mode in ['weight','tilt']:
 z=check(P,interior,R,'five_macros_'+mode,mode);exponents.append(z.pop('max_micro_exponent'));total.update(z)
total['max_micro_exponent']=max(exponents)
print(json.dumps(dict(total),sort_keys=True))
