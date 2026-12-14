from fractions import Fraction as F
from math import log,ceil
for q in range(8,4097,8):
    for Q in range(q,2*q+1,8):
        left=F(9*q+Q,16)
        right=F(15*q+7*Q,16)
        assert left<=F(7*q,8) and right>=q+F(Q,8)
print('131840 adjacent schedule pairs verified')
for z in range(8,10001):
    for q in [4,16,256,65536]:
        if q>z:continue
        p=((8*z-q)//(4*q))*(q//2)
        assert q<=8*(z-p)<=7*q and p>=0
print('dyadic fixed-step band coverage through 10000')
for P in range(1,1001):
    l=(P+1)//2
    q=1;r=128*q
    assert P*log(2)+6*q*l*log(2)-9*l*r/8<=-r*P/4
print('joint binomial cost and padding checked')
