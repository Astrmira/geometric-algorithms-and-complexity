from fractions import Fraction as F
from itertools import combinations,product
import random
R=random.Random(20261231)
cases=0;classes=0;comparisons=0;rays=0
for _ in range(120):
    Z=[(F(R.randrange(-15,16),9),F(R.randrange(1,20),11)) for i in range(12)]
    U=[F(i,40) for i in range(-50,51)]
    vals={}
    for a in U:
        v,z=min(((a-l)**2/d,(l,d)) for l,d in Z)
        if v:vals[a]=(v,z)
    for m in (2,4,8,16):
        for sign in (-1,1):
            A=[a for a,(v,(l,d)) in vals.items() if d>=1/F(m) and sign*2*(a-l)/d >=1/F(m)]
            classes+=len(A)
            for a,b in combinations(A,2):
                if b-a<=F(1,2*m*m):
                    assert sign*(vals[b][0]-vals[a][0]) >= (b-a)/(2*m);comparisons+=1
    cases+=1
for p,q in combinations([F(i,7) for i in range(4,18)],2):
    P=p*q;H=p+q;A=1/(1+P*P);B0=A*P;B=-B0
    def f(t,y):return A*(t+P*y-H)**2+2*(B-B0)*(t*y-1)
    for s in (F(1,100),F(1,10),F(1),F(3)):
        t,y=p+s*P,1/p+s
        assert f(t,y)==2*(B-B0)*H*s<0;rays+=1
print("MATCH",cases,classes,comparisons,rays)
