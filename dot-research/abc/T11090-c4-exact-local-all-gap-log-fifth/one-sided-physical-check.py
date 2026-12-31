from fractions import Fraction as F
from itertools import product
from math import factorial
import random
rng=random.Random(81747)
# Four gap witnesses: any large indicated gap gives safe signed actual F,
# even if opposite sum extremely small. Exact rational perturbation.
W=0;G=0
w=F(1,100)
for _ in range(1000):
    gaps=[F(rng.randint(1,100),10**rng.randrange(2,7)) for i in range(4)]
    s=sum(gaps);gaps=[x/s for x in gaps]
    # positive sum p+ + q-, negative sum q+ + p-.
    pos=gaps[0]+gaps[3];neg=gaps[1]+gaps[2]
    for i,g in enumerate(gaps):
        if g<F(1,4):continue
        sign=1 if i in [0,3] else -1
        for center in [sign*2*w,sign*F(5,2)*w,sign*3*w]:
            for e in [-w/2,F(0),w/2]:
                actual=center+e
                assert -neg<actual<pos
                G+=1
        W+=1
# Shifted affine level pencil on a simple rational local surrogate:
# F_Q(p,q)=u+p+t q + c p q.  Compute exact shifted anchor line,
# roots, direction and derivative formula from both sides.
P=0;C=0
for _ in range(1200):
    h=F(1,rng.randint(1000,1000000));d=F(rng.choice([-1,1]),20)*h
    c=F(1,7)
    p0=F(rng.randint(-3,3),30);q0=F(rng.randint(-3,3),40)
    t=F(rng.randint(10,20),10)
    u0=-p0-t*q0-c*p0*q0
    u=u0+d
    assert u+p0+t*q0+c*p0*q0==d
    assert u-u0==d
    for p in [p0,p0+F(1,20),p0-F(1,20)]:
        q=(d-u-p)/(t+c*p)
        qold=(-u0-p)/(t+c*p)
        assert q==qold  # same t, constant u offset
        A=q-q0  # V_e=(1,-q0), V_e . L
        Fp=1+c*q;Fq=t+c*p
        dA=-Fp/Fq
        # finite difference along t of actual shifted root with shifted
        # anchor line direction; exact rational derivative quotient identity
        tt=t+F(1,1000);uu=-p0-tt*q0-c*p0*q0+d
        qq=(d-uu-p)/(tt+c*p)
        assert (qq-q)*(tt+c*p)==-A*(tt-t)
        if p==p0:assert A==0
        else:assert A!=0
        assert abs(dA)>0
        P+=1
    C+=1
# Exact three-cell marked/free conditional location law; count activity
# probabilities using three discrete surrogate positions per-cell.
B=0;M=0
def fall(n,k):
    z=1
    for i in range(k):z*=n-i
    return z
for n in range(10,31):
    for j in [1,2,3]:
        masses=[F(i+1,100) for i in range(j)]
        v=sum(masses);factors=[]
        for i in range(j):
            pts=[F(-1),F(0),F(1),F(1,8),F(-1,8)]
            probs=[F(1,5)]*5
            kind=i%3
            good=F(0)
            for ids in product(range(5),repeat=3):
                z=sorted(pts[k] for k in ids)
                med=abs(z[1])<=F(1,8)
                mark=(kind==0 or kind==1 and z[1]-z[0]>=F(1,4) or kind==2 and z[2]-z[1]>=F(1,4))
                if med and mark:good+=probs[0]**3
                B+=1
            assert good>0
            factors.append(good)
        joint=numerator=F(fall(n,3*j),factorial(3)**j)*(1-v)**(n-3*j)
        pois_stripped=F(n**(3*j),factorial(3)**j)
        for m,g in zip(masses,factors):
            joint*= m**3*g
            pois_stripped*=m**3*g
        assert joint==pois_stripped*F(fall(n,3*j),n**(3*j))*(1-v)**(n-3*j)
        M+=1
# exact exponents in monomials n^a L^b
def mul(x,y):return(x[0]+y[0],x[1]+y[1])
def power(x,c):return(x[0]*c,x[1]*c)
n=(F(1),F(0));L=(F(0),F(1));h0=(F(-6,5),F(0));M0=power(h0,-1)
hmin=mul(h0,power(L,F(-1,20)))
hmax=mul(h0,power(L,F(1,5)))
lammin=mul(power(n,6),power(hmin,5));lammax=mul(power(n,6),power(hmax,5))
assert lammin==(F(0),F(-1,4)) and lammax==L
target=mul(M0,power(L,F(-1,5)))
assert power(hmax,-1)==target
assert mul(power(n,6),power(hmin,4))==target
assert mul(mul(power(n,6),power(hmax,4)),power(L,-1))==target
assert mul(power(n,7),power(hmax,5))==mul(n,L)
print("MATCH",W,G,C,P,B,M)
