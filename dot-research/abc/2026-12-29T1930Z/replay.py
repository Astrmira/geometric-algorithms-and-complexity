from fractions import Fraction as F
from math import factorial
def sinc_bounds(x):
 if not x:return F(1),F(1)
 # tail terms decrease past first; 8th partial upper,9th lower.
 hi=sum((-1)**k*x**(2*k)/factorial(2*k+1) for k in range(9))
 lo=hi-x**18/factorial(19)
 assert lo>0 and lo<=hi
 return lo,hi
def coeff(s,N=128):
 if s*s-4*s+1<=0:return F(1)
 hi=F(355,113)/(s+1);best=F(1)
 assert s*hi<F(314159,100000)
 for j in range(N):
  a=hi*j/N;b=hi*(j+1)/N
  l=sinc_bounds((s-1)*b)[0]
  u=sinc_bounds(s*a)[1]*sinc_bounds(a)[1]
  best=min(best,l*l/u)
 return best
for s in [F(15,4),F(4),F(9,2),F(5),F(11,2),F(6),F(13,2),F(7),F(8),F(10)]:
 c=coeff(s);print(s,float(c),float(c*(s-1)**2/s))
