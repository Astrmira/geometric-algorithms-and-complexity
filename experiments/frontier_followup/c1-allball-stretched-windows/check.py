from fractions import Fraction as F
from itertools import combinations,product
import random
rng=random.Random(706)
c=0
for B in range(1,9):
  C=1024*(B+1)
  for ee in range(C,3*C,13):
    # normalize one typical child to unit mass, e/u=ee
    u=F(1); e=ee*u
    assert e/4-4*B*u > e/8
    assert (e/4-4*B*u)/(2*u) > e/(16*u)
    c+=1

z=0
for H in (8,16,64,128):
  for q in range(1,30):
    maxrad=H**3
    for rho in (16*q*maxrad,17*q*maxrad,31*q*maxrad):
      C0=F(1,8)  # scaling of the line cutoff in this reduced control
      C1=8
      assert F(rho,16)/4/q/C0 > maxrad
      assert rho>C1*q*maxrad
      z+=1
t=0
for S in range(2,10):
  u=F(1,2**S)
  for _ in range(300):
    N=rng.randrange(2**S,4**S)
    start=rng.randrange(2**22)
    stride=2*rng.randrange(1,2**S)+1
    child=rng.randrange(2**S)
    inv=pow(stride,-1,2**S)
    first=(child-start)*inv%2**S
    count=max(0,(N-1-first)//2**S+1)
    assert u/2<=F(count,N)<=2*u
    t+=1
print(c,'residual-mass exception controls;',z,'high-digit coarsening controls;',t,'odd-stride occupancies')
