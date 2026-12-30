#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
from random import Random
from collections import defaultdict

def add(a,b): return a[0]+b[0], a[1]+b[1]
def sub(a,b): return a[0]-b[0], a[1]-b[1]
def mul(k,a): return k*a[0],k*a[1]
def cross(a,b): return a[0]*b[1]-a[1]*b[0]
def edges(P): return list(zip(P,P[1:]+P[:1]))
def hull(P):
 P=sorted(set(P))
 def half(S):
  h=[]
  for p in S:
   while len(h)>=2 and cross(sub(h[-1],h[-2]),sub(p,h[-1]))<=0:h.pop()
   h.append(p)
  return h
 H=half(P)[:-1]+half(P[::-1])[:-1]
 assert len(H)>=3
 return H
def area(P):
 return abs(sum(cross(a,b) for a,b in edges(P)))/2 if len(P)>=3 else F(0)
def neg(P): return [mul(-1,p) for p in P]
def mink(P,Q):return hull([add(a,b) for a in P for b in Q])
def clip(P,u,b):
 # cross(u,p)+b>=0
 if not P:return []
 out=[]
 for p,q in edges(P):
  fp,fq=cross(u,p)+b,cross(u,q)+b
  if fp>=0:out.append(p)
  if (fp>0 and fq<0) or (fp<0 and fq>0):
   out.append(add(p,mul(fp/(fp-fq),sub(q,p))))
 return out
def containment(P,Q):
 # Translation z such that Q+z subset P.
 O=mink(P,neg(Q))
 for a,b in edges(P):
  u=sub(b,a)
  O=clip(O,u,min(cross(u,sub(q,a)) for q in Q))
  if not O:break
 return area(O)
def bbox(P):return (min(p[0] for p in P),max(p[0] for p in P))
def intersect_x(a,b,c,d):
 u,v=sub(b,a),sub(d,c)
 D=cross(u,v)
 if not D:return None
 t=cross(sub(c,a),v)/D
 s=cross(sub(c,a),u)/D
 if 0<t<1 and 0<s<1:return a[0]+t*u[0]
 return None

def actual_cross(P,Q,z):
 # Check true individual pairs of physical edges, strictly interior intersections only.
 # Mid-slab representative z cannot lie on any nonparallel edge-pair wall.
 t=0
 for a,b in edges(P):
  u=sub(b,a)
  for c,d in edges(Q):
   v=sub(d,c);D=cross(u,v)
   if D:
    w=sub(add(c,z),a)
    s=cross(w,v)/D;r=cross(w,u)/D
    if 0<s<1 and 0<r<1:t+=1
 return t

def sweep(P,Q):
 par=[]
 for a,b in edges(P):
  for c,d in edges(Q):
   if cross(sub(b,a),sub(d,c)):
    # Translations of B for which an open edge meets an open edge of A.
    par.append(hull([sub(a,c),sub(a,d),sub(b,c),sub(b,d)]))
 # Canonical deduplicated boundary segments.
 all_edges=sorted(set(tuple(sorted((a,b))) for D in par for a,b in edges(D)))
 X=set(p[0] for D in par for p in D)
 for (a,b),(c,d) in combinations(all_edges,2):
  x=intersect_x(a,b,c,d)
  if x is not None:X.add(x)
 X=sorted(X)
 spans=[(D,bbox(D)) for D in par]
 W=defaultdict(F);controls=cells=0;nonempty=0
 for l,r in zip(X,X[1:]):
  if l==r:continue
  x=(l+r)/2
  events=defaultdict(int)
  for D,(dl,dr) in spans:
   if not(dl<x<dr):continue
   ys=[]
   for a,b in edges(D):
    if min(a[0],b[0])<x<max(a[0],b[0]):
     ys.append(a[1]+(x-a[0])*(b[1]-a[1])/(b[0]-a[0]))
   assert len(ys)==2
   lo,hi=sorted(ys)
   events[lo]+=1;events[hi]-=1
  n=0;ys=sorted(events)
  # Each cell height is affine in x; integral equals exact midpoint.
  for lo,hi in zip(ys,ys[1:]):
   n+=events[lo]
   if n:
    assert n%2==0,(P,Q,x,lo,hi,n)
    W[n]+=(r-l)*(hi-lo)
    cells+=1
    # Independent actual physical intersection test on deterministic sparse sample.
    if cells%97==1 or (n not in seen_local):
     assert actual_cross(P,Q,(x,(lo+hi)/2))==n
     controls+=1;seen_local.add(n)
  if ys:assert n+events[ys[-1]]==0
 return dict(sorted(W.items())),len(par),len(X)-1,cells,controls

def poly(P):return hull([(F(x),F(y)) for x,y in P])


def rotate(P,t):
 c=(1-t*t)/(1+t*t);s=2*t/(1+t*t)
 return [(c*x-s*y,s*x+c*y) for x,y in P]
def rotdata(P,t):
 R=rotate(P,t);AA=area(P)
 V=(area(mink(P,R))-2*AA)/2
 W=2*(V-AA)
 return R,AA,W
