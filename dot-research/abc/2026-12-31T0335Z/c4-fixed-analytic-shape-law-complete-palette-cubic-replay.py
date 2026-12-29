#!/usr/bin/env python3
"""Exact cubic-palette controls for fixed nonconcave analytic laws, plus root-budget tests."""
from fractions import Fraction as F
from itertools import product
from random import Random
from math import prod,lcm
rng=Random(20261229);Z=F(0);O=F(1)

def unit(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
U=[unit(F(j,200)) for j in [1,2,3]]
def point(j,t):return tuple((1+t)*x for x in U[j])
def det(P):
    A,B,C=P
    return (B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])
def mulpoly(a,b):
    c=[Z]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return c
def coeff(P):
    a=[O]
    for i,j in [(0,1),(0,2),(1,2)]:
        x=P[i][0]-P[j][0];y=P[i][1]-P[j][1]
        a=mulpoly(a,[y*y,x*x])
    D=det(P);assert D!=0
    return a,4*D*D

def makepoly(P,W):
    a,b=coeff(P)
    return a,b,W
def poly_sign(poly,t):
    a,D,W=poly
    val=sum(c*t**i for i,c in enumerate(a))-D*t*W(t)
    return (val>0)-(val<0)
def root_bisect(poly,a,b,eps):
    sa=poly_sign(poly,a);sb=poly_sign(poly,b)
    if sa==0:return a,a
    if sb==0:return b,b
    assert sa*sb==-1
    while b-a>eps:
        m=(a+b)/2;s=poly_sign(poly,m)
        if s==0:return m,m
        if s==sa:a=m
        else:b=m
    return a,b
def roots(poly,eps,domain):
    m=1+F(1,1024);assert poly_sign(poly,m)<0
    a=F(1,2);b=F(2)
    if domain is None:
        while poly_sign(poly,a)<=0:a/=2
        while poly_sign(poly,b)<=0:b*=2
    else:a,b=domain
    assert a<m<b and poly_sign(poly,a)>0 and poly_sign(poly,b)!=0
    rr=[root_bisect(poly,a,m,eps)]
    if poly_sign(poly,b)>0:rr.append(root_bisect(poly,m,b,eps))
    return rr

# Exact outward interval arithmetic in physical gap coordinates.
def add(a,b):return a[0]+b[0],a[1]+b[1]
def neg(a):return -a[1],-a[0]
def sub(a,b):return add(a,neg(b))
def mul(a,b):return min(x*y for x in a for y in b),max(x*y for x in a for y in b)
def sc(a,c):return mul(a,(c,c))
def sq(a):
    l,h=a;return (Z if l<=0<=h else min(l*l,h*h),max(l*l,h*h))
def valI(P,t,W):
    r=t
    A=(O,O)
    for i,j in [(0,1),(0,2),(1,2)]:
        X=sub(P[i][0],P[j][0]);Y=sub(P[i][1],P[j][1])
        A=mul(A,add(sc(sq(X),r),sq(Y)))
    D=sub(mul(sub(P[1][0],P[0][0]),sub(P[2][1],P[0][1])),
          mul(sub(P[1][1],P[0][1]),sub(P[2][0],P[0][0])))
    return sub(A,sc(sq(D),4*t*W(t)))
def intervalP(tup,T,tau):
    P=[]
    for j,k in enumerate(tup):
        P.append([sc((1+T[j][k]-tau,1+T[j][k]+tau),v) for v in U[j]])
    return P
def sgnI(I):return 1 if I[0]>0 else (-1 if I[1]<0 else 0)
def eval0(P,t,W):
    A,D=coeff(P);r=t
    return sum(c*r**i for i,c in enumerate(A))-D*t*W(t)

def center(P,r):
    x0,y0=P[0];x1,y1=P[1];x2,y2=P[2]
    a=2*r*(x1-x0);b=2*(y1-y0);c=2*r*(x2-x0);d=2*(y2-y0)
    R=r*(x1*x1-x0*x0)+y1*y1-y0*y0
    S=r*(x2*x2-x0*x0)+y2*y2-y0*y0
    D=a*d-b*c;assert D
    return (R*d-b*S)/D,(a*S-R*c)/D
def phys(P,r,W,h,v):
    x,y=P;return r*(x-h)**2+(y-v)**2-W

def coeffI(P):
    A=[(O,O)]
    for i,j in [(0,1),(0,2),(1,2)]:
        dx=sq(sub(P[i][0],P[j][0]));dy=sq(sub(P[i][1],P[j][1]))
        C=[(Z,Z)]*(len(A)+1)
        for k,v in enumerate(A):
            C[k]=add(C[k],mul(v,dy));C[k+1]=add(C[k+1],mul(v,dx))
        A=C
    return A
