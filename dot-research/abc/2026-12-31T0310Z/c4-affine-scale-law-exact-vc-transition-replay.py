#!/usr/bin/env python3
"""Strict true shattering witnesses for the affine scale-law VC transition. stdlib."""
from fractions import Fraction as F
from math import isqrt
from itertools import product
Z=F(0);O=F(1)

def sqrt_bounds(x,bits=280):
    assert x>=0
    d=1<<bits
    k=isqrt(x.numerator*d*d//x.denominator)
    return F(k,d),F(k+1,d)
def sqrtmid(x,bits=280):
    a,b=sqrt_bounds(x,bits);return (a+b)/2
def solve(A,b):
    M=[list(a)+[t] for a,t in zip(A,b)];n=len(M)
    for i in range(n):
        j=next(j for j in range(i,n) if M[j][i])
        M[i],M[j]=M[j],M[i]
        d=M[i][i];M[i]=[v/d for v in M[i]]
        for j in range(n):
            if j==i:continue
            d=M[j][i]
            M[j]=[a-d*c for a,c in zip(M[j],M[i])]
    return [row[-1] for row in M]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sgn(x):return (x>0)-(x<0)
def bisect(fun,a,b,bits=280):
    assert fun(a)*fun(b)<0
    sa=sgn(fun(a))
    while b-a>F(1,1<<bits):
        m=(a+b)/2;sm=sgn(fun(m))
        if sm==0:return m
        if sm==sa:a=m
        else:b=m
    return (a+b)/2
def evalE(q,E):
    x,y=q;r,w,h,v=E
    return r*(x-h)**2+(y-v)**2-w
def grad(q,E):
    x,y=q;r,w,h,v=E
    return (2*r*(x-h),2*(y-v))
def signbank(P,E):
    return tuple(sgn(evalE(q,E)) for q in P)
def bits(P):
    return max(max(abs(q.numerator).bit_length(),q.denominator.bit_length()) for p in P for q in p)
def run(lam,t):
    p=(1-lam)/2;P,Q=p.numerator,p.denominator
    r=t**Q;W=t**P
    assert 0<r<1 and r*W<1
    if W<1:h=Z
    else:
        H=(1-r)*(W-1)/r
        h=None
        for b in range(8,281,8):
            _,u=sqrt_bounds(H,b)
            if u*u>H and u<(1-r)/r and r*(1+u)**2<W:
                h=u;break
        assert h is not None
    E1=(O,O,Z,Z);E2=(r,W,h,Z)
    f=lambda x:(r-1)*x*x-2*r*h*x+r*h*h-W+1
    x0=-r*h/(1-r)
    assert -1<x0<1 and f(x0)>0>max(f(F(-1)),f(O))
    xs=[bisect(f,F(-1),x0),bisect(f,x0,O)]
    ys=[sqrtmid(1-x*x) for x in xs]
    S=[(x,s*y) for x,y in zip(xs,ys) for s in [1,-1]]
    w=(O,-O,-ys[0]/ys[1],ys[0]/ys[1])
    J=[(Q*x*x-P,-2*x,-2*y) for x,y in S]
    assert all(sum(wi*Ji[k] for wi,Ji in zip(w,J))==0 for k in range(3))
    missing=tuple(sgn(wi) for wi in w);opp=tuple(-s for s in missing)
    dirs={}
    for pat in product([-1,1],repeat=4):
        if pat in (missing,opp):continue
        positive=sum(wi*si>0 for wi,si in zip(w,pat))
        negative=4-positive
        goal=[F(si,positive if wi*si>0 else negative)/abs(wi) for wi,si in zip(w,pat)]
        assert dot(w,goal)==0
        d=solve(J[:3],goal[:3])
        assert dot(J[3],d)==goal[3]
        dirs[pat]=d
    witnesses={}
    base=None
    for b in range(8,240,8):
        eps=F(1,1<<b);ws={}
        for pat,(dz,dh,dv) in dirs.items():
            z=1+eps*dz
            if not (t<z<1+(1-t)):break
            E=(z**Q,z**P,eps*dh,eps*dv)
            if signbank(S,E)!=pat:break
            ws[pat]=E
        if len(ws)==14:
            witnesses=ws;base=b;break
    assert len(witnesses)==14
    V=[]
    for q,si in zip(S,missing):
        v=solve([grad(q,E1),grad(q,E2)],[F(si),F(-si)])
        V.append(v)
    witnesses[missing]=E1;witnesses[opp]=E2
    for b in range(base+16,260,8):
        eps=F(1,1<<b)
        stock=[tuple(x+eps*y for x,y in zip(q,v)) for q,v in zip(S,V)]
        if all(signbank(stock,E)==pat for pat,E in witnesses.items()):
            break
    else:raise AssertionError("failed actual four-point strict signs")
    assert len(set(stock))==4 and len(witnesses)==16
    # Independent physical verification in both lambda and -lambda via axis exchange.
    checks=0
    for pat,E in witnesses.items():
        r,W,h,v=E
        assert all(sgn(evalE(q,E))==si for q,si in zip(stock,pat))
        alt=(1/r,W/r,v,h)
        assert all(evalE((y,x),alt)==evalE((x,y),E)/r for x,y in stock)
        assert all(sgn(evalE((y,x),alt))==si for (x,y),si in zip(stock,pat))
        checks+=8
    return (16,checks,bits(stock),base,b)

tot=0;cases=0
for lam in [F(0),F(1,2),F(1),F(3,2),F(2),F(5,2),F(29,10)]:
    for t in [F(9,10),F(65535,65536)]:
        q=run(lam,t);print("lambda",lam,"t",t,"all traces, signed incidences incl reflected, stockbits, localstepbits, displacementbits",q)
        tot+=q[1];cases+=1
# Fixed-shape lower 3, checked by directly translated unit disks.
d=F(1,64);P=[(Z,Z),(d,Z),(Z,d)]
U=[((-1,-1,-1),(Z,Z)),((1,1,1),(F(3),Z))]
for pat,n,b in [((-1,1,1),(-F(3,5),-F(4,5)),-d/4),
   ((1,-1,1),(O,Z),d/2),((1,1,-1),(Z,O),d/2),
   ((1,-1,-1),(F(3,5),F(4,5)),d/4),
   ((-1,-1,1),(Z,-O),-d/2),((-1,1,-1),(-O,Z),-d/2)]:
    assert dot(n,n)==1;U.append((pat,tuple((1+b)*x for x in n)))
for pat,(h,v) in U:assert signbank(P,(O,O,h,v))==pat
assert len(set(pat for pat,E in U))==8
print("TOTAL",cases,"four-point stocks (plus their reflections),",tot,"strict actual signs;",len(U)*len(P),"strict fixed-shape signs.")
