from fractions import Fraction as F
from math import comb
import random,json
rng=random.Random(19361)
stats={"tables":0,"columns":0,"rows":0,"physical_signs":0,"polynomial_identity_coefficients":0,"perturbed_identity_checks":0,"strict_order_pairs":0,"tail_invariant_checks":0,"reference_conic_checks":0}
def evalpoly(c,x):return sum(v*x**k for k,v in enumerate(c))
def physical(coeff,X,ell,rho):
    c,b,a=coeff[1:]
    d=coeff[0]
    beta=-rho*a/(4*X)
    q=-rho*ell*b-6*beta*X*X
    L=1-q
    M=-rho*ell**2*c-4*beta*X**3-2*q*X
    N=-rho*ell**3*d-beta*X**4-q*X**2-M*X
    K=M*M/4+L*L/(4*beta)-N
    return beta,L,M,N,K

# Deliberately difficult exact rational finite cubic tables, including rows
# close to a selected curve and many distinct negative leading coefficients.
for stage in range(1,101):
    r=6+rng.randrange(12); k=3+rng.randrange(8)
    magnitudes=rng.sample(range(1,50),k)
    coeffs=[(F(rng.randrange(-20,21),7),F(rng.randrange(-30,31),9),F(rng.randrange(-40,41),11),-F(a,13)) for a in magnitudes]
    xs=sorted(F(x,101) for x in rng.sample(range(1,101),r))
    ys=[]
    for x in xs:
        cv=evalpoly(rng.choice(coeffs),x)
        y=cv+F(rng.choice((-1,1)),101**(1+rng.randrange(3)))
        while any(evalpoly(p,x)==y for p in coeffs):y+=F(1,101**4)
        ys.append(y)
    truth=[[y<evalpoly(p,x) for p in coeffs] for x,y in zip(xs,ys)]
    margin=min(abs(y-evalpoly(p,x)) for x,y in zip(xs,ys) for p in coeffs)
    t=F(1,2**(stage%20+3)); X=1+t; ell=t/100
    # Exact preconditions for positivity/order and error bound.
    while True:
        target=[F(3,2)*X*(-p[3])+ell*p[2] for p in coeffs]
        order=sorted(range(k),key=lambda j:-coeffs[j][3])
        adequate=(min(target)>0 and all(target[j]<target[l] for j,l in zip(order,order[1:]))
                  and max(-p[3]/(4*X)*ell for p in coeffs)<margin/4)
        if adequate:break
        ell/=2
    rho=F(1,2**(stage+3))
    while True:
        conics=[physical(p,X,ell,rho) for p in coeffs]
        cor=[4*bt*K for bt,L,M,N,K in conics]
        if (min(cor)>1 and all(cor[j]<cor[l] for j,l in zip(order,order[1:]))
                and all(K>0 and bt < F(1,stage*stage) for bt,L,M,N,K in conics)):
            err=F(0)
            for xi,yi in zip(xs,ys):
                x=X+ell*xi
                for beta,L,M,N,K in conics:
                    e=abs((L-2*beta*x*x-1)*yi+(beta/rho)*ell*xi**4+beta*rho*ell**3*yi*yi)
                    err=max(err,e)
            if err<margin/2:break
        rho/=2
    for j,p in enumerate(coeffs):
        beta,L,M,N,K=conics[j]
        q=1-L
        pol=[beta*comb(4,i)*X**(4-i)+(q*comb(2,i)*X**(2-i) if i<=2 else 0)+(M*X if i==0 else M if i==1 else 0)+(N if i==0 else 0) for i in range(5)]
        expected=[-rho*ell**(3-i)*p[i] for i in range(4)]+[beta]
        assert pol==expected
        stats["polynomial_identity_coefficients"]+=5
        for i,(xi,yi) in enumerate(zip(xs,ys)):
            x=X+ell*xi; y=-x*x+rho*ell**3*yi
            implicit=x*x+beta*y*y+L*y+M*x+N
            rhs=-evalpoly(p,xi)+(L-2*beta*x*x)*yi+(beta/rho)*ell*xi**4+beta*rho*ell**3*yi*yi
            assert implicit==rho*ell**3*rhs
            assert implicit!=0 and (implicit<0)==truth[i][j]
            # Actual bounded positive ellipse after completing squares.
            assert K>0 and beta>0
            assert (x+M/2)**2+beta*(y+L/(2*beta))**2-K==implicit
            stats["physical_signs"]+=1;stats["perturbed_identity_checks"]+=1
        # Escape ratio squared from actual semiaxes.
        assert (1/(K*beta)) == 4/cor[j]
        # Scale-invariant formula A^2/(K B) also before/after coefficient scaling.
        for z in (F(1,17),F(37,19),F(9)):
            A=z;B=z*beta;CC=z*M;D=z*L;H=z*N
            KK=CC*CC/(4*A)+D*D/(4*B)-H
            assert KK==z*K
            assert A*A/(KK*B)==1/(K*beta)
            assert KK*B==B*CC*CC/(4*A)+D*D/4-B*H
            stats["tail_invariant_checks"]+=1
    assert all(cor[j]<cor[l] for j,l in zip(order,order[1:]))
    stats["strict_order_pairs"]+=k-1
    stats["tables"]+=1;stats["columns"]+=k;stats["rows"]+=r

# For Q(x,-x^2) polynomial coefficients are H,C,A-D,0,B.
# A nonzero B rules out infinite-order zero at any x by fourth derivative.
for _ in range(1000):
    A=F(rng.randrange(0,20),7); B=F(rng.randrange(1,20),9)
    C,D,H=[F(rng.randrange(-100,101),13) for _ in range(3)]
    poly=(H,C,A-D,F(0),B)
    for x in (F(1),F(17,11),F(2)):
        zs=sum(v*x**i for i,v in enumerate(poly))
        assert zs==A*x*x+B*x**4+C*x-D*x*x+H
        assert 24*B>0
        stats["reference_conic_checks"]+=1
print(json.dumps(stats,sort_keys=True))
