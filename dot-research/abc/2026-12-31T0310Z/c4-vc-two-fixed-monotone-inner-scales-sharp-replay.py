#!/usr/bin/env python3
"""Both strict VC shattering witnesses for two fixed monotone inner affine-law shapes."""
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
    assert 0<r<1 and W>=1 and r*W<1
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
    x1,x2=[bisect(f,F(-1),x0),bisect(f,x0,O)]
    y1,y2=[sqrtmid(1-x*x) for x in (x1,x2)]
    assert x1<0 and x2<h and y1>0 and y2>0
    S=[(x2,y2),(x1,y1),(x1,-y1),(x2,-y2)]
    # Fixed E2 normalized circle points ordered from upper-left to lower-left.
    ax=sqrtmid(W/r);by=sqrtmid(W)
    N=[((x-h)/ax,y/by) for x,y in S]
    def unit(v):
        mag=sqrtmid(dot(v,v));return tuple(q/mag for q in v)
    def mid(u,v):return unit(tuple(a+b for a,b in zip(u,v)))
    # Each cut is inside the left halfcircle; all interval hull angles < pi.
    cuts=[mid((Z,O),N[0])]+[mid(N[i],N[i+1]) for i in range(3)]+[mid(N[3],(Z,-O))]
    base={(1,1,1,1):(r,W,h+3*ax,Z)}
    for i in range(4):
        for j in range(i,4):
            L,R=cuts[i],cuts[j+1];n=tuple(a+b for a,b in zip(L,R));c0=(dot(n,L)+dot(n,R))/2
            assert c0>0
            d=2*c0/dot(n,n)
            E=(r,W,h+ax*d*n[0],by*d*n[1])
            pat=tuple(-1 if i<=k<=j else 1 for k in range(4))
            assert signbank(S,E)==pat
            base[pat]=E
    assert len(base)==11
    # Solve independent physical stock shifts, and direction witnesses for the five missing labels.
    alpha=[-2*r*(x-h) for x,y in S];m=[-2*y/z for (x,y),z in zip(S,alpha)]
    assert all(z>0 for z in alpha) and all(m[i]<m[i+1] for i in range(3))
    slope=-3/(m[3]-m[2]);intercept=2-slope*m[2]
    B=max(F(2),intercept+slope*m[1])+1
    off1=[Z,-O,O,-O];off2=[Z,B,O,Z]
    V=[solve([grad(q,E1),grad(q,E2)],[off1[i],alpha[i]*off2[i]]) for i,q in enumerate(S)]
    local={}
    def pat(I):return tuple(-1 if i in I else 1 for i in range(4))
    for I,c,d in [([0,3],F(1,2),Z),([0,2],intercept,slope),([0,2,3],F(2),Z)]:
        ps=pat(I)
        assert tuple(sgn(off2[i]-c-d*m[i]) for i in range(4))==ps
        local[ps]=(2,-c,-d)
    G=[tuple(-v for v in grad(q,E1)) for q in S]
    d=tuple(v/dot(G[0],G[0]) for v in G[0])
    tau=1/(2*(1+max(abs(dot(g,d)) for g in G)))
    for sign,I in [(1,[1,3]),(-1,[0,1,3])]:
        ps=pat(I);hh,vv=[sign*tau*x for x in d]
        assert tuple(sgn(off1[i]+dot(G[i],(hh,vv))) for i in range(4))==ps
        local[ps]=(1,hh,vv)
    assert len(local)==5 and not(set(base)&set(local))
    for k in range(12,248,8):
        eps=F(1,1<<k)
        X=[tuple(x+eps*v for x,v in zip(q,d)) for q,d in zip(S,V)]
        E=base.copy()
        for ps,(which,dh,dv) in local.items():
            rr,ww,hh,vv=E1 if which==1 else E2
            E[ps]=(rr,ww,hh+eps*dh,vv+eps*dv)
        if all(signbank(X,e)==ps for ps,e in E.items()):break
    else:raise AssertionError("primal fixed monotone")
    assert len(E)==16
    for ps,e in E.items():
        rr,ww,hh,vv=e
        assert tuple(sgn(evalE(q[::-1],(1/rr,ww/rr,vv,hh))) for q in X)==ps
    # Dual: original two crossings and two fixed translations far enough to set all offset-sign pairs.
    c=(x1+min(x2,Z))/2
    U=[E1,(O,O,2*c,Z),E2,(r,W,h,min(y1,y2))]
    C=[(sgn(evalE(q,U[1])),sgn(evalE(q,U[3]))) for q in S]
    assert len(set(C))==4 and all(0 not in p for p in C)
    dirs={}
    for ps in product([-1,1],repeat=4):
        i=C.index((ps[1],ps[3]))
        d=solve([grad(S[i],E1),grad(S[i],E2)],[F(ps[0]),F(ps[2])])
        dirs[ps]=(i,d)
    for j in range(8,248,8):
        eps=F(1,1<<j)
        Y={ps:tuple(a+eps*b for a,b in zip(S[i],d)) for ps,(i,d) in dirs.items()}
        if all(tuple(sgn(evalE(q,e)) for e in U)==ps for ps,q in Y.items()):break
    else:raise AssertionError("dual fixed monotone")
    for ps,q in Y.items():
        assert tuple(sgn(evalE(q[::-1],(1/rr,ww/rr,vv,hh))) for rr,ww,hh,vv in U)==ps
    return 128,128,bits(X),bits(Y.values()),k,j

tot=[0,0];cases=0
for lam in [F(1),F(3,2),F(2),F(5,2),F(29,10)]:
    for t in [F(9,10),F(65535,65536)]:
        q=run(lam,t);print("fixed monotone lambda",lam,"t",t,"primal signs, dual signs incl reflection, primalbits, dualbits, steps",q)
        cases+=1;tot[0]+=q[0];tot[1]+=q[1]
print("TOTAL",cases,"two fixed-scale shape pairs, incl reflection, strict signs",tot)
