#!/usr/bin/env python3
from fractions import Fraction as Q
from itertools import combinations, product
from collections import defaultdict
from math import gcd
import random
rng=random.Random(437201)
def pw(L,k):return Q(L)**k
def dot(v,p):return v[0]*p[0]+v[1]*p[1]
def sub(a,b):return(a[0]-b[0],a[1]-b[1])
def norm(v):
 a,b=v;g=gcd(abs(a),abs(b));a//=g;b//=g
 if a<0 or(a==0 and b<0):a,b=-a,-b
 return a,b
def evalp(C,L,p):return sum((c*pw(L,dot(e,p)) for e,c in C.items()),Q(0))
def mk_rects(P):
 xs=sorted(set(p[0] for p in P));ys=sorted(set(p[1] for p in P))
 for ai,a in enumerate(xs):
  for b in xs[ai:]:
   for ci,c in enumerate(ys):
    for d in ys[ci:]:
     yield a,b,c,d
def rectmask(P,box):
 a,b,c,d=box
 return {i for i,(p,q) in enumerate(P) if a<=p<=b and c<=q<=d}
def bits(ids):return sum(1<<i for i in ids)
def exact_tau(n,edges,k):
 E=[e for e in edges if e.bit_count()>=k]
 if not E:return 0
 for c in range(n+1):
  for S in combinations(range(n),c):
   x=bits(S)
   if all(e&x for e in E):return c
 raise AssertionError
rc=rs=validcurv=taucheck=0
for L,stride in ((2,4),(9,1),(64,1)):
 for P in ([(p,q) for p in range(-2,3) for q in range(-2,2)],
           sorted(rng.sample(list(product(range(-3,4),range(-3,4))),12)),
           [(p,(3*p+1)%7-3) for p in range(-4,5)]):
  X=[(stride*p,stride*q) for p,q in P]; real=[(pw(L,p),pw(L,q)) for p,q in X]
  oldedges=set();newedges=set()
  for box in mk_rects(X):
   a,b,c,d=box
   al=Q(1,8)/pw(L,b);be=pw(L,a)/8;ga=Q(1,8)/pw(L,d);de=pw(L,c)/8
   C={(2,1):al,(0,1):be,(1,2):ga,(1,0):de,(1,1):Q(-1)}
   target=rectmask(X,box);actual=set()
   for i,(x,y) in enumerate(real):
    terms=[al*x,be/x,ga*y,de/y]
    G=sum(terms)
    z=evalp(C,L,X[i])
    assert z==x*y*(G-1)
    assert 2*be/x**3>0 and 2*de/y**3>0
    if i in target:assert G<=Q(1,2)
    else:assert max(terms)>=pw(L,stride)/8>1
    if z<0:actual.add(i)
    rs+=1;validcurv+=1
   assert actual==target
   oldedges.add(bits(target));newedges.add(bits(actual));rc+=1
  assert oldedges==newedges
  if len(P)<=12:
   for k in range(1,len(P)+1):
    assert exact_tau(len(P),oldedges,k)==exact_tau(len(P),newedges,k)
    taucheck+=1
