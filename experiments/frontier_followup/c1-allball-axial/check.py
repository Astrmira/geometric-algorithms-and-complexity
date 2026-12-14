from fractions import Fraction as F
from itertools import combinations
from math import prod
def det(M):
 if not M:return 1
 return sum((-1)**i*x*det([row[:i]+row[i+1:] for row in M[1:]]) for i,x in enumerate(M[0]))
def lift(p):return (1,*p,sum(x*x for x in p))
P=[]
for i in range(7):
 y=F(1,2**(i+1))
 P.append((F(i+8,8*2**(8*i+2)),(1-y*y)/(1+y*y),2*y/(1+y*y)))
A=[lift(p) for p in P]
def minor(I,m):return abs(det([A[i][:m] for i in I]))
m4=min(minor(I,4) for I in combinations(range(7),4))
m5=min(minor(I,5) for I in combinations(range(7),5))
assert min(m4,m5)>0
# If four sites (all in radius 2) lie on a sphere of radius R>2,
# the center has norm >= R-2. Cramer's rule gives each component <=
# 4!*4/(2*m4), since entries in spatial columns are bounded by 1.
R=3+144/m4
assert R-2>3*48/m4
# Any boundary through five perturbed sites within eps of P impossible.
# Each lifted entry <=4 and changes by <=10 eps; telescope products.
eps=m5/(120*5*10*4**4*2)
assert 0<eps<F(1,10) and 120*5*10*4**4*eps<m5
for L in range(1,1025):
 bs=[2**i for i in range(L.bit_length())]
 J=L.bit_length()+1
 assert sum(F(J+b,b) for b in bs)<=3*J
print('7 centers; 35 affine, 21 sphere minors; strict perturbation and large-radius bounds; 1024 dyadic budget checks')
