#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product,combinations
from collections import defaultdict
from math import comb,gcd,isqrt
import random
rng=random.Random(224831)
def pw(L,e):return F(L)**e
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def prod(vals):
 y=F(1)
 for x in vals:y*=x
 return y
def ev(d,i,k=1):return tuple(k if j==i else 0 for j in range(d))
def term(e,x):return prod(t**k for t,k in zip(x,e))
def norm(v):
 g=0
 for x in v:g=gcd(g,abs(x))
 v=tuple(x//g for x in v)
 return tuple(-x for x in v) if next(x for x in v if x)<0 else v
def basis(v):
 ns=[i for i,x in enumerate(v) if x]
 if len(ns)==1:return [ev(3,j) for j in range(3) if j!=ns[0]]
 i,j=ns;k=next(k for k in range(3) if k not in ns)
 assert v[i]*v[j]<0
 return [tuple(abs(v[j]) if a==i else abs(v[i]) if a==j else 0 for a in range(3)),ev(3,k)]
def tomap(P,P0,B):
 z=sub(P,P0);i=next(i for i,x in enumerate(B[0]) if x);j=next(j for j,x in enumerate(B[1]) if x)
 a=F(z[i],B[0][i]);b=F(z[j],B[1][j])
 assert a.denominator==b.denominator==1
 assert tuple(a*u+b*v for u,v in zip(*B))==z
 return int(a),int(b)
def lpval(x,c,p,rp):return sum(abs(a-b)**p for a,b in zip(x,c))-rp
def expand(c,p,rp):
 C={tuple([0]*len(c)):sum(abs(x)**p for x in c)-rp}
 for j,t in enumerate(c):
  for k in range(1,p+1):
   C[ev(len(c),j,k)]=F(comb(p,k))*(-t)**(p-k)
 return {e:v for e,v in C.items() if v}
def floorlog(L,v):
 k=0
 if v>=1:
  while pw(L,k+1)<=v:k+=1
 else:
  while pw(L,k)>v:k-=1
 return k
def strictupper(L,r):
 k=floorlog(L,r)
 return k-1 if pw(L,k)==r else k
nt=ns=nd=nm=planes=ps=upperchecks=rankchecks=0;ty=defaultdict(int)
for p in (4,6,8):
 A=(8*3*p*2**p)**(p-1)
 zero=(0,0,0);lead=[ev(3,j,p) for j in range(3)];lin=[ev(3,j) for j in range(3)]
 for L in (2,16):
  stock=sorted(rng.sample(list(product((-90,-60,-30,-18,-10,-4,-1,0),repeat=3)),70))
  stock+= [(-15,-90,-90),(-30,-90,-90),(-60,-90,-90),(-90,-30,-90),(-90,-90,-60)]
  stock=sorted(set(stock));X=[tuple(pw(L,k) for k in row) for row in stock]
  queries=[]
  for h in range(3):
   for ti in (F(1,256),F(1,16),F(1,2)):
    c=[F(0)]*3;c[h]=F(1);c[(h+1)%3]=ti
    for dd in (F(0),F(1,2)):
     rp=sum(abs(x)**p for x in c)+dd
     queries.append((tuple(c),rp))
  for b in range(15):
   c=tuple(F(rng.randrange(-8,9),4) for _ in range(3));rp=F(rng.randrange(1,2**p+1))
   queries.append((c,rp))
  for c,rp in queries:
   C=expand(c,p,rp);E=[e for e in [zero]+lin+lead if e in C]
   vals=[lpval(x,c,p,rp) for x in X];assert vals==[sum(v*term(e,x) for e,v in C.items()) for x in X]
   allD=set();pos=set();neg=set();near=set();allN=set()
   for e in E:
    cs={f:(sub(f,e),strictupper(L,abs(C[e]/C[f])/A)) for f in E if f!=e}
    D={i for i,q in enumerate(stock) if all(dot(v,q)<=b for v,b in cs.values())}
    assert D=={i for i,x in enumerate(X) if all(abs(C[e]*term(e,x))>A*abs(C[f]*term(f,x)) for f in E if f!=e)}
    assert not D&allD;allD|=D
    assert all(vals[i]*C[e]>0 for i in D)
    for i in D:
     other=sum(abs(v*term(f,X[i])) for f,v in C.items() if f!=e)
     assert other<abs(C[e]*term(e,X[i]))
     upperchecks+=1
    if C[e]>0:pos|=D
    else:neg|=D
    if not D:continue
    nd+=len(D)
    # All queries have bounded radius, and centers in [-2,2]^3.
    t0=F(1,12);beta=min(t0/2,F(A,20))
    fixed=[];remain=[];extra=[]
    if e in lead:
     fixed.extend(cs[f] for f in lead if f!=e)
     if abs(C.get(zero,0))>=F(1,2):g=zero;typ='leading const'
     else:g=next(f for f in lin if abs(C.get(f,0))>=t0);typ='leading lin'
     fixed.append(cs[g]);remain.extend(cs[f] for f in cs if f not in set(lead)|{g})
    elif abs(C[e])>=(F(1,2) if e==zero else beta):
     fixed.extend(cs[f] for f in lead);remain.extend(cs[f] for f in cs if f not in lead);typ='large nonleading'
    else:
     assert abs(C.get(zero,0))<F(1,2)
     h=next(f for f in lin if abs(C.get(f,0))>=t0);assert h!=e
     group=lead+[h]
     b0=cs[lead[0]][1];vv=[cs[f][0] for f in group];kk=[b0-cs[f][1] for f in group]
     extra=[(lambda q,vv=vv,kk=kk:max(dot(v,q)+k for v,k in zip(vv,kk)),b0)]
     remain.extend(cs[f] for f in cs if f not in group);typ='small merged';nm+=1
    ty[typ]+=1
    ids=[i for i,q in enumerate(stock) if all(dot(v,q)<=b for v,b in fixed)]
    comps=extra+[(lambda q,v=v:dot(v,q),b) for v,b in remain]
    assert len(comps)<=3
    R=[]
    for fn,b in comps:
     ys=sorted({fn(stock[i]) for i in ids});rr={x:k for k,x in enumerate(ys)}
     R.append((rr,max([rr[y] for y in ys if y<=b] or [-1])))
    for i in ids:
     y=sum(F(1,4)*pw(5,rr[fn(stock[i])]-end) for (fn,_),(rr,end) in zip(comps,R))
     assert (y<1)==(i in D);rankchecks+=1
   for e,f in combinations(E,2):
    v=norm(sub(e,f))
    for i,x in enumerate(X):
     m=abs(C[e]*term(e,x)/(C[f]*term(f,x)))
     if F(1,A)<=m<=A:near.add((v,dot(v,stock[i])));allN.add(i)
   assert set(range(len(X)))<=allD|allN
   z0=set()
   for v,h in near:
    ids=[i for i,q in enumerate(stock) if dot(v,q)==h];q0=stock[ids[0]];B=basis(v);CP=defaultdict(F)
    for e,k in C.items():
     ff=tuple(dot(e,w) for w in B)
     assert min(ff)==0 and max(ff)>=0
     CP[ff]+=k*term(e,X[ids[0]])
    for i in ids:
     a,b=tomap(stock[i],q0,B);s=sum(k*pw(L,a*j+b*l) for (j,l),k in CP.items());assert s==vals[i]
     if s>0:pos.add(i)
     elif s<0:neg.add(i)
     else:z0.add(i)
     ps+=1
    planes+=1
   assert pos=={i for i,z in enumerate(vals) if z>0}
   assert neg=={i for i,z in enumerate(vals) if z<0}
   assert z0=={i for i,z in enumerate(vals) if z==0}
   nt+=1;ns+=len(X)
print("actual rational even-power 3D lp balls",nt,"physical scores",ns,"dominant labels/full remainder bounds",nd,upperchecks)
print("bounded radius dominance cases",sorted(ty.items()),"merged",nm,"rank-halfspace signs",rankchecks,"true positive-axis projected planes",planes,"exact full-polynomial pullbacks",ps)
# Exact Fraction interval sqrt; resolves strict p=3/2 true distances.
def sqrt_interval(x,bits):
 assert x>=0
 if not x:return F(0),F(0)
 D=1<<bits;n=(x.numerator*D*D)//x.denominator
 k=isqrt(n)
 lo=F(k,D)
 if lo*lo==x:return lo,lo
 hi=F(k+1,D);assert lo*lo<x<hi*hi
 return lo,hi
def pow32_interval(x,bits):
 x=abs(x);a,b=sqrt_interval(x,bits);return x*a,x*b
def pow32_exact(x):
 x=abs(x);a=isqrt(x.numerator);b=isqrt(x.denominator)
 assert a*a==x.numerator and b*b==x.denominator
 return x*F(a,b)
def score32_sign(x,c,R):
 for bits in (32,64,128,256,512,1024,2048,4096):
  lo=hi=-R
  for a,b in zip(x,c):
   l,h=pow32_interval(a-b,bits);lo+=l;hi+=h
  if lo>0:return 1
  if hi<0:return -1
  if lo==hi==0:return 0
 raise AssertionError("interval failed")
# Real lp rectangle lower; choose powers enabling exact rational centers.
def rects(P):
 xx=sorted({p[0] for p in P});yy=sorted({p[1] for p in P})
 for i,a in enumerate(xx):
  for b in xx[i:]:
   for j,c in enumerate(yy):
    for d in yy[j:]:yield a,b,c,d
cnt=ss=common=ratcnt=ratss=0
for p in (2,4,6,8,F(3,2)):
 if isinstance(p,F):
  # c1 and Lambda powers are squares, positive root c2,c3 is square of U/p.
  Lam=F(256);MM=F(16);DD=F(8);rp_eval=pow32_exact
 else:
  B0=32;Lam=F(B0**(p-1));MM=F(8*p);DD=F(8**(p-1));rp_eval=lambda x,p=p:abs(x)**p
 P=[(a,b) for a in range(-2,1) for b in range(-2,3)]
 # Choose K large enough uniformly for small y/c2, z/c3 and common core.
 for K in range(1,1000):
  X=[(pw(Lam,a),pw(Lam,a+b-K),pw(Lam,a-b-K)) for a,b in P]
  minimum_c1=MM*pw(Lam,-2)
  if isinstance(p,F):
   Tl=p*pow32_exact(minimum_c1)/minimum_c1
   W=Tl*pw(Lam,K-2)/DD
   minB= (W/p)**2
  else:
   Tl=p*minimum_c1**(p-1);minB=minimum_c1*pw(B0,K-2)/8
  if minB>=100*int(p+1) and max(max(x[1:]) for x in X)<=minB/(100*int(p+1)):break
 else:raise AssertionError
 for a,b,c,d in rects(P):
  c1=MM*pw(Lam,b)
  if isinstance(p,F):
   T=p*pow32_exact(c1)/c1;U=T*pw(Lam,K-d)/DD;V=T*pw(Lam,K+c)/DD
   c2=(U/p)**2;c3=(V/p)**2
  else:
   T=p*c1**(p-1);c2=c1*pw(B0,K-d)/8;c3=c1*pw(B0,K+c)/8
   U=p*c2**(p-1);V=p*c3**(p-1)
  C=T*pw(Lam,a)/DD;cc=(c1,-c2,-c3)
  rpow=sum(rp_eval(x) for x in cc)-C;assert rpow>0
  got=set()
  for i,x in enumerate(X):
   sig=score32_sign(x,cc,rpow) if isinstance(p,F) else ((lpval(x,cc,p,rpow)>0)-(lpval(x,cc,p,rpow)<0))
   assert sig!=0
   if sig<0:got.add(i)
   if isinstance(p,F):ratss+=1
   else:ss+=1
  assert got=={i for i,(x,y) in enumerate(P) if a<=x<=b and c<=y<=d}
  # Sample common core; increase K if needed would preserve target score margins.
  q0=(F(0),F(-1),F(-1))
  for j in range(3):
   for ep in (-1,1):
    z=list(q0);z[j]+=F(ep,4)
    sig=score32_sign(z,cc,rpow) if isinstance(p,F) else ((lpval(z,cc,p,rpow)>0)-(lpval(z,cc,p,rpow)<0))
    assert sig<0;common+=1
  if isinstance(p,F):ratcnt+=1
  else:cnt+=1
print("genuine even-power rectangle ball witnesses",cnt,"exact physical signs",ss,"rational p=3/2 true interval-certified witnesses",ratcnt,"strict signs",ratss,"common-core physical checks",common)
# Fixed unit lp balls on tiny common-base 4D stocks realizing upper orthants.
# Choose rational normal ray alpha and exact rational lambda by bisection
# around lambda^p H+8p s lambda^(p-1)=1. No floating center or radius.
fc=fs=fcommon=0
for p in (2,4,6):
 B0=16;Lam=B0**(p-1);d=4
 P=sorted(rng.sample(list(product(range(-2,1),repeat=d)),15))
 X=[tuple(pw(Lam,v) for v in row) for row in P]
 queries=[]
 for bs in product(range(-2,1),repeat=d):
  alpha=tuple(pw(B0,-b) for b in bs)
  H=sum(a**p for a in alpha)
  target={i for i,row in enumerate(P) if all(x<=b for x,b in zip(row,bs))}
  queries.append((alpha,H,target))
 for D in range(2,100):
  s=pw(Lam,-D);XX=[tuple(s*x for x in row) for row in X]
  balls=[];good=True
  for alpha,H,target in queries:
   lo=F(0);hi=F(1)
   for _ in range(150):
    mid=(lo+hi)/2
    if H*mid**p+8*p*s*mid**(p-1)>1:hi=mid
    else:lo=mid
   t=(lo+hi)/2;cc=tuple(-t*a for a in alpha)
   got={i for i,x in enumerate(XX) if lpval(x,cc,p,F(1))<0}
   if got!=target:good=False;break
   balls.append(cc)
  if good:break
 else:raise AssertionError
 delta=F(1,10000)
 for cc,(_,H,ids) in zip(balls,queries):
  assert sum(abs(a)**p for a in cc)>F(1,2)**p
  for i,x in enumerate(XX):
   sgn=lpval(x,cc,p,F(1));assert sgn!=0 and (sgn<0)==(i in ids);fs+=1
  q0=[-delta]*4
  for j in range(4):
   for ep in (-1,1):
    q=q0.copy();q[j]+=ep*delta/8
    assert lpval(q,cc,p,F(1))<0;fcommon+=1
  fc+=1
print("true unit lp 4D orthant witnesses",fc,"exact physical signs",fs,"common fixed interior sample checks",fcommon)
print("PASS even lp upper, rational-p lower, and unit-radius high-dimensional transfer")
