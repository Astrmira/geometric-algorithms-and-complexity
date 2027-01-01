from fractions import Fraction as F
from random import Random
import json
rng=Random(2027010109);checks=0
def ck(v):
 global checks
 checks+=1
 assert v
def qf(M,w):return sum(M[i][j]*w[i]*w[j] for i in range(len(w)) for j in range(len(w)))
stats=dict(perspectives=0,zero_shapes=0,block_PSD_scores=0,Q_equivalences=0)
for n in range(2,21):
 for r in range(1,9):
  for _ in range(35):
   ell=rng.randint(1,n);j=[0]*r
   for k in range(rng.randrange(n-ell+1)):j[rng.randrange(r)]+=1
   s=F(rng.randrange(17),8)
   y=[F(0)]*r
   for k in range(rng.randrange(10*ell+1)):y[rng.randrange(r)]+=F(1,10*n)
   t=[s*a for a in y];ck(sum(t)<=s*F(ell,n))
   v=[s*F(j[i],n)+t[i] for i in range(r)]
   exact=[[v[i]*v[k]/s if s else F(0) for k in range(r)]for i in range(r)]
   if not s:ck(not any(v));stats['zero_shapes']+=1
   else:
    for i in range(r):
     for k in range(r):ck(exact[i][k]==s*(F(j[i],n)+y[i])*(F(j[k],n)+y[k]))
   # add an arbitrary PSD perturbation to the lifted perspective.
   z=[F(rng.randrange(-20,21),16) for i in range(r)]
   Z=[[exact[i][k]+z[i]*z[k] for k in range(r)]for i in range(r)]
   block=[[s]+v]+[[v[i]]+Z[i] for i in range(r)]
   for _ in range(5):
    u=[F(rng.randrange(-20,21),8) for i in range(r)];h=F(rng.randrange(-20,21),8)
    val=qf(block,[h]+u)
    if s:ck(val==s*(h+sum(v[i]*u[i] for i in range(r))/s)**2+sum(z[i]*u[i] for i in range(r))**2)
    else:ck(val==sum(z[i]*u[i] for i in range(r))**2)
    ck(val>=0);stats['block_PSD_scores']+=1
    # Lifted Q is smaller by exactly Z-perspective, preserving PS domination.
    ck(qf([[Z[i][j0]-exact[i][j0] for j0 in range(r)]for i in range(r)],u)==sum(z[i]*u[i] for i in range(r))**2)
    stats['Q_equivalences']+=1
   stats['perspectives']+=1
print(json.dumps(dict(stats=stats,checks=checks),sort_keys=True))
