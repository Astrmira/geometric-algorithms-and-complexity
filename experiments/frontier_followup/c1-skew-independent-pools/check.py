from fractions import Fraction as F
from random import Random
from itertools import product
from math import log,sqrt
R=Random(943)
def score(p):return p if p<=F(1,4) else (F(1,2)-p)**2
n=m=0
for L in range(1,90):
 for f in range(0,L,5):
    d=L+f
    for h in range(f,L,7):
        uses=[0]*(d+1)
        for a in range(d+1):
            for i in range(max(0,d-h-a)+1,max(0,d-f-a)+1):uses[i]+=1
        assert max(uses)<=L
        n+=1
for B in range(1,14):
 for _ in range(200):
    ps=[F(1,2)-F(R.randrange(7),100*B) if R.randrange(2) else F(R.randrange(8),10000*B) for _ in range(B)]
    if sum(map(score,ps))>F(1,100*B):continue
    lo=hi=F(1); c=1
    for p in ps:
        if p<=F(1,4):lo*=1-p
        else:lo*=p;c*=2
        hi*=1-p
        assert F(1,4*c)<=lo<=hi<=3*lo and hi<=F(3,c)
        assert F(1,2**(2*B+4))<F(1,4*c)
        m+=1
print("chain overlap tests",n,"skew prefix exact bounds",m)
for L in range(1,10):
 for i in range(50):
    ps=[R.choice([0,F(1,100000000),F(1,3),F(1,8),F(1,2),F(127,256)]) for _ in range(L)]
    v=sum(map(score,ps)); W=[F(1)]
    for p in ps:W=[a*x for x in W for a in (p,1-p) if a]
    assert sum(W)==1
    for p in set(W):assert sum(x for x in W if p<=x<=2*p)*sqrt(v)<8
print("finite concentration controls",450)
