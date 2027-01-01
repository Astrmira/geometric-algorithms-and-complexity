from fractions import Fraction as F
from itertools import product
from math import factorial,comb,exp
factor=mass=ineq=0
for r in range(3,40):
  assert F(r-1,factorial(r-1))==F(1,factorial(r-2))
  assert F(comb(r-1,2),factorial(r-1))==F(1,2*factorial(r-3))
  factor+=2
  for d in [F(1,3),F(2,5),F(7,11)]:
    J=d*d*F(3,7);R=F(2,13)
    C=J*R**(r-2)/(2*factorial(r-2))
    rooted=J*R**(r-2)/factorial(r-2)+(J*R)*R**(r-3)/(2*factorial(r-3))
    assert rooted==r*C
    mass+=1
for K in product([0,.25,1.,3.],repeat=4):
  w=[.1,.2,.3,.4];d=sum(w);C=sum(a*b for a,b in zip(w,K))/3
  for lam in [.001,.01,.1,1.,10.]:
    integral=sum(a*exp(-lam*b) for a,b in zip(w,K))
    assert integral+1e-14>=d*exp(-3*lam*C/d)
    val=d/3+integral/6
    assert d/3<=val<=d/2+1e-14
    assert val+1e-14>=d/2-lam*C/2
    ineq+=1
print("MATCH",factor,mass,ineq)
