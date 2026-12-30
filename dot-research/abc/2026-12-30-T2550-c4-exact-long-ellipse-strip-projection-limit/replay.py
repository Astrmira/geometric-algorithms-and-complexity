from fractions import Fraction as F
from itertools import combinations,product
from random import Random
from math import isqrt
rng=Random(4208)
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def add(a,b):return a[0]+b[0],a[1]+b[1]
def mul(a,t):return a[0]*t,a[1]*t
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def norm2(a):return dot(a,a)
def perp(a):return -a[1],a[0]
def unit(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def pt(x,y):return F(x),F(y)
def gcd_dir(w):
 if w==(0,0):return None
 x,y=w
 if x:return F(1),y/x
 return F(0),F(1)
def hull(S):
 S=sorted(set(S))
 if len(S)<=1:return S
 def half(A):
  H=[]
  for p in A:
   while len(H)>1 and cross(sub(H[-1],H[-2]),sub(p,H[-1]))<=0:H.pop()
   H.append(p)
  return H
 return half(S)[:-1]+half(list(reversed(S)))[:-1]
def edges(H):
 if len(H)==1:return [(H[0],H[0])]
 if len(H)==2:return [(H[0],H[1])]
 return list(zip(H,H[1:]+H[:1]))
def onseg(p,a,b):return cross(sub(b,a),sub(p,a))==0 and dot(sub(p,a),sub(p,b))<=0
def contains(H,p):
 if len(H)==1:return H[0]==p
 if len(H)==2:return onseg(p,*H)
 return all(cross(sub(b,a),sub(p,a))>=0 for a,b in edges(H))
def pointseg(p,a,b):
 e=sub(b,a);d=norm2(e)
 if not d:return norm2(sub(p,a))
 t=max(F(0),min(F(1),dot(sub(p,a),e)/d))
 return norm2(sub(p,add(a,mul(e,t))))
def pointhull(p,H):
 return F(0) if contains(H,p) else min(pointseg(p,a,b) for a,b in edges(H))
def intersect(a,b,c,d):
 if any((onseg(a,c,d),onseg(b,c,d),onseg(c,a,b),onseg(d,a,b))):return True
 x=cross(sub(b,a),sub(c,a));y=cross(sub(b,a),sub(d,a));z=cross(sub(d,c),sub(a,c));w=cross(sub(d,c),sub(b,c))
 return x*y<0 and z*w<0
def dist_hull2(A,B):
 if any(contains(A,p) for p in B) or any(contains(B,p) for p in A):return F(0)
 if any(intersect(a,b,c,d) for (a,b),(c,d) in product(edges(A),edges(B))):return F(0)
 return min(min(pointhull(p,A) for p in B),min(pointhull(p,B) for p in A))
def pairdiff(P):return [sub(x,y) for x,y in combinations(P,2)]
def candidates(C,S):
 pp=pairdiff(S);cc=pairdiff(C);cp=[sub(c,p) for c,p in product(C,S)]
 mm=[sub(mul(c,2),add(p,q)) for c in C for i,p in enumerate(S) for q in S[i:]]
 return set(x for z in [perp(w) for w in pp+cc+mm]+pp+cp if (x:=gcd_dir(z)) is not None)
def angular_rad(C,S,w):
 X=sorted(dot(p,w) for p in S);L,c0=min((dot(c,w),c) for c in C);U,c1=max((dot(c,w),c) for c in C)
 V=[(min(abs(y-L) for y in X),L),(min(abs(y-U) for y in X),U)]+[((y-x)/2,(x+y)/2) for x,y in zip(X,X[1:]) if 2*L<=x+y<=2*U]
 # In small stocks independently evaluate each midpoint against all inventory projections.
 if len(S)<=10:assert all(t==min(abs(y-x) for y in X) for t,x in V)
 t,x=max(V);q=c0 if U==L else add(c0,mul(sub(c1,c0),(x-L)/(U-L)))
 assert dot(q,w)==x and contains(C,q) and min(abs(dot(sub(p,q),w)) for p in S)==t
 return t*t/norm2(w),q
def exact(C,S):
 W=candidates(C,S) or {pt(1,0)}
 vals=[(rr,w,q) for w in W for rr,q in [angular_rad(C,S,w)]]
 r2,w,q=max(vals)
 assert contains(C,q) and all(dot(sub(p,q),w)**2>=r2*norm2(w) for p in S)
 return r2,w,q,len(W)
def pw(p,c,v,a2,b2):
 z=sub(p,c);return dot(z,perp(v))**2/a2+dot(z,v)**2/b2
def ceil_sqrt(x,M=10**6):
 n=isqrt(x.numerator*M*M//x.denominator)+1;q=F(n,M);assert q*q>x;return q
def floorr(x):return x.numerator//x.denominator
banks=0;directions=0;angularcontrols=0;partitions=0;partitionbanks=0;hits=0;criticalbad=0;outside=0;degens=0;M2counts=0
for bank in range(100):
 if bank<4:
  C=hull([pt(0,0)] if bank<2 else [pt(0,0),pt(8,0)])
  S=[pt(0,0)] if bank%2==0 else [pt(3,4),pt(-5,-2)]
 elif bank<12:
  C=hull([pt(0,0),pt(4,0),pt(4,2),pt(0,2)])
  S=[pt(0,0),pt(4,0)] if bank%2==0 else [pt(-2,1),pt(6,1),pt(2,0)]
 else:
  H=hull([pt(rng.randrange(-10,11),rng.randrange(-10,11)) for _ in range(9)]);C=H
  if bank%2==0:
   S=list(set([mul(add(H[rng.randrange(len(H))],H[rng.randrange(len(H))]),F(1,2)) for _ in range(rng.randrange(1,8))]))
  else:
   S=list(set([pt(rng.randrange(-17,18),rng.randrange(-17,18)) for _ in range(rng.randrange(1,8))]))
 assert S
 r2,w,q,k=exact(C,S);directions+=k;banks+=1
 if len(C)<3:degens+=1
 if all(contains(C,p) for p in S):
  upper=max(pointhull(c,hull(S)) for c in C);gap=F(0)
  for mask in range(1,1<<(len(S)-1)):
   A=hull([p for i,p in enumerate(S) if mask>>i&1]);B=hull([p for i,p in enumerate(S) if not(mask>>i&1)])
   assert A and B;gap=max(gap,dist_hull2(A,B)/4);partitions+=1
  assert r2==max(upper,gap);partitionbanks+=1
 else:outside+=1
 for t in range(-40,41):
  for den in (1,7,19):
   v=unit(F(t,den));assert norm2(v)==1
   rr,qq=angular_rad(C,S,v);assert rr<=r2;angularcontrols+=1
 # A strict actual strip winner and literal finite ellipse failure at equality for the worst direction.
 # At equality r>0, every normalized transverse square >=r^2; actual finite ellipse can't hit.
 if r2>0:
  assert all(dot(sub(p,q),w)**2/norm2(w)>=r2 for p in S);criticalbad+=1
 b=ceil_sqrt(r2*F(121,100)+F(1,100));b2=b*b;assert b2>r2
 M2=max(norm2(sub(p,c)) for p,c in product(S,C));a2=max(b2,M2/(1-r2/b2)+b2);assert r2/b2+M2/a2<1;M2counts+=len(S)*len(C)
 testC=C+[mul(add(c,d),F(1,2)) for c,d in combinations(C,2)]
 for c in testC:
  for t in range(-12,13):
   v=unit(F(t,7));assert min(pw(p,c,v,a2,b2) for p in S)<1;hits+=1
print('angular banks',banks,'candidate directions',directions,'independent rational direction tests',angularcontrols,'partition banks',partitionbanks,'exhaustive partition hull-distance comparisons',partitions,'outside stocks',outside,'degenerate center domains',degens,'actual worst-direction failure controls',criticalbad,'M2 vertex checks',M2counts,'actual long ellipse hits',hits,'PASS',flush=True)
narrow=0;stripcontrols=0;lower=0;linecontrols=0;narrowbanks=0;exactfloor=0
for aa,bb,WW,hh in [(100,1,7,F(9,10)),(10000,1,30,F(99,100)),(500,2,37,F(3,2)),(50000,F(1,10),80,F(1,20)),(60,2,1,F(1,10)),(10000,1,16,0),(100,1,0,F(1,2)),(1000,1,30,F(1,10))]:
 a,b,W,h=map(F,(aa,bb,WW,hh));D2=W*W+4*h*h;B2=b*b*(1-D2/(a*a));assert B2>h*h
 beta=F(isqrt(B2.numerator*10**12//B2.denominator)-1,10**6);assert h<beta and beta*beta<B2
 d0=beta*beta-h*h;delta=max(F(0),F(isqrt(d0.numerator*10**12//d0.denominator)-1,10**6));assert delta*delta+h*h<beta*beta
 if W<=2*delta:S=[pt(W/2,0)]
 else:
  n=floorr((W-2*delta)/(2*beta))+2;S=[pt(delta+(W-2*delta)*F(i,n-1),0) for i in range(n)]
  assert S[1][0]-S[0][0]<2*beta
 C=hull([pt(0,-h),pt(0,h),pt(W,-h),pt(W,h)])
 r2,_,_,k=exact(C,S);assert r2<beta*beta
 # Exact projected union at a rational direction where the ellipse is rotated arbitrarily.
 for i,j in product(range(9),range(5)):
  c=pt(W*F(i,8),h*(F(j,2)-1))
  for t in range(-20,21):
   v=unit(F(t,13));assert min(pw(p,c,v,a*a,b*b) for p in S)<1;narrow+=1
 for t in range(-31,32):
  v=unit(F(t,11));rr,_=angular_rad(C,S,v);assert rr<beta*beta;stripcontrols+=1
 # diameter packing lower determined by rational squared distance without approximating sqrt.
 k0=isqrt(D2.numerator*(2*b).denominator**2//(D2.denominator*(2*b).numerator**2))
 assert 4*b*b*k0*k0<=D2<4*b*b*(k0+1)**2
 # rational center packing along the horizontal segment, and exact finite ellipse disjoint transverse slabs.
 H=[2*b*i for i in range(floorr(W/(2*b))+1)];assert H[-1]<=W
 assert all(y-x>=2*b for x,y in combinations(H,2));lower+=len(H)
 assert len(S)>=len(H)
 if floorr(W/(2*beta))==floorr(W/(2*b)):
  assert len(S)<=floorr(W/(2*b))+2;exactfloor+=1
 print('narrow actual a,b,W,h',a,b,W,h,'stock',len(S),'diameter packing bound',k0+1,'horizontal bound',len(H),'r^2 =',r2,flush=True)
 narrowbanks+=1
for L in (0,F(1,3),1,2,3,4,11,F(41,3),100):
 for b in (F(1,3),F(1),F(3,2)):
  L=F(L);n=floorr(L/(2*b))+1;P=[pt(L*F(2*i+1,2*n),0) for i in range(n)];H=[pt(2*b*i,0) for i in range(n)];assert H[-1][0]<=L and all(norm2(sub(p,q))>=4*b*b for p,q in combinations(H,2))
  for i in range(101):
   c=pt(L*F(i,100),0);assert min(norm2(sub(p,c)) for p in P)<b*b;linecontrols+=1
print('narrow banks',narrowbanks,'actual ellipse hits',narrow,'rational direction strip controls',stripcontrols,'horizontal disjoint stock centers',lower,'additive-one integer banks',exactfloor,'all-aspect exact line distance controls',linecontrols,'PASS',flush=True)
