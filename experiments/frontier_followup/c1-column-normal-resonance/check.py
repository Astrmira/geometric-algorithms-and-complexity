"""Integer/rational constant and angular-bin controls."""
from fractions import Fraction as F
from math import ceil
# D=1+|a|+||b||. At least three difficult cuts imply
# ||b||/D <= 128 eps/sigma^2. If delta<1 then D <= 2(1+|a|).
assert 128*F(1,4096)<F(1,2)
assert (16+128)*2*F(3,2)<4096
assert 18*F(1,2048)+6<16
assert 1-F(1,64)>F(2*8,64)
for n in range(6,1000):
    # pi normalized to 1; alpha<=1/(n-1), cell length 1/n
    assert 2*F(n,n-1)+2<=6
    assert F(1,n)<=F(1,n-1)
print('cone budgets, radial exclusion, 994 projective tilings OK')
# Exact rational unit direction pairs in the example. Arc distance >= chord,
# |det|>2*delta rules out a common bin of half-width arcsin(delta).
count=0
for m in [8,32,128]:
    v=[]
    for j in range(m):
        t=F(j,4*m)
        v.append((2*t/(1+t*t),(1-t*t)/(1+t*t)))
    sigma=F(1,3*m)
    delta=sigma/5
    for i,(a,b) in enumerate(v):
        assert a*a+b*b==1
        for c,d in v[:i]:
            assert (a-c)**2+(b-d)**2>=sigma*sigma
            assert abs(a*d-b*c)>2*delta
            count+=1
print('tangent separation pairs',count)
