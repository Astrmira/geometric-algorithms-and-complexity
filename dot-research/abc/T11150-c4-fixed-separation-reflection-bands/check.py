from fractions import Fraction as F
import random
rng=random.Random(16381)
# Analytic factor surrogate s(theta,y)=b(theta)+theta^k H(theta,y).
# Exact mean-value divided difference at algebraically chosen roots.
A=0;D=0
for k in range(1,9):
    for _ in range(600):
        z=F(rng.randint(1,50),1000)
        y0=F(rng.randint(-3,3),11);y=F(rng.randint(4,8),13)
        # H(y)>H(y0) on these ranges; choose simple H polynomial.
        H=lambda w:w*w+2*w
        b=lambda th:th/7+th*th/5
        s=lambda th,w:b(th)+th**k*H(w)
        # Choose a nearby rational psi and t so F=0 exactly.
        psi=z+F(rng.randint(-4,-1),10**6)
        dif=s(psi,y)-s(z,y0)
        if not dif:continue
        t=(z-psi)/dif
        if t<=0:continue
        # F(theta)=theta-z + t*(s(theta,y)-s(z,y0)).
        f0=t*(s(z,y)-s(z,y0))
        assert f0==t*z**k*(H(y)-H(y0))
        def FF(th):return th-z+t*(s(th,y)-s(z,y0))
        assert FF(psi)==0
        B=(FF(psi)-FF(z))/(psi-z)
        assert B
        assert psi-z==-z**k*t*(H(y)-H(y0))/B
        # Relative A on root (toy projective line): A=(s-s_anchor).
        A0=s(psi,y)-s(z,y0)
        assert A0==-(psi-z)/t
        assert A0==z**k*(H(y)-H(y0))/B
        A+=1;D+=1
# Explicit shifted k=1 model root and relative scaling through z->0.
J=0
for z in map(lambda i:F(1,10**i),range(1,15)):
    for y in [F(1,4),F(1,3),F(1,2),F(2,3)]:
        for t in [F(1,8),F(1,3),F(1,2)]:
            h=z*z/100  # shifted target perturbation much smaller than z
            H=y*y+y
            psi=(z+h)/(1+t*H)
            residue=psi*H
            assert psi-z+t*residue==h
            assert residue/z==(1+h/z)*H/(1+t*H)
            assert F(1,10)<residue/z<2
            J+=1
# Exact exponents for angular mask and projective small balls.
L=0
for k in range(1,30):
    eps=F(1,16*k)
    assert 2*eps*k<F(1,4)
    for j in range(1,30):
        sigma=1-F(1,2*(j+1))
        assert sigma>2*eps and sigma>2*eps*k
        assert sigma*(1+F(1,j))==1+F(1,2*j)
        assert 2-sigma*(1+F(1,j))+2*eps*k/j<=1-F(1,4*j)
        assert F(3,2)-sigma<=F(3,4)
        L+=1
# Restricted direction mesh hits any anchored asymmetric positive interval
# with total width >= 4 spacing, anchor within a narrow band.
M=0
for band in [F(1,100),F(1,10),F(1,4)]:
    for spacing in [F(1,1000),F(1,500),F(1,200)]:
        grid=[i*spacing for i in range(-2000,2001) if -band-2*spacing<=i*spacing<=band+2*spacing]
        assert len(grid)<=2*band/spacing+6
        for i in range(-100,101,3):
            anchor=band*i/100
            for a in [F(1,100),F(1,10),F(1,2),F(9,10),F(99,100)]:
                left=anchor-a*8*spacing;right=anchor+(1-a)*8*spacing
                assert any(left<g<right for g in grid)
                M+=1
print("MATCH",A,D,J,L,M)
