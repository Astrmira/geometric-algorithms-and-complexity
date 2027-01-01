import json,random,itertools
from fractions import Fraction as F
def scan():
 rng=random.Random(41201);B=0;outcomes=0;reads=0;challenges=0;stable=0
 for q in [1,2,3]:
  P=list(itertools.product(range(-2,3),repeat=q));rad=[F(sum(x*x for x in p),64) for p in P]
  ids=list(range(len(P)));rng.shuffle(ids)
  for d,s in [(F(1),F(1,8)),(F(1,2),F(1,2)),(F(3),F(1,16))]:
   for bits in [1,2,4,8]:
    M=2**bits;w=2*s/M;f=lambda t:2*d*t+t*t
    for _ in range(4):
     ts=[2*s*F(rng.randrange(513),512) for p in P]
     J=[min(M-1,int(t//w)) for t in ts]
     lower=[(r+f(w*j),i) for r,i,j in zip(rad,ids,J)]
     upper=[(r+f(w*(j+1)),i) for r,i,j in zip(rad,ids,J)]
     actual=[(r+f(t),i) for r,i,t in zip(rad,ids,ts)]
     assert all(a<=z<=b for a,z,b in zip(lower,actual,upper))
     assert all(b[0]-a[0]<=6*d*w for a,b in zip(lower,upper))
     order=sorted(range(len(P)),key=lambda j:lower[j])
     full=sorted(actual);B+=1
     for k in [1,2,3,len(P)//2,len(P)]:
      seen=[]
      for j in order:
       if len(seen)>=k and lower[j]>sorted(seen)[k-1]:break
       seen.append(actual[j])
      assert sorted(seen)[:k]==full[:k]
      assert len(seen)==sum(a<=full[k-1] for a in lower)
      cand={i for z,i in lower if (z,i)<=sorted(upper)[k-1]}
      true={i for z,i in full[:k]}
      assert true<=cand
      if len(cand)==k:assert true==cand;stable+=1
      for j,(v,i) in enumerate(lower):
       if i not in true and (v,i)<full[k-1]:
        # A genuine changed residual remains in exactly the same interval code.
        t0=w*J[j];assert min(M-1,int(t0//w))==J[j]
        alt=actual[:];alt[j]=(rad[j]+f(t0),i)
        assert i in {jj for zz,jj in sorted(alt)[:k]}
        challenges+=1
      outcomes+=1;reads+=len(seen)
 return dict(banks=B,outcomes=outcomes,reads=reads,challengers=challenges,code_only=stable)
def J_formula():
 n=0
 for eta in [F(1,7),F(1,2),F(1),F(8,3)]:
  for s in [F(i,9) for i in range(0,70)]:
   # q=2, divided by pi. Integrate over a=s-r^2 in exact slices.
   nbin=int(s//eta);r=s-nbin*eta
   z=F(0)
   for j in range(nbin+1):
    a=j*eta;b=min(s,(j+1)*eta)
    if a<b:z+=eta*(j+1)*(b-a)-(b*b-a*a)/2
   v=nbin*eta*eta/2+eta*r-r*r/2
   assert z==v and 0<=z<=eta*s
   n+=1
 return n
def scales():
 n=0
 for q in range(1,9):
  for m in range(1,8):
   h=F(4,2**((q+2)*m));sigma=h;d=F(1);delta=d+sigma
   rho=F(4,2**((q+1)*m));B=rho*rho;D=(rho/h)**q
   assert B**(q+2)==(4*d*sigma*h**q)**2
   assert D*B/(4*d*sigma)==1 and D==2**(q*m)
   for b in [0,max(0,q*m-1),q*m,q*m+1,2*q*m]:
    M=2**b;w=2*sigma/M;eta=2*d*w/B
    assert eta==D/M and eta==F(2)**(q*m-b)
    n+=1
 return n
print(json.dumps({'scan':scan(),'q2_integrals':J_formula(),'scale_identities':scales()},sort_keys=True))
