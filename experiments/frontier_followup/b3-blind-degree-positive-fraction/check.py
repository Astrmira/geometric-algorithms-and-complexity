from itertools import combinations,product
from fractions import Fraction as F
import json
cnt=0
for M in range(1,5):
 for i,j in combinations(range(3*M),2):
  K={i//3,j//3}
  slot=[k for k in range(3*M) if k//3 in K]
  rid={k:(i if k==j else k) for k in slot}
  J=sorted(set(rid.values()))
  for p in (F(13,25),F(55,100)):
   mass=F(0)
   for z in product((0,1),repeat=len(J)):
     a=dict(zip(J,z));w=p**sum(z)*(1-p)**(len(z)-sum(z))
     for e in K:
       f= F(1);q=F(1)
       for k in range(3*e,3*e+3):q*=(a[rid[k]]-p)/p
       w*=f+q
     mass+=w
   assert mass==1
   cnt+=1
print(json.dumps(dict(exact_single_repeat_positions_with_two_calibrations=cnt)))
