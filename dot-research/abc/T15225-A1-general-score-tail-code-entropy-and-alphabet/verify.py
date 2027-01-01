import json,math,itertools,random
from fractions import Fraction as F
def cutoff_controls():
 rows=[]
 for q in [1,2,3,5]:
  for nu in [1,2,3,4]:
   for m in [1,2,3,5,8]:
    h=F(1,2**((q+2*nu)*m));rho=F(1,2**(q*m));B=rho*rho;D=(rho/h)**q
    assert D*B**nu==1
    logD=int(D).bit_length()-1
    # exact integer proxy for (K log2 D)^(1/p), p=q/2+nu.
    lo=0;hi=1
    while hi**(q+2*nu)<(16*logD)**2:hi*=2
    while hi-lo>1:
     z=(lo+hi)//2
     if z**(q+2*nu)>=(16*logD)**2:hi=z
     else:lo=z
    t=hi
    if B*t>=1:continue
    prob=(B*t)**nu
    assert prob==F(t**nu,D)
    rows.append({'q':q,'nu':nu,'m':m,'T':t,'D_log2':logD,'exception_probability':str(prob)})
 return rows
def witness_controls():
 banks=0;sites=0;terms=0
 for nu in [1,2,3]:
  for m in [1,2]:
   mesh=2**(2*nu*m)
   if mesh>256:continue
   # q=1 regular projected grid, B=2^-2m, D=mesh.
   D=F(mesh);B=F(1,2**(2*m));assert D*B**nu==1
   r=[F(j*j,mesh*mesh) for j in range(-2*mesh,2*mesh+1)];near=[i for i,v in enumerate(r) if v<=1]
   A=lambda w:min(F(1),(max(F(0),B*w))**nu)
   for a in [F(0),F(1,4),F(1)]:
    T=2*a+1
    if A(T)>F(1,2):continue
    # Actual normalized score mark xi/B with CDF A; no quadratic residual approximation.
    p=[A(T-v) for v in r];prod=F(1)
    for z in p:prod*=1-z
    for b in [2*a+3,1/B]:
     if b<=2*a+2:continue
     prob=max(F(0),A(b)-A(2*a+2))
     assert prob==max(F(0),(D*A(b)-D*A(2*a+2))/D)
     W=sum((prob*prod/(1-p[i]) for i in near),F(0))
     assert W>=len(near)*prob*prod
     assert all(r[i]+a<=T for i in near)
     banks+=1;sites+=len(r);terms+=len(near)
 return dict(banks=banks,site_instances=sites,near_terms=terms)
def dominant_fibers():
 rng=random.Random(81731);checks=0
 # rational score intervals on [0,1]; F(s)=s^nu.
 for nu in [1,2,3]:
  N=256
  intervals=[(F(j,N),F(j+1,N)) for j in range(N)]
  for _ in range(100):
   skip=set(rng.sample(range(N),rng.randrange(1,8)))
   FIB=[(a,b) for j,(a,b) in enumerate(intervals) if j not in skip]
   mass=sum(b**nu-a**nu for a,b in FIB);eps=1-mass;a=min(x for x,y in FIB)
   assert a**nu<=eps
   for T in [2*a,F(1,4),F(1,2)]:
    high=sum(max(F(0),b**nu-max(T,x)**nu) for x,b in FIB)
    assert high>=mass-T**nu
    checks+=1
 return checks
R=cutoff_controls()
print(json.dumps({'cutoff_banks':R,'witness':witness_controls(),'dominant_fiber_checks':dominant_fibers()},sort_keys=True))
