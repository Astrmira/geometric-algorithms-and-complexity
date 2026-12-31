"""Exact generic symmetric-single-clone direction arrangement and trace-cover calculation."""
from fractions import Fraction as F
from itertools import combinations as C
from pathlib import Path
from core import row,det,kernel,dot,mask,catalogue
import math,json,collections,sys,time
D=Path(__file__).parent
P=[[int(x)for x in p]for p in json.load(open(D/'points.json'))];n=len(P);N=n+1
Y=[[*p,1,dot(p,p)]for p in P]+[[0,0,0,0,1]]
assert all(det([Y[i]for i in I])for I in C(range(n+1),5))
F5=[mask(I)for I in C(range(N),5)];fi={x:i for i,x in enumerate(F5)};FULL=(1<<len(F5))-1
CF={}
for Q in C(range(N),3):
 t=mask(Q);CF[t]=sum(1<<fi[t|mask(J)]for J in C(set(range(N))-set(Q),2))
def pairtraces():
 T=set()
 for I in C(range(n+1),4):
  w=kernel([Y[i]for i in I]);h=[dot(w,y)for y in Y]
  for s in (-1,1):
   if s*h[-1]>0:continue
   a=[i for i in range(n)if s*h[i]>0];z=[i for i in range(n)if not h[i]]
   if len(a)<=2:
    for J in C(z,2-len(a)):T.add(mask(a+list(J)))
 return T
