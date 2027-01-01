from fractions import Fraction as F
from math import isqrt,ceil
import random,json
rng=random.Random(120993)
stats={"simple_cubic_points":0,"tangent_cubic_points":0,"derivative_bounds":0,"pole_moment_pairs":0,"profile_convergence_checks":0,"cubic_division_checks":0}
def sqrt_bounds(value,den):
    v=value*den*den
    n=isqrt(v.numerator//v.denominator)
    lo=F(n,den);hi=F(n+1,den)
    assert lo*lo<=value<hi*hi
    return lo,hi
def hprime_bounds(k,eps,z):
    D=k*z*z;r=4*eps/(D*D)
    den=ceil(10**5/r)
    lo,hi=sqrt_bounds(1-r,den)
    return k*z*(1/hi-1),k*z*(1/lo-1)
def moments(tau,l,p):
    a=tau;b=tau+l
    I=tau**p*(a**(1-p)-b**(1-p))/(p-1)
    J=tau**p*((a**(2-p)-b**(2-p))/(p-2)-tau*(a**(1-p)-b**(1-p))/(p-1))
    return I,J
for lam in (F(1,2),F(1),F(3,2),F(5,2)):
    m=6-F(2,3)*lam*lam;k=m/2;kappa=m/8
    b0=min(F(1,2),lam/(2*m))
    for j in range(4,22):
        tau=F(1,2**(3*j));l=F(1,2**(2*j))
        if l>=b0:continue
        e=k*k*tau**4/500
        h0p=hprime_bounds(k,e,tau)
        for s in (F(0),tau/2,tau,2*tau,l/16,l/2,l,min(b0,2*l),b0):
            if s>b0:continue
            P=-lam*s+m*s*s/2
            q=-kappa*tau**3/(s+tau)
            q0=-kappa*tau*tau;q0p=kappa*tau
            g=P+q-q0-q0p*s
            assert (s+tau)*(g-P+q0+q0p*s)+kappa*tau**3==0
            gp=-lam+m*s+kappa*tau**3/(s+tau)**2-q0p
            gpp=m-2*kappa*tau**3/(s+tau)**3
            assert -lam<=gp<=-lam/2
            assert F(3,4)*m<=gpp<=m
            assert F(3,4)*m*s<=lam+gp<=m*s
            stats["simple_cubic_points"]+=1;stats["derivative_bounds"]+=3
            z=s+tau;D=k*z*z;r=4*e/(D*D)
            assert 0<r<=F(1,100)
            den=ceil(10**5/r)
            lo,hi=sqrt_bounds(1-r,den)
            hlo=D*(lo-1)/2;hhi=D*(hi-1)/2
            # Physical root negative, close to -epsilon/D, bracket implicit zero.
            assert hlo<=hhi<=0
            assert hlo*(hlo+D)+e<=0<=hhi*(hhi+D)+e
            ddlo=k*(1/hi-1-2*r/lo**3)
            ddhi=k*(1/lo-1-2*r/hi**3)
            assert -4*k*r<=ddlo<=ddhi<=-k*r
            assert F(3,4)*m<=m+ddlo<=m+ddhi<=m
            if s:
                p_lo,p_hi=hprime_bounds(k,e,z)
                gp_lo=-lam+m*s+p_lo-h0p[1]
                gp_hi=-lam+m*s+p_hi-h0p[0]
                # Bounds loose by sqrt bracket precision; use slack within proved ranges
                # for b0 endpoint where upper is actually strict (H' decreases).
                assert -lam<gp_lo<=gp_hi<=-lam/2
                stats["derivative_bounds"]+=1
            stats["tangent_cubic_points"]+=1;stats["derivative_bounds"]+=2
        for p in (3,4):
            I,J=moments(tau,l,p)
            assert tau/8<I<tau and tau*tau/50<J<tau*tau
            v=(J+l**3/3)/(l*(I+l*l/2))
            root=F(1,2**j)
            assert root/100<v<100*root
            stats["pole_moment_pairs"]+=1
        for zeta in (F(1),F(5,4),F(2)):
            s=l*zeta;z=s+tau
            # Exact normalized simple pole.
            simple=l/z
            assert abs(simple-1/zeta)<=tau/l
            D=k*z*z;r=4*e/(D*D)
            lo,hi=sqrt_bounds(1-r,ceil(10**5/r))
            doublo=2*l*l/(z*z*(1+hi))
            doubhi=2*l*l/(z*z*(1+lo))
            assert abs(doublo-1/(zeta*zeta))<4*tau/l
            assert abs(doubhi-1/(zeta*zeta))<4*tau/l
            stats["profile_convergence_checks"]+=2

# Exact symbolic polynomial division in R[x][y] by y-x²/2.
def plus(*args):
    out={}
    for d in args:
        for ij,c in d.items():out[ij]=out.get(ij,F(0))+c
    return {k:v for k,v in out.items() if v}
def mul(a,b):
    out={}
    for (i,j),c in a.items():
        for (k,l),d in b.items():
            ij=i+k,j+l
            out[ij]=out.get(ij,F(0))+c*d
    return {k:v for k,v in out.items() if v}
def divide(Fc):
    R={};Q={}
    for (i,j),c in Fc.items():
        exp=(i+2*j,0)
        R[exp]=R.get(exp,F(0))+c/F(2)**j
        for k in range(j):
            exp=(i+2*k,j-1-k)
            Q[exp]=Q.get(exp,F(0))+c/F(2)**k
    return {k:v for k,v in Q.items() if v},{k:v for k,v in R.items() if v}
divisor={(0,1):F(1),(2,0):F(-1,2)}
for i in range(500):
    Fc={(x,y):F(rng.randrange(-15,16),rng.randrange(1,10)) for x in range(4) for y in range(4-x)}
    Fc=plus(Fc)
    Q,R=divide(Fc)
    assert plus(mul(divisor,Q),R)==Fc
    assert all(y==0 and x<=6 for x,y in R)
    L=plus({(0,0):F(rng.randrange(-10,11)),(1,0):F(rng.randrange(-10,11)),(0,1):F(rng.randrange(-10,11))})
    if L:
        q,r=divide(mul(divisor,L))
        assert q==L and not r
        stats["cubic_division_checks"]+=1
    stats["cubic_division_checks"]+=1
print(json.dumps(stats,sort_keys=True))