def run(W,domain,m,width):
    expected=2 if domain is None else 1
    delta=F(1,2**50);choices=16*m**6
    combos=list(product(range(m),repeat=3))
    for _ in range(8):
        T=[[delta*(F(k,m)+F(rng.randrange(1,choices),choices*m*2)) for k in range(m)] for j in range(3)]
        P={I:[point(j,T[j][k]) for j,k in enumerate(I)] for I in combos}
        polys={I:makepoly(P[I],W) for I in combos}
        for bits in [60,100,160,240]:
            rr=[]
            for I in combos:
                v=roots(polys[I],F(1,2**bits),domain);assert len(v)==expected
                rr += [(a,b,I) for a,b in v]
            rr.sort()
            if all(a[1]<b[0] for a,b in zip(rr,rr[1:])):break
        else:continue
        break
    else:raise AssertionError("failed generic shared-root avoidance")
    gap=min(b[0]-a[1] for a,b in zip(rr,rr[1:]))
    gap=min(gap,rr[0][0],F(1,16))
    windows={I:[] for I in combos}
    for a,b,I in rr:
        lo=a-gap/16;hi=b+gap/16
        sl=sgnI((eval0(P[I],lo,W),)*2);sh=sgnI((eval0(P[I],hi,W),)*2)
        assert sl*sh==-1
        windows[I].append((lo,hi,sl,sh))
    for B in range(60,500,16):
        tau=F(1,2**B)
        if any(T[j][k+1]-T[j][k]<=2*tau for j in range(3) for k in range(m-1)):continue
        good=True
        for I in combos:
            X=intervalP(I,T,tau)
            for lo,hi,sl,sh in windows[I]:
                if sgnI(valI(X,lo,W))!=sl or sgnI(valI(X,hi,W))!=sh:
                    good=False;break
            if not good:break
        if good:break
    else:raise AssertionError("uniform gap interval certificate failed")
    for I in combos:
        C=coeffI(intervalP(I,T,tau));rmax=domain[1]
        assert -C[0][0]/(rmax*rmax)+C[2][1]+2*rmax*C[3][1]<0
    stock=[point(j,T[j][k]+dt) for j in range(3) for k in range(m) for dt in [-tau,tau]]
    signs=true=0
    for I in combos:
        # Near-r=1 witness, solve exact interval then take arbitrarily close rational z.
        a,b=min(roots(polys[I],F(1,2**(B+120)),domain),key=lambda r:abs((r[0]+r[1])/2-1))
        w=(a+b)/2;r=w;WW=W(w)
        assert 1/(1+width)**2<r<(1+width)**2
        h,v=center(P[I],r)
        assert any(lo<w<hi for lo,hi,l,s in windows[I])
        for j,k,dt in product(range(3),range(m),[-1,1]):
            q=point(j,T[j][k]+dt*tau)
            goal=k<I[j] or (k==I[j] and dt<0)
            val=phys(q,r,WW,h,v)
            assert val!=0 and (val<0)==goal
            signs+=1;true+=goal
    Bstock=max(max(abs(x.numerator).bit_length(),x.denominator.bit_length()) for p in stock for x in p)
    return len(combos),len(rr),2*len(rr),signs,true,Bstock,B

def W1(r):return (1+r*r)/2
def W2(r):return (2+r*r*r)/3
def W3(r):return (3+r**4)/4
tot=[0]*7
for tag,W,m,win in [('quadratic analytic',W1,4,F(1,65536)),
                     ('cubic analytic',W2,3,F(1,64)),
                     ('quartic analytic',W3,3,F(1,65536))]:
    v=run(W,(F(3,4),F(5,4)),m,win)
    print(tag,"controls",v)
    tot=[a+b for a,b in zip(tot[:5],v[:5])]+[max(tot[5],v[5]),max(tot[6],v[6])]
print("TOTAL cubic gap controls",tot)
# Analytic-polynomial event root budget test in a fixed compact interval.
import sympy as sp
from itertools import combinations
x=sp.symbols('x');L=sp.Rational(1,4);H=sp.Rational(2)
def sf(q):return sp.Rational(q.numerator,q.denominator)
def rootcount(poly):
    f=sp.Poly(poly,x,domain='QQ')
    if f.is_zero:return None
    return f.sqf_part().count_roots(L,H)
tot=[0,0,0]
R=[F(j+3,8) for j in range(7)]
Wosc=x+1+sp.Rational(1,2**20)*prod(x-sf(r) for r in R)
for W in [Wosc,(1+x*x)/2,(3+x**4)/4]:
    # Positive W (oscillating term bounded by 2^7 / 2^20); fixed coefficients.
    P=[(Z,Z),(F(2),Z),(Z,F(2)),(F(2),F(2)),(F(1,2),F(1,3)),(F(-1,4),F(4,3))]
    k2=rootcount(sp.diff(W,x,2));k4=rootcount(sp.diff(x*W,x,4))
    B2=1 if k2 is None else 2+k2;B3=3 if k4 is None else 4+k4
    pair=tri=0
    for a,b in combinations(P,2):
        dx=a[0]-b[0];dy=a[1]-b[1]
        k=rootcount(sf(dx*dx)*x+sf(dy*dy)-4*W)
        if k is not None:assert k<=B2;pair+=k
    for T in combinations(P,3):
        if not det(T):continue
        A,D=coeff(T);k=rootcount(sum(sf(c)*x**i for i,c in enumerate(A))-sf(D)*x*W)
        if k is not None:assert k<=B3;tri+=k
    tot[0]+=pair;tot[1]+=tri
    print("analytic polynomial degree",sp.degree(W,x),"derivative root budgets",B2,B3,"all roots",pair,tri)
# Exact designed isolated simultaneous pair tangencies/triple concurrence.
for r in R:
    W=F(Wosc.subs(x,sf(r)))
    assert W==r+1
    for q in [(Z,Z),(F(2),Z),(Z,F(2)),(F(2),F(2))]:
        assert phys(q,r,W,O,O)==0;tot[2]+=1
assert rootcount(4*x+4-4*Wosc)==len(R)
print("TOTAL exact pair/triple roots, designed concurrence signs",tot)
