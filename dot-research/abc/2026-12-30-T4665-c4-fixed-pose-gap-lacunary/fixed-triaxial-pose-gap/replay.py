#!/usr/bin/env python3
"""Fixed-spectrum, fixed-radius real triaxial ellipsoids.
mpmath only finds nearby rational witness candidates. ALL asserted shape,
radius, centers, trace signs and common-core controls use Fraction exactly.
"""
from fractions import Fraction as F
from itertools import product
import mpmath as mp
mp.mp.dps=720
def pw(L,k):return F(L)**k
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def tr(A):return tuple(tuple(A[i][j] for i in range(len(A))) for j in range(len(A[0])))
def mm(A,B):return tuple(tuple(dot(a,b) for b in tr(B)) for a in A)
def mv(A,v):return tuple(dot(a,v) for a in A)
def matadd(A,B):return tuple(add(a,b) for a,b in zip(A,B))
def matsub(A,B):return tuple(sub(a,b) for a,b in zip(A,B))
I=tuple(tuple(F(i==j) for j in range(3)) for i in range(3))
def inv(A):
 B=[list(a)+list(b) for a,b in zip(A,I)]
 for k in range(3):
  i=next(i for i in range(k,3) if B[i][k]);B[k],B[i]=B[i],B[k]
  c=B[k][k];B[k]=[x/c for x in B[k]]
  for i in range(3):
   if i==k:continue
   c=B[i][k];B[i]=[x-c*y for x,y in zip(B[i],B[k])]
 return tuple(tuple(row[3:]) for row in B)
def det(A):
 return A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0])
def cayley(w):
 a,b,c=w
 O=((F(0),-c,b),(c,F(0),-a),(-b,a,F(0)))
 return mm(matadd(I,O),inv(matsub(I,O)))
def mf(a):return mp.mpf(a.numerator)/a.denominator
def mpM(A):return mp.matrix([[mf(x) for x in a] for a in A])
def mpV(v):return mp.matrix([mf(x) for x in v])
def rationalize(x,digits=680):
 b=10**digits
 return F(int(mp.nint(x*b)),b)
def Qscore(p,Q,c,r2):
 d=sub(p,c);return dot(d,mv(Q,d))-r2
def rects(P):
 xx=sorted({p[0] for p in P});yy=sorted({p[1] for p in P})
 for i,a in enumerate(xx):
  for b in xx[i:]:
   for j,c in enumerate(yy):
    for d in yy[j:]:
     yield a,b,c,d