print("single cubic actual rectangle witnesses",rc,"exact score identities/sign margins",rs,"positive Hessian controls",validcurv,"independent exact tau thresholds",taucheck)
# General opposite-pair Newton support. All nonnegative exponents,
# other two competitors not required to be opposite themselves.
examples=[
 ((2,2),[(0,1),(0,-2),(1,1),(-2,1)],(1,0),(0,1)),
 ((4,5),[(1,2),(-2,-4),(0,-1),(1,3)],(2,-1),(1,0)),
 ((3,4),[(-2,1),(4,-2),(1,2),(-2,-1)],(1,2),(0,1))
]
gc=gs=0
for L in (2,9):
 for e0,V,w,t in examples:
  assert all(dot(v,w)==0 for v in V[:2])
  assert dot(V[0],t)*dot(V[1],t)<0
  assert dot(V[2],w)*dot(V[3],w)<0
  P=sorted(rng.sample(list(product(range(-2,3),range(-3,4))),19))
  nr=len(V);H=20;K=20+max(abs(dot(v,t)) for v in V)*H*(max(q for p,q in P)-min(q for p,q in P))
  X=[(w[0]*K*p+t[0]*H*q,w[1]*K*p+t[1]*H*q) for p,q in P]
  for box in mk_rects(P):
   a,b,c,d=box;target=rectmask(P,box)
   C={e0:Q(-1)}
   for v in V:
    A=dot(v,w);B=dot(v,t)
    if A==0:mx=B*H*(d if B>0 else c)
    else:mx=A*K*(b if A>0 else a)+max(B*H*q for p,q in P)
    ex=(e0[0]+v[0],e0[1]+v[1]);assert min(ex)>=0
    C[ex]=Q(1,2*nr)/pw(L,mx)
   act=set()
   for i,Pz in enumerate(X):
    z=evalp(C,L,Pz)
    if i in target: assert z<=-pw(L,dot(e0,Pz))/2
    else:assert z>0
    if z<0:act.add(i)
    gs+=1
   assert act==target;gc+=1
print("general opposite-pair skew-support actual polynomial witnesses",gc,"exact score signs",gs)
# Boolean atom decomposition: any accepted all-dominant tuple is intersection
# of fixed-direction halfplanes; when any atom lacks dominance, it lies
# on one of its own pair-near level lines. Independently verify actual
# Boolean score for all labels, including exact zeros.
bc=bs=bt=bi=bo=0
for L in (2,8,64):
 P=sorted(rng.sample(list(product(range(-6,7),range(-6,7))),70))
 E=[(j,k) for j in range(4) for k in range(4-j)]
 for batch in range(28):
  Cs=[]
  for h in range(3):
   if h==0 and batch%3==0:
    Cs.append({(1,0):Q(1),(0,1):-pw(L,batch%5-2)})
   elif h==1 and batch%4==0:
    Cs.append({(2,0):Q(1),(1,1):-2*pw(L,batch%3-1),(0,2):pw(L,2*(batch%3-1))})
   else:
    es=rng.sample(E,3+batch%4)
    Cs.append({e:Q(rng.choice([-3,-2,-1,1,2,5]))*pw(L,rng.randrange(-4,5)) for e in es})
  def sign(z):return (z>0)-(z<0)
  def accept(s):
   if batch%3==0:return (s[0]<=0 and s[1]>=0) or s[2]==0
   if batch%3==1:return (s[0]<0)!=(s[1]>0 and s[2]<=0)
   return s[0]!=0 and (s[1]==0 or s[2]<0)
  signs=[[sign(evalp(C,L,p)) for C in Cs] for p in P]
  T={i for i,s in enumerate(signs) if accept(s)}
  Dom=[];near=set()
  for C in Cs:
   A=max(2,len(C)-1)
   by=defaultdict(set)
   for e in C:
    for i,p in enumerate(P):
     if all(abs(C[e]*pw(L,dot(e,p)))>A*abs(C[f]*pw(L,dot(f,p))) for f in C if f!=e):
      by[e].add(i);assert sign(C[e])==sign(evalp(C,L,p))
   Dom.append(by)
   for e,f in combinations(C,2):
    v=sub(e,f);vn=norm(v)
    for p in P:
     r=abs(C[e]/C[f])*pw(L,dot(v,p))
     if Q(1,A)<=r<=A:
      near.add((vn,dot(vn,p)))
  union=set()
  for es in product(*(list(C) for C in Cs)):
   if not accept([sign(C[e]) for C,e in zip(Cs,es)]):continue
   ids=set(range(len(P)))
   for by,e in zip(Dom,es):ids&=by[e]
   if ids:union|=ids;bt+=1
  # True Boolean sign on each relevant line is a bounded union of intervals.
  for v,b in near:
   ids=sorted([i for i,p in enumerate(P) if dot(v,p)==b],key=lambda i:dot((-v[1],v[0]),P[i]))
   runs=[];cur=[]
   for i in ids:
    if i in T:cur.append(i)
    elif cur:runs.append(cur);cur=[]
   if cur:runs.append(cur)
   assert len(runs)<=2*sum(len(C)-1 for C in Cs)+1
   for row in runs:union.update(row);bi+=1
  assert union==T
  bc+=1;bs+=len(P)*len(Cs);bo+=sum(s.count(0) for s in signs)
