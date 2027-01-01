from fractions import Fraction as F
from itertools import product
from math import exp,factorial
# 0=no raw-label overlap; v=3,4,5 distinct labels in merged triple.
patterns=single4=cross4=0
for pat in product([0,3,4,5],repeat=4):
    a=sum(v!=0 for v in pat)
    if not a:continue
    extra=sum(v-3 for v in pat if v)
    if a<=3:
        assert any(pat[i]==0 or pat[i+1]==0 for i in [0,2])
        for k in [2,3,5]:
            n=F(k**3);H=F(1,k**4);S=n**3*H**2;L=S**4*H
            count=F(1)
            for v in pat:count*=S**2 if not v else n**v*H**(v-1)
            assert count*H**2==L**2*S**(-a)*(n*H)**extra
        patterns+=1
    else:
        for k in [2,3,5]:
            n=F(k**3);H=F(1,k**4);S=n**3*H**2;L=S**4*H
            count=F(1)
            for v in pat:count*=n**v*H**(v-1)
            assert count*H==L*(n*H)**extra
            assert count*H**2==L*H*(n*H)**extra
        if extra:single4+=1
        else:assert pat==(3,3,3,3)
        cross4+=1
# Elementary Stein equation numerical sanity including near-zero lambda.
stein=0
for lam in [0.001,0.01,0.2,1.0,2.0,5.0]:
  for target in [0,1,2,4,8]:
    hbar=exp(-lam)*lam**target/factorial(target)
    def f(k):
      if k==0:return 0.0
      return -sum(lam**(j-k)*(factorial(k-1)/factorial(j))*((1.0 if j==target else 0)-hbar) for j in range(k,160))
    for k in range(30):
      assert abs(lam*f(k+1)-k*f(k)-((1.0 if k==target else 0)-hbar))<1e-10
      assert abs(f(k))<=exp(lam)/max(k,1)+1e-12
      assert abs(f(k+1)-f(k))<=2*exp(lam)
      stein+=1
# Exact thinning-PGF equality for finite deterministic indicator counts:
# P(no accepted | counts) = product(1-t)^count by summing independent Bernoulli products.
thin=0
for a,b in product(range(5),repeat=2):
  for t,u in [(F(1,7),F(2,5)),(F(0),F(3,4)),(F(1),F(1,2))]:
    P=[t]*a+[u]*b
    zero=F(1)
    for x in P:zero*=1-x
    assert zero==(1-t)**a*(1-u)**b
    thin+=1
print("MATCH",patterns,single4,cross4,stein,thin)