L=32
R0=((F(1),F(0),F(0)),(F(0),F(3,5),F(-4,5)),(F(0),F(4,5),F(3,5)))
def onebank(J,eps,P):
 H=max(q for p,q in P)-min(q for p,q in P)+4
 S=[(-3*J+H*p,-2*J+q) for p,q in P]
 X=[(pw(L,p),pw(L,2*p),pw(L,p+q)) for p,q in S]
 lam=(F(1),1+eps,1+2*eps)
 D=tuple(tuple(lam[i] if i==j else F(0) for j in range(3)) for i in range(3))
 Q0=mm(mm(R0,D),tr(R0));E=Q0[2][2]
 ell0=(F(0),-lam[0],F(0))
 c0=tuple(-x/2 for x in mv(inv(Q0),ell0))
 v0=mv(tr(R0),c0);r20=dot(v0,mv(D,v0))
 assert dot(c0,mv(Q0,c0))==r20>0
 assert lam[-1]*(F(1,4)+F(1,100))**2<r20
 Rm=mpM(R0);Dm=mpM(D);I3=mp.eye(3);r0m=mf(r20);v0m=mpV(v0)
 copies=scores=cores=near=0
 for a0,b0,c0r,d0 in rects(P):
  a=-3*J+H*a0;b=-3*J+H*b0;c=-2*J+c0r;d=-2*J+d0
  DD=8*E*pw(L,d);C=DD*pw(L,c)/8;BB=DD*pw(L,a)/8;AA=DD*pw(L,c-b)/8
  assert max(AA,DD,C,BB)<F(1,10**12)
  AAm,DDm,Cm,BBm=map(mf,(AA,DD,C,BB))
  def geom(w):
   x,y,z=w
   O=mp.matrix([[0,-z,y],[z,0,-x],[-y,x,0]])
   R=(I3+O)*(I3-O)**-1*Rm;Q=R*Dm*R.T
   e=mp.matrix([0,Cm-Q[0,0],BBm]);return R,Q,e
  def fun(x,y,z):
   R,Q,e=geom((x,y,z))
   return Q[0,1]-AAm/2,Q[0,2]+DDm/2,(e.T*Q**-1*e)[0]/4-r0m
  w=mp.findroot(fun,(mp.mpf(0),mp.mpf(0),mp.mpf(0)),tol=mp.mpf("1e-680"),maxsteps=30)
  Rn,Qn,en=geom(tuple(w));cn=-(Qn**-1*en)/2;vn=Rn.T*cn
  # EXACT rational orthogonal rotation and rational ellipsoid surface center.
  R=mm(cayley(tuple(rationalize(t) for t in w)),R0)
  assert mm(tr(R),R)==I and det(R)==1
  assert all(abs(R[i][j]-R0[i][j])<F(1,10**10) for i in range(3) for j in range(3))
  Q=mm(mm(R,D),tr(R))
  # Through -v0 on fixed quadric, rational line with direction near vn+v0.
  W=tuple(rationalize(vn[i]+v0m[i]) for i in range(3))
  tau=2*dot(v0,mv(D,W))/dot(W,mv(D,W))
  vc=tuple(-x+tau*y for x,y in zip(v0,W));cc=mv(R,vc)
  assert dot(vc,mv(D,vc))==r20
  assert dot(cc,mv(Q,cc))==r20  # origin exactly on every ellipsoid
  assert Qscore((F(0),F(0),F(0)),Q,cc,r20)==0
  assert all(abs(Q[i][j]-Q0[i][j])<F(1,10**10) for i in range(3) for j in range(3))
  assert dot(sub(cc,c0),sub(cc,c0))<F(1,100)**2
  # Analytic exact normalized margins for the exact prescribed coefficients,
  # using rational grid labels and conservative baseline neighbourhood bounds.
  assert all(lam[-1]*t*t/(DD*pw(L,q))<=F(1,8) and lam[-1]*2*t/DD<=F(1,8) for (p,q),(t,_,s) in zip(S,X))
  target={i for i,(p,q) in enumerate(P) if a0<=p<=b0 and c0r<=q<=d0}
  got=set()
  for i,x in enumerate(X):
   actual=Qscore(x,Q,cc,r20)
   assert actual!=0
   if actual<0:got.add(i)
   scores+=1
  assert target==got
  # independent exact common Euclidean core sample offsets;
  # all points in the whole radius-1/4 core follow norm bound above.
  for j in range(3):
   for sign in (-1,1):
    z=list(c0);z[j]+=F(sign,4)
    assert Qscore(tuple(z),Q,cc,r20)<0;cores+=1
  copies+=1;near+=1
 return copies,scores,cores,near
banks=[
 (24,F(1,20),list(product(range(3),range(3)))),
 (37,F(1,10000),[(0,0),(0,2),(1,1),(1,3),(2,0),(2,2),(3,1),(3,3)])
]
tot=[0]*4
for J,eps,P in banks:
 vals=onebank(J,eps,P);tot=[a+b for a,b in zip(tot,vals)]
 print("fixed spectrum bank J",J,"spectral increment",eps,"labels",len(P),"queries/scores/core/rotation",vals,flush=True)
print("exact fixed-spectrum/radius rational ellipsoids",tot[0],"actual strict physical masks",tot[1],"common core physical controls",tot[2],"rotation closeness exact",tot[3],flush=True)
print("PASS fixed triaxial ellipsoid micro-rotation log-grid rectangle transfer",flush=True)

# Independent exact controls for fixed metric, bounded-radius upper.
from itertools import combinations
from collections import defaultdict
from math import gcd
import random
rng=random.Random(224017)
def ev(i,k=1):return tuple(k if j==i else 0 for j in range(3))
zero=(0,0,0);lin=[ev(j) for j in range(3)];sq=[ev(j,2) for j in range(3)]
def tm(e,x):
 y=F(1)
 for j,k in enumerate(e):y*=x[j]**k
 return y
