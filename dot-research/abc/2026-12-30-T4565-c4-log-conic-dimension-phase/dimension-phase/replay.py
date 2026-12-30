#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations,product
from collections import defaultdict
from math import gcd
import random
rng=random.Random(917360)
def pw(L,e):return F(L)**e
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def evec(n,i,k=1):return tuple(k if j==i else 0 for j in range(n))
def floorlog(L,r):
 t=0
 if r>=1:
  while pw(L,t+1)<=r:t+=1
 else:
  while pw(L,t)>r:t-=1
 assert pw(L,t)<=r<pw(L,t+1)
 return t
def normalize(v):
 g=0
 for z in v:g=gcd(g,abs(z))
 v=tuple(z//g for z in v)
 if next(z for z in v if z)<0:v=tuple(-z for z in v)
 return v
def kernel(v):
 non=[i for i,x in enumerate(v) if x]
 if len(non)==1:return [evec(3,j) for j in range(3) if j!=non[0]]
 i,j=non;k=next(k for k in range(3) if k!=i and k!=j)
 w=tuple(v[j] if l==i else -v[i] if l==j else 0 for l in range(3))
 return [w,evec(3,k)]
def tomap(p,p0,B):
 d=sub(p,p0)
 i=next(i for i,x in enumerate(B[0]) if x)
 j=next(j for j,x in enumerate(B[1]) if x)
 a=F(d[i],B[0][i]);b=F(d[j],B[1][j])
 assert a.denominator==b.denominator==1
 assert tuple(a*u+b*v for u,v in zip(*B))==d
 return int(a),int(b)
def evalp(C,L,p):return sum((c*pw(L,dot(e,p)) for e,c in C.items()),F(0))
A=64*9
sep=[(0,0,0)]+[evec(3,j,k) for j in range(3) for k in (1,2)]
def gen_ellipsoid(L,P,b):
 M=[[rng.randrange(-3,4) for _ in range(3)] for _ in range(3)]
 Q=[[sum(M[k][i]*M[k][j] for k in range(3))+(i==j) for j in range(3)] for i in range(3)]
 c=[pw(L,x) for x in rng.choice(P)]
 def dist(p):
  d=[pw(L,x)-v for x,v in zip(p,c)]
  return dot(d,[dot(row,d) for row in Q])
 r=dist(rng.choice(P))
 if r<=0:r=F(1)
 if b%3:r*=F(3,2) if b%2 else F(2,3)
 coef={(0,0,0):dot(c,[dot(row,c) for row in Q])-r}
 for i in range(3):
  coef[evec(3,i,2)]=F(Q[i][i])
  coef[evec(3,i)]=-2*dot(Q[i],c)
 for i,j in combinations(range(3),2):
  coef[tuple(a+b for a,b in zip(evec(3,i),evec(3,j)))]=F(2*Q[i][j])
 # independently verify SPD via Gram and principal minors
 assert Q[0][0]>0 and Q[0][0]*Q[1][1]>Q[0][1]**2
 det=sum((1 if (i,j,k) in [(0,1,2),(1,2,0),(2,0,1)] else -1)*Q[0][i]*Q[1][j]*Q[2][k] for i,j,k in [(0,1,2),(1,2,0),(2,0,1),(0,2,1),(2,1,0),(1,0,2)])
 assert det>0
 return Q,c,r,coef
def dom_partition(L,P,C,e):
 E=[f for f in sep if C.get(f,0)]
 B=[(sub(e,f),floorlog(L,A*abs(C[f]/C[e]))+1) for f in E if f!=e]
 dom={i for i,p in enumerate(P) if all(dot(v,p)>=h for v,h in B)}
 assert dom=={i for i,p in enumerate(P) if all(abs(C[e]*pw(L,dot(e,p)))>A*abs(C[f]*pw(L,dot(f,p))) for f in E if f!=e)}
 if e==(0,0,0):
  assert all(sum(x!=0 for x in v)==1 for v,h in B)
  return dom,[dom] if dom else []
 k=max(e);ix=e.index(k);other=[j for j in range(3) if j!=ix]
 H=[];lines={j:[] for j in other}
 for v,h in B:
  non=[j for j in other if v[j]!=0]
  if not non:H.append((v[ix],h));continue
  assert len(non)==1
  j=non[0];assert v[j]<0
  lines[j].append((F(-v[ix],v[j]),F(h,v[j])))
 pieces=[]
 for g,h in product(*(lines[j] or [None] for j in other)):
  chosen=dict(zip(other,(g,h)))
  interval=set()
  for i,p in enumerate(P):
   u=p[ix]
   if not all(v*u>=b for v,b in H):continue
   if not all(g is None or all(g[0]*u+g[1]<=a*u+b for a,b in lines[j]) for j,g in chosen.items()):continue
   interval.add(i)
  if interval:
   lo=min(P[i][ix] for i in interval);hi=max(P[i][ix] for i in interval)
   assert interval=={i for i,p in enumerate(P) if lo<=p[ix]<=hi}
  S={i for i in interval if all(g is None or P[i][j]-g[0]*P[i][ix]<=g[1] for j,g in chosen.items())}
  if S:
   assert S<=dom
   pieces.append(S)
 assert (set().union(*pieces) if pieces else set())==dom
 return dom,pieces
cases=real=score=domcount=dombox=nearplanes=projscore=maxplanes=zero=0
for L in (2,8,64,1024):
 banks=[
  list(product(range(-2,3),range(-2,3),range(-2,3))),
  [(p,q,p+q) for p in range(-5,6) for q in range(-4,5)],
  sorted(rng.sample(list(product(range(-7,8),range(-7,8),range(-7,8))),90))
 ]
 for P in banks:
  for b in range(12):
   Q,c,r,C0=gen_ellipsoid(L,P,b)
   sigma=1 if b%2 else -1;closed=b%3==0
   C={e:sigma*v for e,v in C0.items() if v}; E=[f for f in sep if C.get(f,0)]
   vals=[]
   for p in P:
    xx=[pw(L,t) for t in p];d=[x-y for x,y in zip(xx,c)]
    act=sigma*(dot(d,[dot(row,d) for row in Q])-r)
    assert act==evalp(C,L,p)
    vals.append(act);zero+=act==0
   T={i for i,z in enumerate(vals) if z<0 or(closed and z==0)}
   allD=set();trueD=set()
   for e in E:
    ids,ps=dom_partition(L,P,C,e)
    assert not (ids&allD)
    allD|=ids
    assert ids<=T if C[e]<0 else not (ids&T)
    if C[e]<0:
     trueD|=ids;dombox+=len(ps)
    domcount+=len(ids)
   # Exact projected Laurent coefficients on every near-tie plane.
   near=set();allnear=set();trueN=set()
   for e,f in combinations(E,2):
    v=sub(e,f);vn=normalize(v);G=defaultdict(list)
    for i,p in enumerate(P):
     u=abs(C[e]/C[f])*pw(L,dot(v,p))
     if F(1,A)<=u<=A:G[dot(vn,p)].append(i)
    assert len(G)<=floorlog(L,F(A*A))+1
    maxplanes=max(maxplanes,len(G))
    for h,ids in G.items():
     assert set(ids)=={i for i,p in enumerate(P) if dot(vn,p)==h}
     allnear.update(ids);near.add((vn,h))
   for vn,h in near:
    ids=[i for i,p in enumerate(P) if dot(vn,p)==h];p0=P[ids[0]];B=kernel(vn)
    assert all(dot(vn,w)==0 for w in B)
    D=defaultdict(F)
    for e,c0 in C.items():D[tuple(dot(e,w) for w in B)]+=c0*pw(L,dot(e,p0))
    for i in ids:
     t=tomap(P[i],p0,B)
     z=evalp(D,L,t)
     assert z==vals[i]
     if z<0 or(closed and z==0):trueN.add(i)
     projscore+=1
    nearplanes+=1
   assert set(range(len(P)))<=allD|allnear
   assert trueD|trueN==T
   cases+=1;real+=1;score+=len(P)
print("actual rotated SPD 3D ellipsoid inside/outside tests",cases,"true scores",score,"exact boundary zeros",zero)
print("dominant labels",domcount,"true dominant 3D box pieces",dombox,"exact near-tie log planes",nearplanes,"max parallel levels per pair",maxplanes,"Laurent pullback identities",projscore)
# Positive definite quadratic cross magnitude certified directly in small exact banks.
gram=0
for i in range(3):
 for j in range(i+1,3):
  for a,b in product(range(1,6),repeat=2):
   for c in range(-6,7):
    if a*b<c*c:continue
    for x,y in product((F(1,8),F(1),F(8)),repeat=2):
     assert (2*c*x*y)**2<=4*(a*x*x)*(b*y*y)
     gram+=1
# Independent true 3D ball lower stock for rectangle masks and common fixed ball.
def boxrect(P):
 xs=sorted({p[0] for p in P});ys=sorted({p[1] for p in P})
 for i,a in enumerate(xs):
  for b in xs[i:]:
   for j,c in enumerate(ys):
    for d in ys[j:]:
     yield a,b,c,d
def ball_score(p,center,rad):return sum((x-y)**2 for x,y in zip(p,center))-rad
offsets=[(F(0),F(-1),F(-1))]
for j in range(3):
 for s in (-1,1):
  x=[F(0),F(-1),F(-1)];x[j]+=F(s,4);offsets.append(tuple(x))
nb3=ns3=common3=0
for Lam in (9,16,64):
 for P0 in ([(p,q) for p in range(-4,1) for q in range(-3,2)],sorted(rng.sample(list(product(range(-6,1),range(-5,5))),18))):
  lo=min(p for p,q in P0); hi=max(p for p,q in P0);ql=min(q for p,q in P0);qh=max(q for p,q in P0)
  Tlo=8*pw(Lam,lo);Thi=8*pw(Lam,hi)
  K=0
  while True:
   X=[(pw(Lam,p),pw(Lam,p+q-K),pw(Lam,p-q-K)) for p,q in P0]
   if all(max(x)<=1 for x in X) and max((y*y+z*z)/x for x,y,z in X)<=Tlo/4 and Tlo*pw(Lam,K+ql)/8>=8*(Thi+Thi/8+1):break
   K+=1
  for a,b,c,d in boxrect(P0):
   T=8*pw(Lam,b);C=T*pw(Lam,a)/8
   U=T*pw(Lam,K-d)/8;V=T*pw(Lam,K+c)/8
   center=(T/2,-U/2,-V/2);rad=dot(center,center)-C;assert rad>0
   assert U+V>=8*(T+C+1)
   assert F(3)+T/4+C-F(3,4)*(U+V)<0
   for w in offsets:
    assert ball_score(w,center,rad)<0
    common3+=1
   true=set()
   for i,(x,y,z) in enumerate(X):
    ps=ball_score((x,y,z),center,rad)
    direct=x*x+y*y+z*z-T*x+U*y+V*z+C
    assert ps==direct
    if a<=P0[i][0]<=b and c<=P0[i][1]<=d:assert direct/(T*x)<=-F(1,4)
    else:assert direct>0
    if ps<0:true.add(i)
    ns3+=1
   assert true=={i for i,(p,q) in enumerate(P0) if a<=p<=b and c<=q<=d}
   nb3+=1
# 4D upper-orthants to actual balls, with independent finite rectangle-dual test.
nb4=ns4=common4=dual4=0
for Lam in (9,16,64):
 rects=[]
 for a in range(4):
  for b in range(a+1,5):
   for c in range(3):
    for d in range(c+1,4):
     if (a+b+c+d)%3:rects.append((a,b,c,d))
 raw=[(a,-b,c,-d) for a,b,c,d in rects]
 ranks=[]
 for j in range(4):
  vals=sorted({p[j] for p in raw})
  ranks.append({x:i-len(vals)+1 for i,x in enumerate(vals)})
 P=[tuple(ranks[j][p[j]] for j in range(4)) for p in raw]
 X=[tuple(pw(Lam,t) for t in p) for p in P]
 # rank thresholds for each actual planar rectangle-stabbing point
 for qx,qy in product([F(j,2) for j in range(9)],[F(j,2) for j in range(7)]):
  QR=(qx,-qx,qy,-qy);br=[]
  for j in range(4):
   br.append(max([r for x,r in ranks[j].items() if x<=QR[j]] or [min(ranks[j].values())-1]))
  coeff=[F(1,8)/pw(Lam,b) for b in br]
  T=25;center=tuple(-T*v/2 for v in coeff);rad=dot(center,center)+T
  assert T>F(81,16) # (sqrt(4)+1/4)^2
  for j in range(4):
   for s in (-1,1):
    w=[F(-1)]*4;w[j]+=F(s,4)
    assert ball_score(w,center,rad)<0
    common4+=1
  for i,p in enumerate(X):
   a,b,c,d=rects[i];old=a<=qx<=b and c<=qy<=d
   ort=all(t<=b for t,b in zip(P[i],br))
   assert old==ort
   z=ball_score(p,center,rad)
   assert z==dot(p,p)+T*(dot(coeff,p)-1)
   assert (z<0)==ort
   ns4+=1;dual4+=1
  nb4+=1
print("exact PSD cross Gram inequalities",gram)
print("real 3D balls rectangle witnesses",nb3,"actual distance/radius checks",ns3,"fixed common interior-ball sample controls",common3)
print("real 4D balls orthant/rectangle-dual witnesses",nb4,"actual distance/radius checks",ns4,"exact dual incidence controls",dual4,"fixed common ball controls",common4)

# Exact rational stereographic base-ball to ambient-ball identity.
def stereo(x):
 s=dot(x,x);den=1+s
 return tuple(2*v/den for v in x)+((s-1)/den,)
def lift_ball(c,r2):
 C=dot(c,c)-r2
 n=tuple(-t for t in c)+((1-C)/2,)
 h=-(1+C)/2
 ca=tuple(-t for t in n);ra=1+dot(n,n)+2*h
 assert ra==r2+(1-C)**2/4>0
 return ca,ra
sphscore=sphnorm=sphquery=sphcore=0
for dim in (3,4):
 for L in (9,16):
  # All base label coordinates are powers in a tiny fixed box;
  # their spherical images remain close to the south pole.
  P=[tuple(pw(L,t-12) for t in rp) for rp in rng.sample(list(product(range(-2,1),repeat=dim)),14)]
  SP=[stereo(p) for p in P]
  for p,s in zip(P,SP):
   assert dot(s,s)==1;sphnorm+=1
   assert dot(sub(s,tuple([F(0)]*dim+[F(-1)])),sub(s,tuple([F(0)]*dim+[F(-1)])))<F(1,10**8)
  for q in range(15):
   c=tuple(rng.choice(P)[j] for j in range(dim))
   w=rng.choice(P);r=dot(sub(w,c),sub(w,c))
   if not r:r=F(1,L**30)
   if q%3:r*=F(3,2)
   ca,ra=lift_ball(c,r)
   for p,s in zip(P,SP):
    left=ball_score(s,ca,ra);right=2*ball_score(p,c,r)/(1+dot(p,p))
    assert left==right;sphscore+=1
   sphquery+=1
  # A common actual physical core control independent of stock.
  q0=tuple(F(-1) for _ in range(dim));C0=dot(q0,q0)
  for j in range(8):
   c=tuple(F(-2-j+i,1) for i in range(dim))
   r2=dot(sub(q0,c),sub(q0,c))+100
   ca,ra=lift_ball(c,r2)
   for i in range(dim):
    for eps in (-1,1):
     y=list(q0);y[i]+=F(eps,4)
     assert ball_score(stereo(tuple(y)),ca,ra)<0
     sphcore+=1
print("real rational spherical stock norm/locality controls",sphnorm,"actual ambient ball pullbacks",sphquery,"exact distance/sign identities",sphscore,"common-cap point checks",sphcore)
print("PASS physical common-base ball/ellipsoid dimension phases and stereographic transfer")


# Lift actual lower rectangle/orthant masks to spherical stocks, not just generic
# score identities. Fixed patch near the South pole and fixed common-cap center.
slo=sls=scc=0
for dim in (3,4):
 Lam=16
 if dim==3:
  Pr=[(p,q) for p in range(-11,-7) for q in range(-2,3)]
  Tlo=8*pw(Lam,min(p for p,q in Pr));Thi=8*pw(Lam,max(p for p,q in Pr));ql=min(q for p,q in Pr)
  K=0
  while True:
   X=[(pw(Lam,p),pw(Lam,p+q-K),pw(Lam,p-q-K)) for p,q in Pr]
   if all(max(x)<=1 for x in X) and max((y*y+z*z)/x for x,y,z in X)<=Tlo/4 and Tlo*pw(Lam,K+ql)/8>=8*(Thi+Thi/8+1):break
   K+=1
  qs=[]
  for a,b,c,d in boxrect(Pr):
   T=8*pw(Lam,b);C=T*pw(Lam,a)/8;U=T*pw(Lam,K-d)/8;V=T*pw(Lam,K+c)/8
   cent=(T/2,-U/2,-V/2);rad=dot(cent,cent)-C
   ids={i for i,(p,q) in enumerate(Pr) if a<=p<=b and c<=q<=d}
   qs.append((cent,rad,ids))
  q0=(F(0),F(-1),F(-1))
 else:
  Pr=sorted(rng.sample(list(product(range(-10,-7),repeat=4)),20));X=[tuple(pw(Lam,t) for t in p) for p in Pr]
  qs=[]
  for bb in product(range(-10,-7),repeat=4):
   aa=[F(1,8)/pw(Lam,b) for b in bb];T=25;cent=tuple(-T*v/2 for v in aa);rad=dot(cent,cent)+T
   ids={i for i,p in enumerate(Pr) if all(t<=b for t,b in zip(p,bb))}
   qs.append((cent,rad,ids))
  q0=tuple(F(-1) for _ in range(4))
 SP=[stereo(p) for p in X];core=stereo(q0);south=tuple([F(0)]*dim+[F(-1)])
 assert all(dot(s,s)==1 and dot(sub(s,south),sub(s,south))<F(1,10**8) for s in SP)
 for cent,rad,ids in qs:
  ca,ra=lift_ball(cent,rad)
  got={i for i,s in enumerate(SP) if ball_score(s,ca,ra)<0}
  assert got==ids
  for j in range(dim):
   for eps in (-1,1):
    p=list(q0);p[j]+=F(eps,100)
    z=stereo(tuple(p));assert dot(sub(z,core),sub(z,core))<F(1,10*(dim+1))**2
    assert ball_score(z,ca,ra)<0;scc+=1
  slo+=1;sls+=len(SP)
print("direct lifted lower spherical ball witnesses",slo,"true ambient incidence checks",sls,"fixed common spherical-cap controls",scc)
print("PASS direct lower spherical mask and common-core lift")
