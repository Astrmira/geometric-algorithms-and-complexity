from fractions import Fraction as F
from random import Random
from itertools import product
import json
rng=Random(2027010138);checks=0
def ck(v):
 global checks
 checks+=1
 assert v
stats=dict(measures=0,thresholds=0,all_subsets=0,layer_cake=0,reciprocal_Cauchy=0,exact_lower_coeff=0,rigidity_tests=0)
for n in range(2,80):
 for _ in range(70):
  r=rng.randint(1,12);w=[F(rng.randint(1,200),200) for _ in range(r)]
  b=[F(rng.randint(0,50),50) for _ in range(r)]
  if not sum(b):b[0]=F(1)
  scale=min(F(1),F(n-1)/sum(b),F(1)/sum(w[i]*b[i] for i in range(r)))
  t=[w[i]*b[i]*scale for i in range(r)];theta=sum(t);psi=sum(w[i]*t[i] for i in range(r))
  ck(sum(t[i]/(n*w[i]) for i in range(r))<=F(n-1,n))
  # Independent margin measures with a controlled signed-measure discrepancy.
  delta=psi/(4*(1+theta));m=[ti*(1-delta) for ti in t];extra=(1-sum(m))/2
  weights=[rng.randint(1,8) for i in range(r+1)];tot=sum(weights)
  m=[m[i]+extra*weights[i]/tot for i in range(r)]+[extra*weights[-1]/tot]
  t=t+[F(0)];w=w+[F(0)];r+=1
  mu=sum(w[i]*m[i] for i in range(r));err=sum(max(t[i]-m[i],0) for i in range(r))
  ck(sum(m)<=1);ck(err*err<=psi)
  for a in set(w):
   tb=sum(t[i] for i in range(r) if w[i]>=a);mb=sum(m[i] for i in range(r) if w[i]>=a)
   ck(tb-mb<=err);stats['thresholds']+=1
  if r<=6:
   for mask in range(1<<r):
    tb=sum(t[i] for i in range(r) if mask>>i&1);mb=sum(m[i] for i in range(r) if mask>>i&1)
    ck(tb-mb<=err);stats['all_subsets']+=1
  for R in (F(1,4),F(1),F(3),F(9),F(40)):
   f=[min(n*a,R) for a in w];Tf=sum(t[i]*f[i] for i in range(r));Mf=sum(m[i]*f[i] for i in range(r))
   # Lebesgue layer cake exact integration over all distinct rational heights.
   levels=sorted(set([F(0),R]+f));tl=ml=F(0)
   for a,b0 in zip(levels,levels[1:]):
    tB=sum(t[i] for i in range(r) if f[i]>=b0);mB=sum(m[i] for i in range(r) if f[i]>=b0)
    tl+=(b0-a)*tB;ml+=(b0-a)*mB
   ck(tl==Tf and ml==Mf);ck(Mf>=Tf-R*err)
   rec=sum(t[i]/f[i] for i in range(r) if t[i]);ck(rec<=F(n-1,n)+theta/R)
   ck(Tf*rec>=theta*theta)
   lower=theta*theta/(F(n-1,n)+theta/R)
   ck(n*mu+R*err>=lower)
   # exact inequality with irrational sqrt(psi) by checking only squared
   # nonnegative deficit where needed.
   ck(n*mu>=lower or (lower-n*mu)**2<=R*R*psi)
   stats['layer_cake']+=1;stats['reciprocal_Cauchy']+=1
  # Total variation of full signed difference.
  ck(sum(abs(t[i]-m[i]) for i in range(r))==2*err+sum(m)-sum(t))
  stats['measures']+=1

for n in range(2,300):
 j=n-1;D=F(1,n+1);B=F(n,n+1);S2=F(n-1,n)
 A=B*(B+2*j);G=A+j*(j-1);t=1-2*D*G/A
 P=A/(2*S2*(1+t)*D)
 w2=B*B/(P*S2)
 coeff2=w2*(B+2*j)**2
 expected=F(4*(n**4+2*n**3+n*n-n-2),(n+1)**4)
 ck(coeff2==expected)
 tau=F(n+2,n*n*(n+1)**2);up=F(2*n,n+1);lo=up*(1-tau)
 ck(lo*lo<=coeff2<=up*up)
 ck(n*(2-lo)-F(2*n,n+1)==n*up*tau)
 # exact scaled weight n^2 w^2 on actual optimized lower tends to 1.
 ck(n*n*w2>0);ck(abs(n*n*w2-1)<=F(5,n))
 stats['exact_lower_coeff']+=1
# Exact reciprocal Markov control for utilization/stored-margin concentration.
for n in range(4,120):
 w=[F(1,n),F(1,n*n),F(1,2)]
 theta=1-F(2,n);t=[theta-F(1,n*n),F(1,2*n*n),F(1,2*n*n)]
 y=[n*a for a in w]
 cost=sum(t[i]*(y[i]+1/y[i]-2) for i in range(3));ck(cost>=0)
 for eta in (F(1,5),F(1,2),F(3,4)):
  # (y-1)^2/y >= eta^2/(1+eta) outside |y-1|<eta.
  mass=sum(t[i] for i in range(3) if abs(y[i]-1)>=eta)
  ck(cost>=mass*eta*eta/(1+eta))
  stats['rigidity_tests']+=1
print(json.dumps(dict(stats=stats,checks=checks),sort_keys=True))
