from fractions import Fraction as F
from itertools import product
from random import Random
R=Random(20261231)
bank=0;slots=0;hits=0;deficits=0
for k in (2,3,4):
    for _ in range(150):
        bins=range(12)
        good=[t for t in product(bins,repeat=k) if sum(i+1 for i in t)<=12]
        N=R.randrange(10,50);boxes=[R.choice(good) for _ in range(N)]
        cap=[[sum(t[j]==b for t in boxes) for b in bins] for j in range(k)]
        L=[[[(F(b)+F(R.randrange(1,100),100))/12 for _ in range(max(0,cap[j][b]+R.randrange(-2,3)))] for b in bins] for j in range(k)]
        used=[[0 for b in bins] for j in range(k)]
        for t in boxes:
            p=[]
            for j,b in enumerate(t):
                d=used[j][b]
                if d<len(L[j][b]):p.append(L[j][b][d]);used[j][b]+=1;hits+=1
                else:p.append((F(b)+F(1,2))/12)
            assert all(F(b,12)<=x<=F(b+1,12) for x,b in zip(p,t)) and sum(p)<=1
            slots+=1
        missing=sum(len(L[j][b])-used[j][b] for j in range(k) for b in bins)
        assert missing==sum(max(0,len(L[j][b])-cap[j][b]) for j in range(k) for b in bins)
        deficits+=missing;bank+=1
def cdf(s):
    if s<=0:return F(0)
    if s<=1:return s*s/2
    if s<=2:return 1-(2-s)**2/2
    return F(1)
phase=0;pairs=0;zslots=0
for n in (5,8,20,40,100):
    h=F(1,n);e=F(1,20)
    base=cdf(h/2)
    Z=[]
    for k in range(1,2*n):
        a=n*(cdf((F(k)+F(1,2))*h)-base)
        b=n*(cdf((F(k)-F(1,2))*h)-base)
        diff=a//1-b//1;assert diff in (0,1)
        if diff:Z.append(k*h)
    assert len(Z)==n-1
    for i,j in product(range(n),repeat=2):
        s=(F(i+j)+F(1,2))*h
        # Any allowed z center lies on the integer grid: distance >= h/2.
        assert s/h%1==F(1,2) and 3*e*h<h/2
        pairs+=1
    zslots+=len(Z);phase+=1
print("MATCH",bank,slots,hits,deficits,phase,pairs,zslots)