def norm(v):
 g=0
 for x in v:g=gcd(g,abs(x))
 z=tuple(x//g for x in v)
 return tuple(-x for x in z) if next(x for x in z if x)<0 else z
def bas(v):
 ns=[i for i,x in enumerate(v) if x]
 if len(ns)==1:return [ev(j) for j in range(3) if j!=ns[0]]
 i,j=ns;k=next(k for k in range(3) if k not in ns)
 return [tuple(abs(v[j]) if a==i else abs(v[i]) if a==j else 0 for a in range(3)),ev(k)]
def tmap(P,P0,B):
 z=sub(P,P0);i=next(i for i,x in enumerate(B[0]) if x);j=next(j for j,x in enumerate(B[1]) if x)
 a=F(z[i],B[0][i]);b=F(z[j],B[1][j])
 assert a.denominator==b.denominator==1
 assert tuple(a*u+b*v for u,v in zip(*B))==z
 return int(a),int(b)
def fl(L,r):
 k=0
 if r>=1:
  while pw(L,k+1)<=r:k+=1
 else:
  while pw(L,k)>r:k-=1
 return k
def rankcheck(fs,bs,ids,X,target):
 assert len(fs)<=3
 rr=[];kk=[]
 for fn,b in zip(fs,bs):
  vals=sorted(set(fn(X[i]) for i in ids));d={a:j for j,a in enumerate(vals)}
  rr.append(d);kk.append(max([d[a] for a in vals if a<b] or [-1]))
 n=0
 for i in ids:
  z=sum(F(1,4)*pw(5,d[fn(X[i])]-k) for d,k,fn in zip(rr,kk,fs))
  assert (z<1)==(i in target);n+=1
 return n
uq=us=uc=ur=ume=up=ups=ui=uil=uip=0;tc=defaultdict(int)
for L in (2,16,64):
 Q=((F(1),F(0),F(-1,4)),(F(0),F(1),F(1,12)),(F(-1,4),F(1,12),F(1)))
 assert det(Q)>0
 fixed={**{ev(i,2):Q[i][i] for i in range(3)},**{add(ev(i),ev(j)):2*Q[i][j] for i in range(3) for j in range(i+1,3)}}
 P=[(t,2*t,s) for t in range(-12,-1) for s in range(2*t-2,2*t+3)]
 P+=rng.sample(list(product(range(-14,0),repeat=3)),25)
 P=sorted(set(P));X=[tuple(pw(L,k) for k in a) for a in P]
 queries=[(F(0),F(-1),F(0),F(0))]
 for b in range(36):
  a=F(rng.choice([-1,1]))*pw(L,rng.randrange(-23,-6))
  d=F(rng.choice([-1,1]))*pw(L,rng.randrange(-30,-9))
  z=F(rng.choice([-1,1]))*pw(L,rng.randrange(-34,-16))
  e=F(-1)+F(rng.choice([-1,1]))*pw(L,rng.randrange(-26,-7))
  queries.append((a,e,d,z))
 for e0,e1,e2,C0 in queries:
  ell=(e0,e1,e2);C={**fixed,**{ev(j):ell[j] for j in range(3)},zero:C0}
  C={e:v for e,v in C.items() if v}
  cent=tuple(-x/2 for x in mv(inv(Q),ell));r2=dot(cent,mv(Q,cent))-C0
  assert F(1,16)<=r2<=F(1)
  # radius interval [1/4,1] (two factor-2 bands); same bounded-center proof.
  A=576;Es=[e for e in sq+lin+[zero] if e in C];vals=[Qscore(x,Q,cent,r2) for x in X]
  assert vals==[sum(v*tm(e,x) for e,v in C.items()) for x in X]
  allD=set();pos=set();neg=set()
  for e in Es:
   Dm={i for i,x in enumerate(X) if all(abs(C[e]*tm(e,x))>A*abs(C[f]*tm(f,x)) for f in Es if f!=e)}
   assert not allD&Dm;allD|=Dm
   assert all(vals[i]*C[e]>0 for i in Dm)
   if C[e]>0:pos|=Dm
   else:neg|=Dm
   if not Dm:continue
   uc+=1
   fs0=[f for f in Es if f!=e]
   # Q fixed diagonal group and one bounded coefficient, exact masks.
   tt=max(abs(C.get(f,0)) for f in lin)
   if e in sq:
    fix=[f for f in sq if f!=e]
    if abs(C.get(zero,0))>=F(1,100):
     fix.append(zero);typ='diag const'
    else:
     h=next(f for f in lin if abs(C.get(f,0))>=F(1,10))
     fix.append(h);typ='diag lin'
    ids=[i for i,x in enumerate(X) if all(abs(C[f])*tm(f,x)<abs(C[e])*tm(e,x)/A for f in fix)]
    rem=[f for f in fs0 if f not in fix]
    fs=[lambda x,f=f:tm(f,x)/tm(e,x) for f in rem];bs=[abs(C[e]/C[f])/A for f in rem]
    ur+=rankcheck(fs,bs,ids,X,Dm)
   elif abs(C[e])>=(F(1,100) if e==zero else F(1,1000)):
    ids=[i for i,x in enumerate(X) if all(abs(C[f])*tm(f,x)<abs(C[e])*tm(e,x)/A for f in sq)]
    rem=[f for f in fs0 if f not in sq]
    fs=[lambda x,f=f:tm(f,x)/tm(e,x) for f in rem];bs=[abs(C[e]/C[f])/A for f in rem]
    typ='bounded non-square'
    ur+=rankcheck(fs,bs,ids,X,Dm)
   else:
    h=next(f for f in lin if abs(C.get(f,0))>=F(1,10));assert h!=e
    assert abs(C.get(zero,0))<F(1,100)
    w0=lambda x:max(abs(C[f])*tm(f,x)/tm(e,x) for f in sq)
    w1=lambda x:tm(h,x)/tm(e,x)
    left=[i for i,x in enumerate(X) if w0(x)>=abs(C[h])*w1(x)]
    right=[i for i in range(len(X)) if i not in set(left)]
    rem=[f for f in fs0 if f not in sq+[h]]
    fs=[lambda x,f=f:tm(f,x)/tm(e,x) for f in rem];bs=[abs(C[e]/C[f])/A for f in rem]
    ur+=rankcheck([w0]+fs,[abs(C[e])/A]+bs,left,X,Dm&set(left))
    ur+=rankcheck([w1]+fs,[abs(C[e]/C[h])/A]+bs,right,X,Dm&set(right))
    typ='small merge';ume+=1
   tc[typ]+=1
  near=set();covers=set()
  for e,f in combinations(Es,2):
   v=norm(sub(e,f))
   for i,x in enumerate(X):
    r=abs(C[e]*tm(e,x)/(C[f]*tm(f,x)))
    if F(1,A)<=r<=A:near.add((v,dot(v,P[i])));covers.add(i)
  assert set(range(len(X)))<=allD|covers
  for v,h in near:
   ids=[i for i,p in enumerate(P) if dot(v,p)==h];P0=P[ids[0]];B=bas(v);X0=X[ids[0]]
   CC=defaultdict(F)
   for e,a in C.items():CC[tuple(dot(e,k) for k in B)]+=a*tm(e,X0)
   CC={e:a for e,a in CC.items() if a};variable={tuple(dot(e,k) for k in B) for e in lin+[zero]}
   PT=[tmap(P[i],P0,B) for i in ids]
   for j,i in enumerate(ids):
    z=sum(a*pw(L,dot(e,PT[j])) for e,a in CC.items())
    assert z==vals[i];ups+=1
    if z>0:pos.add(i)
    elif z<0:neg.add(i)
   # Only potentially interior monomial on degree4 parabola plane.
   if max((e[0] for e in CC),default=0)==4 and (1,1) in CC:
    e=(1,1);assert e not in variable
    # coefficient of ts entirely from fixed original Q terms
    exact=sum(a*tm(f,X0) for f,a in fixed.items() if tuple(dot(f,k) for k in B)==e)
    assert exact==CC[e]
    AA=10
    constraints=[(sub(e,f),fl(L,AA*abs(CC[f]/CC[e]))+1,f) for f in CC if f!=e]
    dom={i for i,p in enumerate(PT) if all(dot(v,p)>=b for v,b,f in constraints)}
    pre={i for i,p in enumerate(PT) if all(dot(v,p)>=b for v,b,f in constraints if f not in variable)}
    horizontal=[];lower=[]
    for v,b,f in constraints:
     if f not in variable:continue
     assert v[1]>=0
     if v[1]==0:horizontal.append((v[0],b))
     else:lower.append((F(-v[0],v[1]),F(b,v[1])))
    pieces=[]
    for g in lower or [None]:
     interval={i for i,p in enumerate(PT) if all(a*p[0]>=b for a,b in horizontal) and(g is None or all(g[0]*p[0]+g[1]>=a*p[0]+b for a,b in lower))}
     if interval:
      lo=min(PT[i][0] for i in interval);hi=max(PT[i][0] for i in interval)
      assert interval=={i for i,p in enumerate(PT) if lo<=p[0]<=hi}
     got={i for i in interval&pre if g is None or PT[i][1]>=g[0]*PT[i][0]+g[1]}
     if got:pieces.append(got)
    assert (set().union(*pieces) if pieces else set())==dom
    ui+=1;uil+=len(dom);uip+=len(pieces)
   up+=1
  assert pos=={i for i,z in enumerate(vals) if z>0}
  assert neg=={i for i,z in enumerate(vals) if z<0}
  uq+=1;us+=len(X)
print("fixed-Q actual bounded radius query/score checks",uq,us,"dominant cells",uc,"rank-halfspace incidences",ur,"small merged",ume)
print("fixed-Q dominance case inventory",sorted(tc.items()))
print("actual fixed-Q projected near planes",up,"exact full projected scores",ups,"interior ts candidate plane cells",ui,"true interior dominant labels",uil,"exact masked 3-sided pieces",uip)
print("PASS fixed Q bounded-radius upper compression")
