from math import factorial
from fractions import Fraction as F
from itertools import product

def direction(js,K):
    x,y,h=1,0,1
    for j in js:
        u=K*8**j
        x,y,h=x*(u*u-1)-2*y*u,y*(u*u-1)+2*x*u,h*(u*u+1)
    assert x*x+y*y==h*h
    return F(x,h),F(y,h)

total=0
for d in [4,8,13,32,64,128,256]:
    for K in [1,41]:
        for m in range(1,d//4+1):
            bits=[]
            j=4*m
            while j<=d:
                bits.append(j)
                j*=2
            assert 2*d <= m*2**(4*len(bits))
            x,y=direction(bits,K)
            used=set()
            for k in range(1,m+1):
                e=F(1,K*8**(2*k))
                dx,dy=x-e*y,y+e*x
                assert dx*dx+dy*dy==1+e*e
                for j in bits:
                    i=j//2+k
                    assert i not in bits and min(z for z in bits if z>i)==j
                    assert i not in used
                    used.add(i)
                    h=F(1,K*8**i)
                    a,b=direction([v for v in bits if v<=i],K)
                    for loss in (F(0),h*h/1024):
                        gain=x*a+y*b-(1-h*h/4)**2-loss
                        price=(1-h*h/4)**2+loss-dx*a-dy*b
                        assert 0<=price<32*gain
                        total+=1
print('tilted endpoint checks:',total)
words=0
for d in range(1,11):
    for bits in product((0,1),repeat=d):
        words+=1
        f={}
        a=0
        for j,v in enumerate(bits,1):
            if not v:continue
            lo=a-4*(j-a)
            hi=j+2*(j-a)
            for u in range(lo,hi):
                f[u]=f.get(u,0)+1
            for u in range(-d-4,d+5):
                n=sum(abs(2*i-j-u)<=3 for i in range(a,j))
                assert n<=4 and (n==0 or lo<=u<hi)
            a=j
        for r in range(1,8):
            assert sum(z**r for z in f.values())<=factorial(r)*7*d*21**(r-1)
print('digit profiles:',words,'exact moment tests:',7*words)
