from fractions import Fraction as F
import random, math
rng=random.Random(58267)
N=0;T=0;V=0;K=0
# Quadratic elimination and radius/contact/normal identities. Exact rational
# ellipse-family examples additionally check the global nearest-point gap.
for a,b in [(F(i),F(j)) for i in range(2,15) for j in range(1,i)]:
    A=-b*b/(a*a-b*b); B=F(0); C=b*b
    for r in range(1,17):
        u=F(r,17)
        xc=a*(1-u*u)/(1+u*u)
        yc=b*(2*u)/(1+u*u)
        t=(1-A)**-1*xc
        P=A*t*t+C; Pp=2*A*t
        assert xc==t-Pp/2 and yc*yc==P-Pp*Pp/4
        assert (xc-t)**2+yc*yc==P
        assert xc*xc/(a*a)+yc*yc/(b*b)==1
        # Radius vector parallel to conic normal; globally complete square
        assert (xc-t)*yc/(b*b)==yc*xc/(a*a)
        for s in range(-8,9):
            v=F(s,9)
            x=a*(1-v*v)/(1+v*v);y=b*(2*v)/(1+v*v)
            assert ((x-t)**2+y*y-P)==(1-b*b/(a*a))*(x-xc)**2
            T+=1
        N+=1
# General coefficient elimination and derivative normal identities.
for trial in range(5000):
    A=F(rng.randint(-10,9),10);B=F(rng.randint(-20,20),7);C=F(rng.randint(-12,24),3);t=F(rng.randint(-30,30),11)
    P=A*t*t+B*t+C; D=2*A*t+B
    x=t-D/2
    y2=P-D*D/4
    assert x==(1-A)*t-B/2
    assert y2==A*(1-A)*t*t+B*(1-A)*t+C-B*B/4
    assert y2==A/(1-A)*(x+B/2)**2+B*(x+B/2)+C-B*B/4
    # Derivative y^2 as conic graph with x; normal from center equation.
    dydx2=2*A/(1-A)*(x+B/2)+B
    assert dydx2==D
    assert (t-x)*2==dydx2
    V+=1
# Fixed-index selector center/radius expansion. Test exact affine and nonzero center slope.
for trial in range(2000):
    k=F(rng.randint(1,19),rng.randint(1,13))
    vx,vy=F(rng.randint(1,9),5),F(rng.randint(-9,9),7)
    b0,b1=F(rng.randint(-8,8),3),F(rng.randint(-8,8),5)
    c1,c2=F(rng.randint(-8,8),7),F(rng.randint(-8,8),11)
    a=F(rng.randint(-9,9),13);x=F(rng.randint(-7,7),5);y=F(rng.randint(-7,7),3)
    cx=-b0/2+k*a*vx;cy=-b1/2+k*a*vy
    R=cx*cx+cy*cy-(c2-2*k*c1*a+k*a*a)
    assert (x-cx)**2+(y-cy)**2-R==x*x+y*y+(b0-2*k*a*vx)*x+(b1-2*k*a*vy)*y+c2-2*k*c1*a+k*a*a
    # exact quadratic second difference
    def rr(a):
        return (-b0/2+k*a*vx)**2+(-b1/2+k*a*vy)**2-c2+2*k*c1*a-k*a*a
    assert rr(a+1)-2*rr(a)+rr(a-1)==2*(k*k*(vx*vx+vy*vy)-k)
    K+=1
# Algebraic higher-degree line intersection polynomial bound, using an
# exact rational coefficient list (no floating point or symbolic solver).
def add(p,q):
    z=[F(0)]*max(len(p),len(q))
    for i,a in enumerate(p):z[i]+=a
    for i,a in enumerate(q):z[i]+=a
    while len(z)>1 and z[-1]==0:z.pop()
    return z
def sc(p,s):return [a*s for a in p]
def mul(p,q):
    z=[F(0)]*(len(p)+len(q)-1)
    for i,a in enumerate(p):
        for j,b in enumerate(q):z[i+j]+=a*b
    return z
L=0
for d in range(2,15):
    for trial in range(100):
        p=[F(rng.randint(-12,12),7) for _ in range(d)]+[F(rng.randint(1,12),9)]
        pp=[(i+1)*a for i,a in enumerate(p[1:])]
        X=add([F(0),F(1)],sc(pp,F(-1,2)))
        Y=add(p,sc(mul(pp,pp),F(-1,4)))
        alpha,beta=F(rng.randint(-8,8),5),F(rng.randint(-8,8),7)
        W=add(sc(X,alpha),[beta])
        H=add(Y,sc(mul(W,W),F(-1)))
        assert len(X)-1<=d-1 and len(Y)-1<=2*d-2 and len(H)-1<=2*d-2
        L+=1
# Analytic-symmetric nonconic exact intercept contradiction for epsilon>0.
J=0
for epsilon in [F(i,100) for i in range(1,10)]:
    for u in [F(i,17) for i in range(1,16)]:
        c=(1-u*u)/(1+u*u);s=2*u/(1+u*u)
        x=2*c;y=s+epsilon*s**3
        assert x*x/4+y*y/(1+epsilon)**2<1
        J+=1
print("MATCH",N,T,V,K,L,J)
