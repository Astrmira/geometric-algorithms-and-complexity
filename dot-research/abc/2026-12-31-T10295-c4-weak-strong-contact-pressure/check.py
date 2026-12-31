from fractions import Fraction as F
from itertools import product,combinations
import random
R=random.Random(20261231)
def vec(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
ell=0;par=0;hyp=0;threshold=0;endpoints=0
T=[F(i,9) for i in range(-9,10)]
for t in T:
    c,s=vec(t);p=(c,s);q=(c,-s)
    if p==q:continue
    for x,y in [vec(v) for v in T]:
        assert (x-c)**2==(1-c*x-s*y)*(1-c*x+s*y);ell+=1
for p in T:
    q=F(3,2)-p;S=p+q;P=p*q
    D=F(2,5);lam=F(1,7)
    for t in T:
        x,y=t,t*t
        f=D*(y-S*x+P)**2+lam*(x*x-y)
        assert f==D*(t-p)**2*(t-q)**2;par+=1
P=F(2);A=1/(1+P*P);B0=A*P
for p in [F(i,12) for i in range(10,25)]:
    q=P/p;H=p+q
    for B in (-B0,F(0),B0):
        for t in T:
            if not t:continue
            assert (A*(t+P/t-H)**2+2*(B-B0)*(t/t-1))*t*t==A*(t-p)**2*(t-q)**2;hyp+=1
    # finite outsider bank: weak B allowed iff threshold of negative base at ty>1
    Z=[(F(i,10),F(j,10)) for i in range(8,25) for j in range(3,15)]
    lower=max([-B0]+[B0-A*(t+P*y-H)**2/(2*(t*y-1)) for t,y in Z if t*y>1])
    for B in [lower,(lower+B0)/2,-B0,F(0),B0]:
        if not -B0<=B<=B0:continue
        vals=[A*(t+P*y-H)**2+2*(B-B0)*(t*y-1) for t,y in Z]
        assert all(v>=0 for v in vals)==(B>=lower);threshold+=1
for _ in range(1200):
    I=[]
    for _ in range(R.randrange(1,10)):
        a=F(R.randrange(-15,16),7);b=a+F(R.randrange(1,10),7);I.append((a,b))
    J=[]
    for a,b in sorted(I):
        if J and a<J[-1][1]:J[-1]=(J[-1][0],max(J[-1][1],b))
        else:J.append((a,b))
    for e in {x for a,b in I for x in (a,b)}:
        if not any(a<e<b for a,b in I):
            assert any(e==a or e==b for a,b in J);endpoints+=1
print("MATCH",ell,par,hyp,threshold,endpoints)
