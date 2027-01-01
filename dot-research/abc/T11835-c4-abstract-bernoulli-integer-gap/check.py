from fractions import Fraction as F
from math import comb,exp,log
# Exact finite overlap second moment and factorial-majorant controls.
checks=0
for R in range(3,31):
  K=R*R; N=int(R*log(R)); p=F(1,R)
  for k in range(1,min(R+3,K)):
    q=(1-p)**k;b=(q/(1-q))**2
    pr=[F(comb(k,j)*comb(K-k,k-j),comb(K,k)) if 0<=k-j<=K-k else F(0) for j in range(k+1)]
    assert sum(pr)==1
    for j in range(k+1):
      fact=sum(pr[i]*comb(i,j) for i in range(j,k+1))
      target=F(comb(k,j)*comb(k,j),comb(K,j))
      assert fact==target<=comb(k,j)*F(k,K)**j
      checks+=2
      simultaneous=1-2*q+(1-p)**(2*k-j)
      assert simultaneous/(1-q)**2==1+b*((1-p)**(-j)-1)
      checks+=1
    for a in [F(1),F(2),F(3,2)]:
      lhs=sum(pr[j]*a**j for j in range(k+1))
      rhs=(1+(a-1)*F(k,K))**k
      assert lhs<=rhs
      checks+=1
    if b<1:
      # strict slope<1 of log bracket in x throughout every finite overlap
      for j in range(k+1):
        ex=(1-p)**(-j)
        assert 0<b*ex/(1-b+b*ex)<1
        checks+=1
assert .69<log(2)<.70 and 1.88<exp(1)*log(2)<1.89
print("MATCH",checks)
