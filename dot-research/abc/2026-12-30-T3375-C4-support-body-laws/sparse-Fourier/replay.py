from fractions import Fraction as Q
from itertools import product
from random import Random
import sympy as sp
z=sp.symbols('z')
D=1+z*z
X=1-z*z;Y=2*z
# Numerator of (X+iY)^k / D^k, exact real/imag.
def cmul(p,q):return p[0]*q[0]-p[1]*q[1],p[0]*q[1]+p[1]*q[0]
def cpow(p,k):
    a=(1,0)
    for j in range(k):a=cmul(a,p)
    return tuple(sp.expand(x) for x in a)
def unit(s):return (1-s*s)/(1+s*s),2*s/(1+s*s)
def cpowq(p,k):
    a=(Q(1),Q(0))
    for j in range(k):a=cmul(a,p)
    return a
def dot(p,q):return p[0]*q[0]+p[1]*q[1]
def qnum(x):
    n,d=sp.Rational(x).as_numer_denom()
    return Q(int(n),int(d))

def modes(fixed):
    desc=[] if fixed else [(0,0)]
    desc += [(k,i) for k in [1,2,4] for i in [0,1]]
    B=[]
    for k,i in desc:
        B.append(sp.Integer(1) if k==0 else cpow((X,Y),k)[i]/D**k)
    e=len(B)
    J=sp.Matrix([[sp.series(b,z,0,e).removeO().expand().coeff(z,j) for b in B] for j in range(e)])
    assert J.det()!=0
    inv=J.inv()
    # unique jet kernel for all orders < e-1; top coefficient exact 1.
    null=inv[:,e-1]
    assert J*null==sp.eye(e)[:,e-1]
    return desc,B,inv
def jetH(c,t,inv):
    e=len(c)
    v=sp.Matrix([sp.Rational((t**(e-1-j)*a).numerator,(t**(e-1-j)*a).denominator) for j,a in enumerate(c)])
    return [qnum(x) for x in inv*v]
def valH(H,desc,p):
    return sum(a*(1 if k==0 else cpowq(p,k)[i]) for a,(k,i) in zip(H,desc))
def fullcoef(H,desc,eps):
    R={(0,0):Q(1)}
    for a,k in zip(H,desc):R[k]=R.get(k,Q(0))+eps*a
    return R
def admissible(R):
    r=R[(0,0)]
    # strict curvature + strong centered amplitude bound.
    S=sum((k*k-1)*abs(x) for (k,i),x in R.items() if k>=2)
    A=sum(abs(x) for k,x in R.items() if k!=(0,0))
    return r>0 and S<r/2 and A<r/4

def support(R,n):return sum(a*(1 if k==0 else cpowq(n,k)[i]) for (k,i),a in R.items())

# Precompute D^4 numerators of all modes
NUM={(0,0):sp.Poly(D**4,z)}
for k in [1,2,4]:
 for i in [0,1]:NUM[(k,i)]=sp.Poly(cpow((X,Y),k)[i]*D**(4-k),z)
def gap_poly(R,p):
    out=sp.Poly(0,z)
    for k,a in R.items():
        out+=sp.Rational(a.numerator,a.denominator)*NUM[k]
    out-=sp.Rational(p[0].numerator,p[0].denominator)*NUM[(1,0)]
    out-=sp.Rational(p[1].numerator,p[1].denominator)*NUM[(1,1)]
    return out
def inside(R,p):
    if support(R,(-1,0))<=-p[0]:return False
    P=gap_poly(R,p)
    return P.eval(0)>0 and P.count_roots(-sp.oo,sp.oo)==0
def poly(c,x):return sum(a*x**j for j,a in enumerate(c))
rng=Random(755133)
banks=cols=checks=intrue=outtrue=sharp=sharp_cross=jetcounts=0
for fixed in [False,True]:
    desc,B,inv=modes(fixed);e=len(desc);degree=e-1
    jetcounts+=e
    for k in range(4):
        C=[tuple(Q(rng.randrange(-12,13),rng.choice([1,7,13])) for _ in range(e)) for i in range(6+k)]
        X0=sorted({Q(rng.randrange(-80,81),23) for j in range(2*(7+k))})[:7+k];Y0=[]
        for i,x in enumerate(X0):
            b=poly(C[i%len(C)],x);a=Q((-1)**i,10**(2+i%3))
            while any(b+a==poly(c,x) for c in C):a/=2
            Y0.append(b+a)
        rows=list(zip(X0,Y0));tab={(i,j):y<poly(c,x) for (i,(x,y)),(j,c) in product(enumerate(rows),enumerate(C))}
        rho=min(abs(y-poly(c,x)) for x,y in rows for c in C)
        for te in range(1,180):
            t=Q(1,2**te);H=[jetH(c,t,inv) for c in C]
            if all(abs(valH(h,desc,unit(t*x))/t**degree-poly(c,x))<rho/4 for x,y in rows for h,c in zip(H,C)):break
        else:raise AssertionError('Taylor')
        for ue in range(1,200):
            eps=Q(1,2**ue);R=[fullcoef(h,desc,eps) for h in H]
            if any(not admissible(r) for r in R):continue
            N=[unit(t*x) for x,y in rows];P=[tuple((1+eps*t**degree*y)*a for a in n) for (x,y),n in zip(rows,N)]
            ok=True
            for (i,j),v in tab.items():
                if v:
                    if not inside(R[j],P[i]):ok=False;break
                else:
                    if support(R[j],N[i])>=dot(P[i],N[i]):ok=False;break
            if ok:break
        else:raise AssertionError('actual high degree patch')
        if fixed:assert all(r[(0,0)]==1 for r in R)
        banks+=1;cols+=len(R);checks+=len(tab);intrue+=sum(tab.values());outtrue+=len(tab)-sum(tab.values())
    # degree-many alternating actual radial crossings in arbitrarily small clusters.
    c=[Q(1)]
    for j in range(1,degree+1):
        out=[Q(0)]*(len(c)+1)
        for i,a in enumerate(c):out[i]-=a*j;out[i+1]+=a
        c=out
    samples=[Q(2*j+1,2) for j in range(degree+1)]
    signs=[poly(c,x)>0 for x in samples]
    assert all(a!=b for a,b in zip(signs,signs[1:]))
    for ex in [2,4,7]:
        for te in range(4*ex,200):
            t=Q(1,2**te);H=jetH(c,t,inv);N=[unit(t*x) for x in samples]
            if all((valH(H,desc,n)>0)==v and valH(H,desc,n)!=0 for n,v in zip(N,signs)):break
        else:raise AssertionError('local alternating support signs')
        for ue in range(1,300):
            eps=Q(1,2**ue);R=fullcoef(H,desc,eps)
            if not admissible(R):continue
            if all(inside(R,n) if v else support(R,n)<1 for n,v in zip(N,signs)):break
        else:raise AssertionError('local true crossings')
        if fixed:assert R[(0,0)]==1
        sharp+=1;sharp_cross+=degree
print('sparse support jet invertibility dimensions',jetcounts,'actual degree-5/6 cubic-generalized banks',banks,'true smooth bodies',cols,'actual strict table tests',checks,'inside Sturm',intrue,'outside witness',outtrue)
print('actual sharp local high-degree crossing clusters',sharp,'forced distinct proper crossings',sharp_cross,'ALL PASS')