def edge_square_sum(P):
 return sum(sum(x*x for x in sub(b,a)) for a,b in edges(P))
# Use rational unit edge directions only where needed to avoid irrational physical lengths.
P1=poly([(-4,-3),(4,-3),(0,5)])
P2=poly([(-3,-3),(3,-3),(3,3),(-3,3)])
P3=poly([(10,0),(5,9),(-5,9),(-10,0),(-5,-9),(5,-9)])
P4=poly([(-6,-3),(4,-3),(7,1),(1,8),(-7,4)])
controls=slabs=cells=0
for idx,P in enumerate([P1,P2,P3,P4]):
 for t in [F(1,40),F(-1,40),F(1,15),F(1,10)]:
  R,AA,target=rotdata(P,t)
  seen_local=set()
  W,par,s,c,pc=sweep(P,R)
  actual=sum((n//2-1)*v for n,v in W.items())
  assert actual==target
  assert containment(P,R)+containment(R,P)==0
  sin=abs(2*t/(1+t*t));cos=(1-t*t)/(1+t*t)
  # These small angles never pass the adjacent facet normal; this is checked directly
  # by verifying det of every adjacent edge versus its rotated neighbor has same sign.
  for e,f in zip(edges(P),edges(P)[1:]+edges(P)[:1]):
   v=sub(e[1],e[0]);w=sub(f[1],f[0])
   assert cross(v,rotate([w],abs(t))[0])>0 or cross(rotate([v],abs(t))[0],w)>0
   assert cross(rotate([v],abs(t))[0],w)>0 and cross(v,rotate([w],abs(t))[0])>0
  assert target==edge_square_sum(P)*sin/2-2*AA*(1-cos)
  controls+=pc;slabs+=s;cells+=c
  print('small rotation',idx,'tan half',t,'weighted',target,'classes',sorted(W))
print('physical rotated sweep',16,'banks',slabs,'slabs',cells,'cells',controls,'actual segment checks')
# Cantor discrete curvature measure: rational stereo directions on a short arc,
# plus antipodal copy. Every prefix's total mass is exactly 2^-k per copy.
def cantor(depth,r):
 # affine interval length 1/4, left endpoints; choose center of final intervals
 L=F(1,4);starts=[F(0)]
 for i in range(depth):
  starts=[s+off for s in starts for off in (0,(1-r)*L)]
  L*=r
 return [s+L/2 for s in starts]
def cantor_poly(t):
 w=F(1,len(t));norm=[];v=[]
 for x in t:
  n=((1-x*x)/(1+x*x),2*x/(1+x*x));norm.append(n);v.append(mul(w,(-n[1],n[0])))
 V=v+neg(v);P=[(F(0),F(0))]
 for d in V:P.append(add(P[-1],d))
 assert P[-1]==P[0]
 P=P[:-1]
 # exact convexity, lengths and correct cyclic normal order.
 for e,f in zip(edges(P),edges(P)[1:]+edges(P)[:1]):
  assert cross(sub(e[1],e[0]),sub(f[1],f[0]))>0
 assert len(hull(P))==len(P) and area(hull(P))==area(P)
 for d in V:assert sum(x*x for x in d)==w*w
 return P,norm+neg(norm),w
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def mixed_rot(P,n,w,t):
 R=rotate(P,t);AA=area(P)
 return w*sum(max(dot(p,nj) for p in R) for nj in n)-2*AA
ratio_checks=pair_checks=0
for r in [F(1,4),F(1,3),F(2,5)]:
 depth=6;t=cantor(depth,r);P,n,w=cantor_poly(t)
 # rational angular coordinate, exact pair-prefix probability
 for k in range(2,depth+1):
  L=F(1,4)*r**k
  cnt=sum(abs(x-y)<L for x in t for y in t)
  pair_mass=F(cnt,len(t)**2)
  assert F(1,2**k)<=pair_mass<=F(3,2**k)
  if r<=F(1,3):assert pair_mass==F(1,2**k)
  pair_checks+=len(t)**2
  phi_t=L
  sin=2*phi_t/(1+phi_t*phi_t)
  f=mixed_rot(P,n,w,phi_t)
  cos=(1-phi_t*phi_t)/(1+phi_t*phi_t)
  weighted=F(0)
  for a in n:
   for b in n:
    D=dot(a,b)
    if D>=cos:weighted+=sin*D-cos*abs(cross(a,b))
  assert f==w*w*weighted/2-2*area(P)*(1-cos)
  ratio=f/(sin*F(1,2**k))
  assert F(1,10)<ratio<10,(r,k,float(ratio))
  ratio_checks+=1
  print('Cantor',r,'depth',depth,'prefix',k,'close-pair mass',pair_mass,'physical normalized weighted area',float(ratio))
print('Cantor correlation pair checks',pair_checks,'actual rational polygons',3,'weighted area and exact correlation integral controls',ratio_checks)
print('PASS rotation spectrum and Cantor curvature scaling controls')
