#!/usr/bin/env python3
from fractions import Fraction as F
from math import comb,factorial
from itertools import permutations,product
from random import Random
rng=Random(20270101)
counts=dict(couplings=0,nontrivial=0,strict_swap_checks=0,convolution_values=0,diagonal_density_checks=0,second_derivative_checks=0)
def fun(x):
    # f_i>0 and mixed partial of f^2/2 >1/4 throughout [-1/4,1/4]^d for d<=6.
    return sum(x)+F(1,100)*sum(x[i]*x[j] for i in range(len(x)) for j in range(i+1,len(x)))+F(1,100)*sum(z*z for z in x)
def cost(x):return fun(x)**2/2
def check_coupling(vals,perms):
    d=len(perms); n=len(vals)
    diag=sum(cost((x,)*d) for x in vals)/n
    tuples=[tuple(vals[perms[j][i]] for j in range(d)) for i in range(n)]
    score=sum(cost(x) for x in tuples)/n
    dev=sum(sum((x[i]-x[j])**2 for i in range(d) for j in range(i+1,d)) for x in tuples)/n
    assert diag-score>=dev/8 # lambda=1/4
    if dev>0:
        assert diag>score
        counts["nontrivial"]+=1
    counts["couplings"]+=1
for d,n in ((2,6),(3,4),(4,3)):
    vals=[F(2*i-(n-1),4*(n-1)) for i in range(n)]
    pp=list(permutations(range(n)))
    for rest in product(pp,repeat=d-1):
        check_coupling(vals,[tuple(range(n))]+list(rest))
for d in range(2,7):
  for n in (7,11,17):
    vals=[F(2*i-(n-1),4*(n-1)) for i in range(n)]
    for _ in range(30):
        check_coupling(vals,[tuple(range(n))]+[rng.sample(range(n),n) for j in range(d-1)])
  for _ in range(300):
    x=[F(rng.randrange(-10,11),40) for j in range(d)]
    y=[F(rng.randrange(-10,11),40) for j in range(d)]
    a=[max(u,v) for u,v in zip(x,y)]; b=[min(u,v) for u,v in zip(x,y)]
    gap=cost(a)+cost(b)-cost(x)-cost(y)
    I=[i for i in range(d) if x[i]>y[i]]; J=[j for j in range(d) if x[j]<y[j]]
    bound=sum((x[i]-y[i])*(y[j]-x[j]) for i in I for j in J)/4
    assert gap>=bound
    if I and J: assert gap>0
    counts["strict_swap_checks"]+=1
    fx=fun(x)
    der=[1+F(1,100)*(sum(x)+x[i]) for i in range(d)]
    for i in range(d):
      for j in range(i+1,d):
        assert der[i]*der[j]+fx/100>F(1,4)
        counts["second_derivative_checks"]+=1
# Exact compact C^3 polynomial density on [-1,1], mean zero uniform noises.
base={2*j:F((-1)**j*comb(4,j)) for j in range(5)}
def integp(p,l,r):return sum(c*(r**(k+1)-l**(k+1))/F(k+1) for k,c in p.items())
norm=1/integp(base,F(-1),F(1)); rho={k:c*norm for k,c in base.items()}
assert integp(rho,F(-1),F(1))==1
def val(x):
    return sum(c*x**j for j,c in rho.items()) if -1<=x<=1 else F(0)
def intn(x,n):
    if x<=-1:return F(0)
    top=min(x,F(1))
    return sum(c*comb(n-1,k)*x**(n-1-k)*(-1)**k*(top**(j+k+1)-F(-1)**(j+k+1))/F(j+k+1)
             for j,c in rho.items() for k in range(n))/factorial(n-1)
def conv(x,h,n):
    return sum((-1)**j*comb(n,j)*intn(x+(n-2*j)*h,n) for j in range(n+1))/(2*h)**n
for e in (F(1,8),F(1,16),F(1,32),F(1,64)):
    for d in (2,3,4,5,6):
        for n,h in ((1,e),(d,e/d)):
            for j in range(-40,41):
                x=F(j,32)
                dens=conv(x,h,n)
                assert dens>=0
                assert abs(dens-val(x))<=28*norm*e*e
                counts["convolution_values"]+=1
        # Joint density at diagonal zero of U+epsilon times independent
        # continuous uniform Z_i has the exact expected scaling.
        f0=integp(rho,-e,e)/(2*e)**d
        assert norm/2**d <= f0*e**(d-1) <= norm/2**(d-1)
        counts["diagonal_density_checks"]+=1
print("overcomplete nonlinear interior singular transport MATCH")
for k,v in counts.items():print(k,v)
