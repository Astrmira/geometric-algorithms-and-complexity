#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product,combinations
from collections import defaultdict
from math import gcd
import random
rng=random.Random(786813)
A=6
def pw(L,e):return F(L)**e
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def evec(j,k=1):return tuple(k if i==j else 0 for i in range(3))
zero=(0,0,0);squares=[evec(j,2) for j in range(3)];linear=[evec(j) for j in range(3)];E=[zero]+linear+squares
def floorlog(L,r):
 k=0
 if r>=1:
  while pw(L,k+1)<=r:k+=1
 else:
  while pw(L,k)>r:k-=1
 return k
def strictupper(L,r):
 k=floorlog(L,r)
 return k-1 if pw(L,k)==r else k
def polyval(C,X):
 return sum(c*prod(x**k for x,k in zip(X,e)) for e,c in C.items())
def prod(vals):
 a=F(1)
 for x in vals:a*=x
 return a
def normalize(v):
 g=0
 for x in v:g=gcd(g,abs(x))
 v=tuple(x//g for x in v)
 if next(x for x in v if x)<0:v=tuple(-x for x in v)
 return v
def basis(v):
 non=[i for i,x in enumerate(v) if x]
 if len(non)==1:return [evec(j) for j in range(3) if j!=non[0]]
 assert v[non[0]]*v[non[1]]<0
 i,j=non;k=next(k for k in range(3) if k not in non)
 return [tuple(abs(v[j]) if l==i else abs(v[i]) if l==j else 0 for l in range(3)),evec(k)]
def tomap(p,p0,B):
 z=sub(p,p0)
 i=next(i for i,x in enumerate(B[0]) if x)
 j=next(j for j,x in enumerate(B[1]) if x)
 a=F(z[i],B[0][i]);b=F(z[j],B[1][j])
 assert a.denominator==b.denominator==1
 assert tuple(a*x+b*y for x,y in zip(*B))==z
 return int(a),int(b)
def score(x,c,r2):return dot(sub(x,c),sub(x,c))-r2
def term(e,X):return prod(x**k for x,k in zip(X,e))
def Cball(c,r2):
 return {**{e:F(1) for e in squares},**{e:-2*c[j] for j,e in enumerate(linear)},zero:dot(c,c)-r2}
# Upper controls over true base stocks and exact variable-radius [1,2] queries.
nb=ns=nc=nd=merge=finite=rankchecks=nearplanes=proj=zeroes=0
types=defaultdict(int);shiftbanks=defaultdict(set); splitphysical=0;splitpieces=0
for L,scales in ((2,(F(1),F(1),F(1))),(8,(F(1,3),F(5),F(1,16))),(64,(F(7,5),F(1,7),F(2,3)))):
 B=F(5)+F(5,L-1);t0=F(1,2);beta=min(t0/2,F(A,4)/B)
 raw=[(p,q,r) for p,q,r in product((-20,-13,-8,-4,-1,0),repeat=3)]
 P=sorted(rng.sample(raw,90))
 P+= [(p,q,r) for p,q,r in [(-12,-20,-20),(-8,-20,-20),(-6,-20,-20),(-15,-4,-20),(-20,-20,-6)] if (p,q,r) not in P]
 P=[p for p in P if max(s*pw(L,t) for s,t in zip(scales,p))<=B]
 X=[tuple(s*pw(L,t) for s,t in zip(scales,p)) for p in P]
 queries=[]
 for h in range(3):
  for tiny in (F(1,128),F(1,32),F(1,8),F(1,2)):
   c=[tiny if (i==(h+1)%3) else F(0) for i in range(3)];c[h]=F(1)
   for d in (F(0),F(1,4096),-F(1,4096),F(1,8)):
    rr=dot(c,c)+d
    if 1<=rr<=4:queries.append((tuple(c),rr))
 for i in range(40):
  c=tuple(F(rng.randrange(-12,13),4) for _ in range(3))
  r2=F(rng.randrange(4,17),4);queries.append((c,r2))
 queries+=[((F(0),F(0),F(0)),F(1)),((F(1),F(0),F(0)),F(1))]
 for c,r2 in queries:
  C={e:t for e,t in Cball(c,r2).items() if t};vals=[score(x,c,r2) for x in X]
  assert vals==[polyval(C,x) for x in X];zeroes+=sum(z==0 for z in vals)
  constraints={}
  allD=set();posD=set();negD=set()
  for e in C:
   cs={}
   for f in C:
    if f==e:continue
    v=sub(f,e);ratio=abs(C[e]/C[f])/A / prod(s**k for s,k in zip(scales,v))
    cs[f]=(v,strictupper(L,ratio))
   dom={i for i,p in enumerate(P) if all(dot(v,p)<=b for v,b in cs.values())}
   ref={i for i,x in enumerate(X) if all(abs(C[e]*term(e,x))>A*abs(C[f]*term(f,x)) for f in C if f!=e)}
   assert dom==ref and not(allD&dom)
   allD|=dom
   if C[e]>0: assert all(vals[i]>0 for i in dom);posD|=dom
   else: assert all(vals[i]<0 for i in dom);negD|=dom
   if not dom:continue
   nd+=len(dom);nc+=1
   fixed=[];remain=[];special=[]
   if e in squares:
    fixed.extend(cs[f] for f in squares if f!=e)
    if abs(C.get(zero,0))>=F(1,2):
     fixed.append(cs[zero]);exclude=set(squares)|{zero};typ='square large const'
    else:
     h=next(f for f in linear if abs(C.get(f,0))>=t0)
     fixed.append(cs[h]);exclude=set(squares)|{h};typ='square large lin'
    remain.extend(cs[f] for f in cs if f not in exclude)
   else:
    lo=F(1,2) if e==zero else beta
    if abs(C[e])>=lo:
     fixed.extend(cs[f] for f in squares)
     remain.extend(cs[f] for f in cs if f not in squares)
     typ='nonsquare finite square mask'
    else:
     assert abs(C.get(zero,0))<F(1,2)
     h=next(f for f in linear if abs(C.get(f,0))>=t0)
     assert h!=e
     group=squares+[h]
     v0,b0=cs[squares[0]]
     ks=tuple(b0-cs[f][1] for f in group)
     vv=tuple(cs[f][0] for f in group)
     shiftbanks[(e,h,L,scales)].add(ks)
     special=[(lambda p,vv=vv,ks=ks:max(dot(v,p)+k for v,k in zip(vv,ks)),b0)]
     remain.extend(cs[f] for f in cs if f not in group)
     typ='nonsquare merged square+lin';merge+=1
     # Exact physical winner split, valid even without integer alignment.
     left=set();right=set()
     for ii,x in enumerate(X):
      den=term(e,x);w0=max(term(f,x)/den for f in squares);w1=term(h,x)/den
      tt=abs(C[h]);u=abs(C[e])/A
      sv=all(dot(v,P[ii])<=bb for v,bb in remain)
      if w0>=tt*w1:
       if w0<u and sv:left.add(ii)
      elif tt*w1<u and sv:right.add(ii)
      splitphysical+=1
     assert left|right==dom and not (left&right)
     splitpieces+=bool(left)+bool(right)
   types[typ]+=1;finite+=len(fixed)
   masked=[i for i,p in enumerate(P) if all(dot(v,p)<=b for v,b in fixed)]
   funcs=special+[(lambda p,v=v:dot(v,p),b) for v,b in remain]
   assert len(funcs)<=3
   got={i for i in masked if all(fn(P[i])<=b for fn,b in funcs)}
   assert got==dom
   # independent exact 3D halfspace stretch on just the fixed mask
   ranks=[];bounds=[]
   for fn,b in funcs:
    vals0=sorted({fn(P[i]) for i in masked});r={x:k for k,x in enumerate(vals0)}
    ranks.append(r);bounds.append(max([r[x] for x in vals0 if x<=b] or [-1]))
   for i in masked:
    z=sum(F(1,4)*pw(5,r[fn(P[i])]-b) for (fn,_),r,b in zip(funcs,ranks,bounds))
    assert (z<1)==(i in dom);rankchecks+=1
  near=set();allnear=set()
  for e,f in combinations(C,2):
   vn=normalize(sub(e,f))
   ids=[i for i,x in enumerate(X) if F(1,A)<=abs(C[e]*term(e,x)/(C[f]*term(f,x)))<=A]
   near.update((vn,dot(vn,P[i])) for i in ids)
   allnear.update(ids)
  assert set(range(len(P)))<=allD|allnear
  trueNneg=set();trueNpos=set();trueNzero=set()
  for vn,h in near:
   inds=[i for i,p in enumerate(P) if dot(vn,p)==h];p0=P[inds[0]];K=basis(vn)
   Cproj=defaultdict(F)
   for e,c0 in C.items():
    v=tuple(dot(e,w) for w in K)
    assert min(v)>=0 and min(v)==0 # all projected exponents on positive axes
    Cproj[v]+=c0*term(e,X[inds[0]])
   for i in inds:
    a,b=tomap(P[i],p0,K);zz=sum(c0*pw(L,a*j+b*k) for (j,k),c0 in Cproj.items())
    assert zz==vals[i]
    (trueNneg if zz<0 else trueNpos if zz>0 else trueNzero).add(i);proj+=1
   nearplanes+=1
  assert negD|trueNneg=={i for i,z in enumerate(vals) if z<0}
  assert posD|trueNpos=={i for i,z in enumerate(vals) if z>0}
  assert trueNzero=={i for i,z in enumerate(vals) if z==0}
  nb+=1;ns+=len(P)
print("bounded-radius actual scores",nb,ns,"exact zeros",zeroes,"nonempty dominant cells",nc,"dominant labels",nd)
print("dominance type counts",sorted(types.items()),"merged cells",merge,"fixed-mask comparisons",finite,"exact halfspace rank-stretch checks",rankchecks,"max realized offset palette",max(map(len,shiftbanks.values()),default=0))
print("true near-tie separable planes",nearplanes,"actual Laurent pullback equalities",proj)
print("actual real winner-split controls",splitphysical,"true nonempty pieces",splitpieces)
# Far physical level separation and true exterior representative property.
farcheck=faroutside=0
for L in (2,8,64):
 B=F(5)+F(5,L-1)
 X=[(s*pw(L,p),F(1,8),F(1,16)) for s in (-1,1) for p in range(-3,9) if pw(L,p)>B]
 for c0 in X:
  for r2 in (F(1),F(2),F(4)):
   c=tuple(x+F(1,10) for x in c0)
   for s in (-1,1):
    ids=[i for i,p in enumerate(X) if p[0]*s>0]
    H=[i for i in ids if score(X[i],c,r2)<=0]
    assert len({X[i][0] for i in H})<=1
    if len(ids)>=2:assert any(score(X[i],c,r2)>0 for i in ids[:2]);faroutside+=1
    farcheck+=len(ids)
print("far actual ball/level checks",farcheck,"strict exterior two-level controls",faroutside)
# Actual unit-ball lower on an arbitrarily small common-base convex curve stock:
# centers rational, fixed radius exactly 1, microclusters preserve strict masks.
cases=hits=0
for L in (2,9,64):
 for m,k in ((5,3),(9,4)):
  h=pw(L,-m-10)
  P=[(h*pw(L,j),h*pw(L,-j),F(0)) for j in range(m)]
  centers=[]
  for i,p in enumerate(P):
   out=(-P[i][1]/P[i][0],F(-1),F(0))
   lo=F(0);hi=F(1)
   for _ in range(2000):
    t=(lo+hi)/2
    if t*t*dot(out,out)>=1:hi=t;continue
    c=tuple(x+t*v for x,v in zip(p,out));lo=t
    if all(score(q,c,F(1))>0 for j,q in enumerate(P) if j!=i):
     assert score(p,c,F(1))<0;centers.append(c);break
   else:raise AssertionError
  M=10
  while True:
   X=[(x,y,pw(L,-M-i)) for x,y,z in P for i in range(k)]
   if all({i for i,p in enumerate(X) if score(p,c,F(1))<0}==set(range(j*k,(j+1)*k)) for j,c in enumerate(centers)):break
   M+=1
  for j,c in enumerate(centers):
   assert all((score(p,c,F(1))<0)==(j*k<=i<(j+1)*k) for i,p in enumerate(X))
   hits+=len(X);cases+=1
print("strict real unit-radius tiny-stock cluster witnesses",cases,"exact squared distance signs",hits)
# Unit-radius ambient sphere transfer, with actual common-core points.
def stereo(x):
 q=dot(x,x);return tuple(2*v/(1+q) for v in x)+((q-1)/(1+q),)
def unit_lift(c,rho):
 C=dot(c,c)-rho;assert C>0
 n=tuple(-x for x in c)+((1-C)/2,);h=-(1+C)/2
 cc=tuple((2*h/dot(n,n))*x for x in n)
 scale=-4*h/dot(n,n);assert scale>0
 return cc,scale
def boxes(P):
 xx=sorted({p[0] for p in P});yy=sorted({p[1] for p in P})
 for j,a in enumerate(xx):
  for b in xx[j:]:
   for k,c in enumerate(yy):
    for d in yy[k:]:
     yield a,b,c,d
spq=sps=spc=0
for dim in (3,4,5):
 L=16
 if dim==3:
  P=list(product(range(-11,-7),range(-2,3)));pm=min(p for p,q in P);tm=8*pw(L,pm);qm=min(q for p,q in P)
  K=0
  while True:
   X=[(pw(L,p),pw(L,p+q-K),pw(L,p-q-K)) for p,q in P]
   if max((y*y+z*z)/x for x,y,z in X)<=tm/4 and tm*pw(L,K+qm)/8>=100:break
   K+=1
  queries=[]
  for a,b,c,d in boxes(P):
   T=8*pw(L,b);C=T*pw(L,a)/8;U=T*pw(L,K-d)/8;V=T*pw(L,K+c)/8
   cent=(T/2,-U/2,-V/2);rho=dot(cent,cent)-C;assert rho>0
   queries.append((cent,rho,{i for i,(p,q) in enumerate(P) if a<=p<=b and c<=q<=d}))
  q0=(F(0),F(-1),F(-1))
 else:
  P=sorted(rng.sample(list(product(range(-10,-7),repeat=4)),20));pm=min(p[0] for p in P);tm=8*pw(L,pm)
  K=0
  while True:
   X=[(pw(L,p[0]),)+tuple(pw(L,p[0]+p[j]-K) for j in range(1,4))+
      tuple(pw(L,p[0]-K) for _ in range(dim-4)) for p in P]
   if max(sum(q*q for q in row[1:])/row[0] for row in X)<=tm/4 and tm*pw(L,K-max(max(p[1:]) for p in P))/8>=100:break
   K+=1
  queries=[]
  for b in product(range(-10,-7),repeat=4):
   if b[0]<pm:continue
   T=8*pw(L,b[0]);C=T*pw(L,pm)/8
   U=[T*pw(L,K-b[j])/8 for j in range(1,4)]
   cent=(T/2,)+tuple(-u/2 for u in U)+tuple(F(0) for _ in range(dim-4));rho=dot(cent,cent)-C;assert rho>0
   queries.append((cent,rho,{i for i,p in enumerate(P) if all(x<=y for x,y in zip(p,b))}))
  q0=(F(0),F(-1),F(-1),F(-1))+tuple(F(0) for _ in range(dim-4))
 SP=[stereo(x) for x in X];Q0=stereo(q0);south=tuple(F(0) for _ in range(dim))+(F(-1),)
 assert all(dot(s,s)==1 and dot(sub(s,south),sub(s,south))<F(1,10**8) for s in SP)
 for c,rho,ids in queries:
  cc,fac=unit_lift(c,rho)
  actual=set()
  for i,(x,s) in enumerate(zip(X,SP)):
   z=score(s,cc,F(1))
   assert z==fac*score(x,c,rho)/(1+dot(x,x))
   if z<0:actual.add(i)
   sps+=1
  assert actual==ids
  for j in range(dim):
   for ep in (-1,1):
    y=list(q0);y[j]+=F(ep,100)
    w=stereo(tuple(y))
    assert dot(sub(w,Q0),sub(w,Q0))<F(1,10*(dim+1))**2
    assert score(w,cc,F(1))<0;spc+=1
  spq+=1
print("strict actual lifted unit-radius spherical queries",spq,"exact unit-distance scores",sps,"fixed common spherical cap samples",spc)
print("PASS radius-band linear upper controls and genuine unit-radius spherical phase lower")

# Independent non-lattice perturbed rational stocks: winner split needs bounded
# distinct directional levels, not a common rank-aligned log lattice.
mc=ms=mt=0
for L in (2,8,64):
 for trial in range(10):
  P=[]
  for j in range(100):
   X=tuple(pw(L,rng.randrange(-9,1))*F(rng.randrange(987,1014),1000) for _ in range(3))
   P.append(X)
  for h in range(3):
   H=[max(x[j]**2/x[h] for j in range(3)) for x in P]
   levels=set(z for z in H if F(1,2)<=z<=4)
   source={x[j]**2/x[h] for x in P for j in range(3) if F(1,2)<=x[j]**2/x[h]<=4}
   assert levels<=source
   tests=sorted({F(1,2),F(4)}|levels|{(a+b)/2 for a,b in zip(sorted(levels)[:-1],sorted(levels)[1:])})
   masks={tuple(i for i,z in enumerate(H) if z>=t) for t in tests}
   assert len(masks)<=len(levels)+1
   mc+=len(masks);mt+=len(source)
   for t in (F(3,4),F(1),F(5,4)):
    for i in range(3):
     if i==h:continue
     c=[F(0)]*3;c[h]=t;c[i]=F(1,128)
     r2=dot(c,c)
     if not 1<=r2<=4:continue
     TT=abs(-2*c[h]);u=abs(-2*c[i])/A
     C=Cball(c,r2);e=linear[i]
     for x in P:
      W0=max(x[j]**2/x[i] for j in range(3));W1=x[h]/x[i]
      actual=all(abs(C[e]*term(e,x))>A*abs(C[f]*term(f,x)) for f in C if f!=e and C[f])
      split=(W0<u if W0>=TT*W1 else TT*W1<u)
      assert actual==split # only two nonzero linears, C=0
      ms+=1
print("non-lattice real winner-mask sweeps",mc,"source directional level counts",mt,"actual split sign checks",ms)
print("PASS non-lattice log level split")
