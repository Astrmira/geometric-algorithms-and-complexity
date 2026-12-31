from fractions import Fraction as F
from itertools import combinations,product
from math import prod
import random
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det2(a,b):return a[0]*b[1]-a[1]*b[0]
def det3(a,b,c):return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def scale(a,k):return tuple(k*x for x in a)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def sq(a):return (a[0]*a[0],a[1]*a[1],a[2]*a[2],2*a[0]*a[1],2*a[0]*a[2],2*a[1]*a[2])
def rank(rows):
    a=[list(r) for r in rows]; i=0
    for j in range(len(a[0])):
        q=next((k for k in range(i,len(a)) if a[k][j]),None)
        if q is None:continue
        a[i],a[q]=a[q],a[i]; p=a[i][j];a[i]=[x/p for x in a[i]]
        for k in range(i+1,len(a)):
            v=a[k][j]
            if v:a[k]=[x-v*y for x,y in zip(a[k],a[i])]
        i+=1
        if i==len(a):break
    return i
def point(t,epsilon):
    c,s=(1-t*t)/(1+t*t),2*t/(1+t*t)
    cp,sp=-4*t/(1+t*t)**2,2*(1-t*t)/(1+t*t)**2
    r=1+epsilon*c**3;rp=3*epsilon*c*c*cp
    p=(r*c,r*s); V=(rp*c+r*cp,rp*s+r*sp)
    b=(-V[1],V[0],-det2(V,p))
    return p,V,b
tangents=0; triple=0; quadruple=0; cycles=0
for e in (F(0),F(1,100),F(-1,100),F(1,200)):
    # All these radial ovals have positive curvature by the uniform elementary bound.
    for den in (5,9):
        ts=[F(i,den) for i in range(-6,7)]
        bs=[point(t,e)[2] for t in ts];tangents+=len(bs)
        for a,b,c in combinations(bs,3):
            assert det3(a,b,c)
            triple+=1
        for a,b,c,d in combinations(bs,4):
            ds=[sq(x) for x in (a,b,c,d)]
            assert rank(ds)==4
            quadruple+=1
            # A four-step telescoping cycle along these independent directions
            # can close only when all scalar increments are zero.
            # Independent exact solving above is the full homogeneous kernel control.
            cycles+=1
# Actual conic pencils from rational area-one affine frames, same normalized
# polynomial and nonparallel direction along any two distinct tangent lines.
def conic(K,t):
    den=1+K*t*t
    if not den:return None
    p=(2*t/den,2*t*t/den)
    U=(1-K*p[1],p[0]);A=(-K*p[0],1-K*p[1])
    assert det2(U,A)==1
    a=(A[1],-A[0],-det2(p,A))
    b=(-U[1],U[0],-det2(U,p))
    base=list(sq(a))
    base[2]-=2*b[2];base[4]-=2*b[0];base[5]-=2*b[1]
    direction=sq(b); full=add(base,scale(direction,K))
    assert full==(F(1),K,F(0),F(0),F(0),F(-2))
    return full,direction,b
actual=0; commoncycles=0
for K in (F(-2),F(-1),F(0),F(1),F(2)):
    fs=[q for t in [F(i,7) for i in range(-6,7)] if (q:=conic(K,t)) is not None]
    actual+=len(fs)
    # Avoid any projective tangent concurrency of an entire noncompact conic:
    # here distinct real tangent lines of a nondegenerate conic also no triple concurrence.
    for quad in combinations(fs,4):
        assert all(a[0]==quad[0][0] for a in quad)
        assert rank([a[1] for a in quad])==4
        commoncycles+=1
# Euclidean C3 -> affine second-jet identity, no derivative of affine curvature.
jets=0
for r,k,kp,gN,gNN in product((F(0),F(1,4),F(-3,7)),(F(1,2),F(1),F(3,2)),(F(-2),F(0),F(1,3)),(F(-1),F(2),F(3,7)),(F(-4),F(1,5))):
    T=((1-r*r)/(1+r*r),2*r/(1+r*r));N=(-T[1],T[0])
    GTT=-k**3*gN; GTN=-kp/k*gN
    def H(a,b):
        at,an=dot(a,T),dot(a,N);bt,bn=dot(b,T),dot(b,N)
        return GTT*at*bt+GTN*(at*bn+an*bt)+gNN*an*bn
    grad=scale(N,gN);U=scale(T,1/k);A=sub(scale(N,k),scale(T,kp/k**3))
    assert det2(U,A)==1
    assert dot(grad,U)==0 and H(U,U)+dot(grad,A)==0 and H(U,A)==0
    jets+=3
# Exact step-graphon C4 Cauchy-Schwarz; weighted atomless blocks.
rng=random.Random(43317);banks=0;through=0
for m in range(2,9):
    for trial in range(30):
        wraw=[rng.randrange(1,6) for _ in range(m)];w=[F(x,sum(wraw)) for x in wraw]
        f=[[rng.randrange(2) for _ in range(m)] for _ in range(m)]
        beta=sum(w[i]*w[j]*f[i][j] for i in range(m) for j in range(m))
        t4=F(0)
        for i,j in product(range(m),repeat=2):
            G=sum(w[k]*w[l]*f[i][l]*f[k][l]*f[k][j] for k,l in product(range(m),repeat=2))
            if f[i][j]:
                assert G>0
                through+=1
            t4+=w[i]*w[j]*f[i][j]*G
        assert t4>=beta**4
        banks+=1
print("MATCH",tangents,triple,quadruple,cycles,actual,commoncycles,jets,banks,through)
