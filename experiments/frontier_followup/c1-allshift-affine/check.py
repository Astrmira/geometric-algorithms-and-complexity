from random import Random
from collections import defaultdict
from math import ceil, log
rng=Random(55)
cases=projections=products=0
for d in range(1,9):
 D=d+1
 for _ in range(20):
  basis=[rng.randrange(1<<(2*d)) for _ in range(rng.randrange(1,d+2))]
  V={0}
  for v in basis:V.update({x^v for x in V})
  T=[(x>>d,x%2**d) for x in V]
  r={(i,j):len({(s>>(d-i),t>>(d-j)) for s,t in T}).bit_length()-1 for i in range(D) for j in range(D)}
  c={(i,j):r[i,j-1]+r[i-1,j]-r[i-1,j-1]-r[i,j] for i in range(1,D) for j in range(1,D)}
  assert min(c.values())>=0 and sum(c.values())<=d
  for L in range(1,D+1):
   U=0
   for f in range(0,D,L):
    e=min(d,f+L-1)
    for a in range(D):
     h=max(0,d-f-a);l=max(0,d-e-a)
     charge=sum(x for (i,j),x in c.items() if l<i<=h and f<j<=e)
     if charge: U+=e-f+1
     u,v=rng.randrange(2**d),rng.randrange(2**d)
     cells=defaultdict(set)
     for s,t in T:
      x=s^u;y=t^v
      cells[x>>(d-l),y>>(d-f)].add((x>>(d-h),y>>(d-e)))
     for P in cells.values():
      assert len(P)*(1<<charge)==len({x for x,y in P})*len({y for x,y in P})
      products+=not charge
      projections+=1
   assert U<=d*L**2
   cases+=1
for i in range(20,200):
 D=1<<i;H=log(2*D)
 delta=(H**4/D)**(1/11);L=ceil((D**5*H**2)**(1/11))
 g=ceil(H/delta);B=ceil(g/delta)
 assert 1<=g<=B<=L<=D and L**2/D+g/B+B**2/L+H/g<10*delta
print('PASS schedules, projected exterior fibers, Cartesian fibers:',cases,projections,products)
