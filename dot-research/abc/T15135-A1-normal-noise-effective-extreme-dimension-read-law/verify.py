import json,math
from fractions import Fraction as F
from math import comb,factorial
def beta_constants():
 n=0
 for q in range(1,13):
  for u in range(1,9):
   # Integral of (1-|y|^2)^u relative to unit-ball volume.
   a=sum((F(q*(-1)**j*comb(u,j),q+2*j) for j in range(u+1)),F(0))
   b=F(factorial(u),1)
   for j in range(1,u+1):b/=F(q,2)+j
   assert a==b;n+=1
   # The same check for a polytope face integrating linear-cone volume.
 return n
def ball_constants():
 n=0
 for k in range(0,10):
  b=2*k+1
  for sig in [F(1,5),F(1),F(7,3)]:
   for d in [F(1,7),F(2),F(9,4)]:
    delta=sig+d;t0=1/(2*delta)
    # independent slice integration of the limiting cap.
    x=(2*sig)**k*t0**(k+1)/(k+1)
    y=(1-2*d*t0)**(k+1)/(2*d*(k+1))
    expect=(sig/delta)**k/(d*(b+1))
    assert x+y==expect;n+=1
 return n
def scalar_bounds():
 n=0
 for sig in [F(1,100),F(1,7),F(1)]:
  for d in [sig,2*sig,5*sig]:
   for j in range(1,30):
    s=d*sig/F(j)
    lo=s/(2*d)/(1+s/(4*d*d))
    hi=s/(2*d)
    assert 0<=lo<=hi<=2*sig
    assert 2*d*lo+lo*lo<=s<=2*d*hi+hi*hi
    assert hi/(2*sig)==s/(4*d*sig)
    n+=1
 return n
def exp_neg_interval(x):
 # rational enclosure of exp(-x), sum positive exp(x) series, tail geometric.
 q=F(1);tot=q;j=0
 while True:
  j+=1;q*=x/j;tot+=q
  ratio=x/(j+2);nxt=q*x/(j+1)
  if ratio<1 and nxt/(1-ratio)<F(1,10**14):break
 return 1/(tot+nxt/(1-ratio)),1/tot
def riemann():
 rows=[];exact_cdf=0
 for nu,mlist in [(1,range(1,7)),(2,range(1,4)),(3,range(1,3))]:
  for m in mlist:
   D=2**(2*nu*m)
   for t in [1,4]:
    b=math.isqrt(t);J=b*D;den=D**(2*nu+1)
    vals=[(t*D*D-j*j)**nu for j in range(-J+1,J)] # endpoints zero
    mu=F(sum(vals),den)
    pmax=F(t**nu,D);assert pmax<=1
    p2=F(sum(x*x for x in vals),den*den)
    lam=2*sum((F((-1)**j*comb(nu,j)*t**(nu-j)*b**(2*j+1),2*j+1) for j in range(nu+1)),F(0))
    assert abs(mu-lam)<=F(t**nu,D)
    assert p2<=mu*pmax
    z={'nu':nu,'mesh_power':m,'t':t,'sites':len(vals),'mean':str(mu),'limit_mean':str(lam),'pmax':str(pmax)}
    if D<=128 and t==1:
     # exact Poisson-binomial cumulative probabilities for k=1,2,3.
     P=[F(1),F(0),F(0)]
     for v in vals:
      p=F(v,den);P=[P[i]*(1-p)+(P[i-1]*p if i else 0) for i in range(3)]
     elo,ehi=exp_neg_interval(mu)
     for k in range(1,4):
      poly=sum((mu**j/factorial(j) for j in range(k)),F(0))
      actual=sum(P[:k],F(0));lo=elo*poly;hi=ehi*poly
      # Product coupling of Bernoulli(p) with Pois(p) gives event error<=sum p^2.
      assert max(abs(actual-lo),abs(actual-hi))<=p2+F(1,10**12)
      exact_cdf+=1
     z['exact_cdf_checks']=3
    rows.append(z)
 return rows,exact_cdf
def scan_controls():
 import itertools,random
 rng=random.Random(294)
 B=0;outcomes=0;reads=0
 for q in [1,2,3]:
  P=list(itertools.product(range(-2,3),repeat=q));rad=[F(sum(z*z for z in x),64) for x in P]
  ids=list(range(len(P)));rng.shuffle(ids)
  for d,s in [(F(1),F(1,8)),(F(1,8),F(1,4)),(F(0),F(0)),(F(1,2),F(1,2))]:
   m=max(F(0),d-s)**2
   for _ in range(8):
    z=[-s+2*s*F(rng.randrange(9),8) for j in P]
    lower=[(r+m,i) for r,i in zip(rad,ids)]
    actual=[(r+(d-e)**2,i) for r,e,i in zip(rad,z,ids)]
    order=sorted(range(len(P)),key=lambda i:lower[i])
    full=sorted(actual);B+=1
    for k in [1,2,3,len(P)//2,len(P)]:
     seen=[]
     for j in order:
      if len(seen)>=k and lower[j]>sorted(seen)[k-1]:break
      seen.append(actual[j])
     assert sorted(seen)[:k]==full[:k]
     assert len(seen)==sum(x<=full[k-1] for x in lower)
     outcomes+=1;reads+=len(seen)
 return dict(banks=B,outcomes=outcomes,reads=reads)
R,C=riemann()
print(json.dumps({'beta_integrals':beta_constants(),'ball_constants':ball_constants(),'scalar_bounds':scalar_bounds(),'scan':scan_controls(),'riemann_banks':R,'exact_cdf_checks':C},sort_keys=True))
