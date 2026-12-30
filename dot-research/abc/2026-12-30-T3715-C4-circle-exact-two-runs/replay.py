from fractions import Fraction as Q
from itertools import product,combinations
import random
def unit(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def dot(p,q):return sum(x*y for x,y in zip(p,q))
def cross(p,q):return p[0]*q[1]-p[1]*q[0]
def neg(p):return [-x for x in p]
def poly_at(P,t):return sum(a*t**i for i,a in enumerate(P))
def poly_mul(P,Q0):
 R=[Q(0)]*(len(P)+len(Q0)-1)
 for i,a in enumerate(P):
  for j,b in enumerate(Q0):R[i+j]+=a*b
 return R
def liftcoef(P):
 p0,p1,p2,p3,p4=(P+[Q(0)]*5)[:5]
 u=(p0+p4-p2)/8;c=(p0+p4)/2-u;lx=(p0-p4)/2;ly=(p1+p3)/4;v=(p1-p3)/4
 return c,lx,ly,u,v
def G(C,p):
 c,lx,ly,u,v=C;x,y=p
 return c+lx*x+ly*y+u*(x*x-y*y)+v*x*y
def sign(x):return (x>0)-(x<0)
def cyclic_changes(mask,n):
 return sum(((mask>>i)&1)!=((mask>>((i+1)%n))&1) for i in range(n))
cnt=0;maskcnt=0
for n in (5,9,12):
 tt=[Q(i-2,17) for i in range(n)]; pts=list(map(unit,tt));okm=0;anisocorr=0
 for mask in range(1<<n):
  ch=cyclic_changes(mask,n)
  if ch>4:continue
  okm+=1;maskcnt+=1
  if mask==0:continue  # remote nonempty ellipse gives the empty trace
  # We use negative F signs for selected sites.
  P=[Q(1)];sg=[-1 if mask>>i&1 else 1 for i in range(n)]
  for i in range(n-1):
   if sg[i]!=sg[i+1]:P=poly_mul(P,[-(tt[i]+tt[i+1])/2,Q(1)])
  if (len(P)-1)%2:P=poly_mul(P,[-tt[-1]-1,Q(1)])
  assert len(P)<=5
  P=[c*sg[0]*sign(poly_at(P,tt[0])) for c in P]
  C=liftcoef(P);u=C[3];v=C[4];s2=u*u+v*v/4
  vals=[G(C,p) for p in pts]
  for t,f,z in zip(tt,vals,sg):
   assert f*(1+t*t)**2==poly_at(P,t) and sign(f)==z
  if s2==0:
   # tiny second harmonic preserving all finite signs
   eta=min(abs(z) for z in vals)/4
   C=C[:3]+(C[3]+eta,C[4]);u=C[3];v=C[4];s2=u*u+v*v/4
   anisocorr+=1
  assert s2>0
  for kap in (1+Q(1,10**20),Q(3,2),Q(2),Q(100)):
   # actual epsilon = nu/sqrt(s2)>0; Qmat = I+epsilon [[u,v/2],[v/2,-u]].
   # Its two eigenvalues exactly 1+nu,1-nu, checked using only rationals.
   nu=(kap*kap-1)/(kap*kap+1);a2=nu*nu/s2
   assert 0<nu<1 and a2*s2==nu*nu and (1+nu)/(1-nu)==kap*kap
   assert 1-a2*s2>0
   for p,z in zip(pts,sg):
    assert dot(p,p)==1
    # F=|p|²-1+epsilon G(C,p) has this strict sign on circle exactly.
    assert sign(G(C,p))==z
    cnt+=1
   assert any(G(C,p)<0 for p in pts)  # true nonempty SPD ellipse
 print("circle n",n,"admissible cyclic masks",okm,"nonzero anisotropy corrections",anisocorr)
assert maskcnt==sum(2*(1+n*(n-1)//2+n*(n-1)*(n-2)*(n-3)//24) for n in (5,9,12))
print("exact fixed-aspect strict incidence signs",cnt,"masks",maskcnt)
# Exhaustively independent finite hitting-number checks, using actual admissible masks.
hit_tests=0
for n in range(1,11):
 ranges=[s for s in range(1<<n) if cyclic_changes(s,n)<=4]
 best=[n+1]*(n+1)
 for S in range(1<<n):
  maxmiss=max(s.bit_count() for s in ranges if not (s&S))
  h=S.bit_count()
  for k in range(maxmiss+1,n+1):best[k]=min(best[k],h)
 for k in range(1,n+1):
  q=(k-1)//2;e=(k-1)%2
  theory=1 if k==n else (n-e+q)//(q+1)
  assert best[k]==theory,(n,k,best[k],theory)
  hit_tests+=1
 print("n",n,"exact circular two-run threshold",best[1:])
# Independent real quartic sign-table embedding via radial perturbation
rng=random.Random(271828)
strict=0;exp=0
banks=[]
for z in range(18):
 ts=[Q(i,31)+Q(1,5) for i in range(9)]
 ys=[Q(rng.randint(-8,8),7) for i in ts]
 PS=[]
 while len(PS)<7:
  P=[Q(rng.randint(-5,5),6) for _ in range(5)]
  if all(y!=poly_at(P,t) for t,y in zip(ts,ys)):PS.append(P)
 banks.append((ts,ys,PS))
roots=[Q(25+j*2,100) for j in range(1,5)]
P=[Q(1)]
for x in roots:P=poly_mul(P,[-x,Q(1)])
banks.append(([roots[0]-Q(1,100)]+[(roots[i]+roots[i+1])/2 for i in range(3)]+[roots[-1]+Q(1,100)],[Q(0)]*5,[P,neg(P)]))
for j,(tt,yy,PP) in enumerate(banks):
 U=list(map(unit,tt));C=[liftcoef(neg(P)) for P in PP]
 ep=Q(1,2)
 while True:
  pts=[tuple((1+ep*y/(2*(1+t*t)**2))*z for z in u) for t,y,u in zip(tt,yy,U)]
  ok=True
  for c,lx,ly,u,v in C:
   q11=1+ep*u;q22=1-ep*u;q12=ep*v/2
   if not(q11>0 and q11*q22-q12*q12>0 and -1+ep*c<0):ok=False;break
  if ok:
   for i,(p,t,y) in enumerate(zip(pts,tt,yy)):
    if any(dot(U[i],p)<=dot(U[i],w) for l,w in enumerate(pts) if l!=i):ok=False;break
    if any(sign(dot(p,p)-1+ep*G(c,p))!=sign(y-poly_at(P,t)) for c,P in zip(C,PP)):ok=False;break
  if ok:break
  ep/=2
  assert ep>Q(1,2**100)
 for t,y,p in zip(tt,yy,pts):
  for c,P in zip(C,PP):
   F=dot(p,p)-1+ep*G(c,p);assert F!=0 and sign(F)==sign(y-poly_at(P,t));strict+=1
 for i,p in enumerate(pts):
  for l,w in enumerate(pts):
   if i!=l:assert dot(U[i],p)>dot(U[i],w);exp+=1
 if j==len(banks)-1:
  word=['A' if dot(p,p)-1+ep*G(C[0],p)<0 else 'B' for p in pts]
  assert word==list("ABABA")
  print("actual short monotone circular arc exclusive word",''.join(word),"epsilon",ep)
print("quartic real sign-table banks",len(banks),"strict incidence comparisons",strict,"strict exposed point tests",exp,"exhaustive threshold checks",hit_tests)
print("PASS algebraic aspect control, circular trace classification, exact tau, and true near-circle quartic table embedding")
