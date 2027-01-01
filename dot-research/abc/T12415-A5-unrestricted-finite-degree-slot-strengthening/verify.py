from fractions import Fraction as F
from random import Random
from itertools import product
import json
rng=Random(12360);checks=0
def ck(v):
 global checks
 checks+=1
 assert v
stats=dict(slots=0,probability_measures=0,factorizations=0,upper_lower_formulas=0)
for n in range(2,65):
 for _ in range(80):
  N=rng.randrange(1,20);ps=[rng.randint(1,16) for _ in range(N)];ps=[F(p,sum(ps)) for p in ps]
  # Correct normalization denominator from original vector (Python comprehension
  # RHS evaluated before assigning ps).
  hs=[];ks=[]
  for t in range(N):
   m=rng.randrange(n);w=[F(rng.randrange(33),32) for _ in range(m)];b=[F(rng.randrange(33),32) for _ in range(m)]
   h=sum(a*c for a,c in zip(w,b));k=sum(a*a*c for a,c in zip(w,b))
   ck(h*h<=sum(b)*k<=(n-1)*k)
   hs.append(h);ks.append(k);stats['slots']+=1
  theta=sum(p*h for p,h in zip(ps,hs));psi=sum(p*k for p,k in zip(ps,ks))
  ck(theta*theta<=sum(p*h*h for p,h in zip(ps,hs))<=(n-1)*psi)
  # arbitrary scaled total slot mass M>=n models cutoffs before limit.
  M=F(n)*F(rng.randint(12,36),12)
  theta0=M*theta/n;psi0=M*psi/n
  ck(psi0>=F(n,M)*theta0*theta0/(n-1))
  stats['probability_measures']+=1
 for a,b in product(range(24),repeat=2):
  t=F(a,24);z=t+F(b,24)
  lhs=4*(n-1)*(z*z+t*t/(n-1))-n*(z+t)**2
  rhs=(z-t)*((3*n-4)*z+(n-4)*t)
  ck(lhs==rhs>=0);stats['factorizations']+=1
 S2=F(n-1,n);U2=4*S2*S2
 L2=F(4*(n-1)*(n**4+2*n**3+n*n-n-2),n*(n+1)**4)
 ck(U2>L2);ck(4-U2==F(8*n-4,n*n))
 stats['upper_lower_formulas']+=1
print(json.dumps(dict(stats=stats,checks=checks),sort_keys=True))