print("Boolean actual mixed-sign queries",bc,"true atom scores",bs,"accepted dominant tuples",bt,"true line intervals",bi,"exact zeros",bo)
# Rank stretch of each <=3-sided one-sided fixed comparison into 3D halfspace.
hc=hs=0
for L in (2,64):
 P=sorted(rng.sample(list(product(range(-5,6),range(-5,6))),75))
 E=[(j,k) for j in range(6) for k in range(6-j)]
 for trial in range(200):
  es=rng.sample(E,4)
  co={e:Q(rng.choice([-3,-2,-1,1,2,3]))*pw(L,rng.randrange(-8,9)) for e in es}
  e0=es[0];fs=es[1:];A=3
  vals=[[dot(sub(f,e0),p) for p in P] for f in fs]
  rv=[{v:j for j,v in enumerate(sorted(set(row)))} for row in vals]
  H=[]
  for f,row,r in zip(fs,vals,rv):
   good={r[h] for h in set(row) if abs(co[e0])>A*abs(co[f])*pw(L,h)}
   if not good: H.append(-1);continue
   assert good==set(range(max(good)+1))
   H.append(max(good))
  for i,p in enumerate(P):
   z=sum(Q(1,4)*pw(5,rv[j][vals[j][i]]-H[j]) for j in range(3))
   dom=all(abs(co[e0]*pw(L,dot(e0,p)))>A*abs(co[f]*pw(L,dot(f,p))) for f in fs)
   assert (z<1)==dom
   hs+=1
  hc+=1
print("tetranomial rank-stretched strict halfspace comparisons",hc,"exact incidence checks",hs)
# Exact pullback of a real conic under a fixed nonlinear rational chart.
def add(*Cs):
 out=defaultdict(Q)
 for C in Cs:
  for e,c in C.items():out[e]+=c
 return {e:c for e,c in out.items() if c}
def sc(s,C):return {e:s*c for e,c in C.items() if s*c}
def mul(*Cs):
 r={(0,0):Q(1)}
 for C in Cs:
  d=defaultdict(Q)
  for (j,k),a in r.items():
   for (u,v),b in C.items():d[(j+u,k+v)]+=a*b
  r={e:c for e,c in d.items() if c}
 return r
one={(0,0):Q(1)};x={(1,0):Q(1)};y={(0,1):Q(1)}
P1=add(mul(x,x),y,one);D1=add(x,y,one)
P2=add(mul(y,y),sc(2,x),one);D2=add(mul(x,y),one)
warp=wc=0
for L in (2,8):
 stock=sorted(rng.sample(list(product(range(-4,5),range(-4,5))),40))
 for h in range(30):
  a,b,c,u,v,k=(rng.randrange(-4,5) for _ in range(6))
  Pull=add(sc(a,mul(P1,P1,D2,D2)),sc(b,mul(P1,P2,D1,D2)),sc(c,mul(P2,P2,D1,D1)),
           sc(u,mul(P1,D1,D2,D2)),sc(v,mul(P2,D2,D1,D1)),sc(k,mul(D1,D1,D2,D2)))
  for p in stock:
   d1=evalp(D1,L,p);d2=evalp(D2,L,p)
   X=evalp(P1,L,p)/d1;Y=evalp(P2,L,p)/d2
   truth=a*X*X+b*X*Y+c*Y*Y+u*X+v*Y+k
   got=evalp(Pull,L,p)
   assert got==truth*d1*d1*d2*d2
   warp+=1
  wc+=1
print("fixed nonlinear rational-chart conics",wc,"exact cleared denominator identities",warp)
print("PASS sharp degree/term thresholds, skew support, Boolean and rational pullback controls")