P2=pairtraces();P3,_,_=catalogue([[F(x)for x in p]for p in P]);assert len(P3)==144
def normv(v):
 g=math.gcd(*v);assert g
 return tuple(x//g for x in v)
def axis(v):
 v=normv(v);return tuple(-x for x in v)if next(x for x in v if x)<0 else v
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def direction(r,g,lsgn,side,NM):
 l=[lsgn*x for x in cross(r,g)]
 # add a tiny tangent displacement across the selected tangent line
 s=F(1)
 for h in NM:
  a=dot(r,h);b=dot(l,h);c=dot(g,h)*side
  if a==0 and b and c:s=min(s,F(abs(b),2*abs(c)))
 v=[F(x)+s*side*y for x,y in zip(l,g)]
 s=F(1)
 for h in NM:
  a=dot(r,h);b=dot(v,h)
  if a and b:s=min(s,F(abs(a),2*abs(b)))
 d=[F(x)+s*y for x,y in zip(r,v)];den=math.lcm(*(x.denominator for x in d))
 return normv([int(x*den)for x in d])
def clone(p):
 fixed=0;mx={}
 for T in C(range(N),3):
  t=mask(T);k=(p in T)+(n in T)
  if k==0:
   if t in P3:fixed|=CF[t]
  elif k==2:
   q=next(i for i in T if i!=p and i!=n)
   if mask((p,q))in P2:fixed|=CF[t]
 # all possible mixed trace rays on base p=boundary
 boundary=collections.defaultdict(set)
 for I0 in C([i for i in range(n+1)if i!=p],3):
  I=tuple(sorted((p,)+I0));w=kernel([Y[i]for i in I]);h=[dot(w,y)for y in Y]
  for s in(-1,1):
   if s*h[-1]>0:continue
   a=[i for i in range(n)if i!=p and s*h[i]>0];z=[i for i in range(n)if i!=p and not h[i]]
   if len(a)>2:continue
   g=[s*(w[j]+2*w[4]*P[p][j])for j in range(3)]
   for J in C(z,2-len(a)):
    R=mask(a+list(J))
    assert R in P2 and R|(1<<p)in P3
    assert any(g);boundary[R].add(normv(g))
 for R,V in boundary.items():
  for g in V:
   for sign,k in ((1,n),(-1,p)):
    a=tuple(sign*x for x in g);b=axis(a);ori=int(a==b);key=(b,ori)
    mx[key]=mx.get(key,0)|(CF[R|(1<<k)]&~fixed)
 raw=sum(bool(z)for z in mx.values())
 M=sorted({g for (g,ori),z in mx.items()if z});m=len(M);w=[(mx.get((g,0),0),mx.get((g,1),0))for g in M]
 U=fixed
 for x,y in w:U|=x|y
 if U!=FULL:
  miss=FULL^U
  return dict(clone=p,fixed_covered=fixed.bit_count(),normals=m,boundary_pairs=len(boundary),all_mixed_possible_safe=miss.bit_count(),unavoidable=[F5[i]for i in range(len(F5))if miss>>i&1],scope='all directions (including boundary) with strict base-GP weak-limit necessity'),None
 # Evaluate any generic sign pattern by OR of coverage bitsets, in byte chunks.
 tables=[]
 for i in range(0,m,8):
  W=w[i:i+8];tab=[]
  for s in range(1<<len(W)):
   v=0
   for j,(a,b)in enumerate(W):v|=b if s>>j&1 else a
   tab.append(v)
  tables.append(tab)
 def cover(P):
  z=fixed
  for j,tab in enumerate(tables):z|=tab[(P>>(8*j))&255 if len(tab)==256 else(P>>(8*j))&(len(tab)-1)]
  return z
 seen=set();best=999999;B=None;axes=set();cnt=0
 weak_seen=set();weak_best=999999;weak_B=None;face_counts=collections.Counter()
 def weak_test(s,Z,r,g=None,lsgn=None):
  nonlocal weak_best,weak_B
  key=(s,Z)
  if key in weak_seen:return
  weak_seen.add(key);face_counts[Z.bit_count()]+=1;c=cover(s)
  for j in range(m):
   if Z>>j&1:c|=w[j][1]
  h=len(F5)-c.bit_count()
  if h<weak_best:
   weak_best=h;weak_B=dict(pos=s,zero=Z,axis=r,line=g,line_sign=lsgn,holes=[F5[i]for i in range(len(F5))if not(c>>i&1)])
 def test(s,r=None,g=None,lsgn=None,side=None,ds=None):
  nonlocal best,B,cnt
  if s in seen:return
  seen.add(s);cnt+=1;c=cover(s);h=len(F5)-c.bit_count()
  if h<best:
   d=ds if ds is not None else direction(r,g,lsgn,side,M)
   assert all(dot(d,v)for v in M)and mask(i for i,v in enumerate(M)if dot(d,v)>0)==s
   best=h;B=(d,s,[(F5[i]) for i in range(len(F5))if not(c>>i&1)])
 if m<=1:
  for ds in ((1,0,0),)if m==0 else (M[0],tuple(-x for x in M[0])):
   test(mask(i for i,g in enumerate(M)if dot(ds,g)>0),ds=ds)
 else:
  for a,b in C(M,2):
   r=cross(a,b)
   if any(r):axes.add(axis(r))
  for r0 in sorted(axes):
   for sg in (1,-1):
    r=tuple(sg*x for x in r0)
    val=[dot(r,g)for g in M];S=mask(i for i,v in enumerate(val)if v>0);zero=[(i,M[i])for i,v in enumerate(val)if v==0]
    weak_test(S,mask(i for i,g in zero),r)
    for j,g in zero:
     l=cross(r,g);tv=[(i,dot(l,h))for i,h in zero]
     for lsgn in (1,-1):
      t=S|mask(i for i,a in tv if lsgn*a>0)
      weak_test(t,1<<j,r,g,lsgn)
      for side in (1,-1):
       s=t|((1<<j)if side>0 else 0)
       test(s,r,g,lsgn,side)
  assert B
  # Central arrangement region-count identity: R=2+2 sum_axis(k_axis-1).
  # Every unoriented vertex axis where k planes intersect contributes 2(k-1).
  expected=2+2*sum(sum(dot(r,g)==0 for g in M)-1 for r in axes)
  assert cnt==expected,(cnt,expected,m)
  assert face_counts[1]==2*sum(sum(dot(r,g)==0 for g in M)for r in axes)
  assert sum(v for k,v in face_counts.items()if k>=2)==2*len(axes)
 d,s,H=B
 return dict(clone=p,fixed_covered=fixed.bit_count(),normals=m,axes=len(axes),cells=cnt,boundary_pairs=len(boundary),min_safe_fives=best,best_direction=d,best_holes=H,weak_boundary_min_safe=weak_best,weak_boundary_witness=weak_B,weak_boundary_face_counts=dict(face_counts),combined_weak_min_safe=min(best,weak_best),scope='all generic fixed directions; sufficiently small positive symmetric epsilon'),d
if __name__=='__main__':
 out=[]
 for p in range(n):
  t=time.time();z,d=clone(p);out.append(z);print({k:v for k,v in z.items()if k not in ('best_holes','unavoidable')},'secs',round(time.time()-t,2),flush=True)
  (D/'weak.json').write_text(json.dumps(out,indent=2,sort_keys=True))
