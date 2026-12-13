from fractions import Fraction as F
from math import comb

def force(n,s,j):
    num=comb(s,2)*comb(n-j,s-2)
    den=comb(n-2,s-2)
    return num>den*(3*s-6)

assert force(9,9,2)
assert F(3,9)==F(1,3)
assert F(3)*(1-F(3,9))==2
beta_lower=F(7601,100000)
beta_upper=F(7602,100000)
assert (1-beta_upper)**9<F(27,55)<(1-beta_lower)**9
assert 3*(1-beta_lower)==F(277197,100000)
data=[]
for n in (20,40,80,160,500,1000):
 s=min(n,11)
 j=max(j for j in range(2,n) if force(n,s,j))
 data.append([n,s,j])
print('nine-point upper gap 2; asymptotic omitted-mass bound in (0.07601,0.07602); exact finite tests',data)
