#!/usr/bin/env python3
"""C4 joint near-equal shape limit: exact Sturm and caustic-region controls."""
from fractions import Fraction as Q
from math import isqrt
from itertools import product
def trim(a):
    a=list(a)
    while a and not a[-1]:a.pop()
    return a
def add(a,b):
    return trim([(a[i] if i<len(a) else 0)+(b[i] if i<len(b) else 0) for i in range(max(len(a),len(b)))])
def scal(a,s):
    return trim([x*s for x in a])
def mul(a,b):
    c=[Q(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return trim(c)
def deriv(a):return trim([i*a[i] for i in range(1,len(a))])
def remainder(a,b):
    a=list(a)
    while a and len(a)>=len(b):
        m=len(a)-len(b);f=a[-1]/b[-1]
        for i,x in enumerate(b):a[i+m]-=f*x
        a=trim(a)
    return a
def sgn(x):return (x>0)-(x<0)
def variation(xs):return sum(a!=b for a,b in zip(xs,xs[1:]))
def roots(p):
    p=trim(list(map(Q,p)))
    if len(p)!=5:return None
    st=[p,deriv(p)]
    while r:=remainder(st[-2],st[-1]):st.append(scal(r,-1))
    if len(st[-1])!=1:return None
    plus=[sgn(x[-1]) for x in st]
    minus=[sgn(x[-1])*(-1)**(len(x)-1) for x in st]
    return variation(minus)-variation(plus)
def limitpoly(b,g,X,Y):
    return [b+g-X,-2*Y,2*(b-g),-2*Y,b+g+X]
def actualpoly(b,g,X,Y,d):
    B=1+b*d if b else 1+d*d
    A=1+(b+g)*d
    D=[Q(1),0,1];C=[Q(1),0,-1];S=[Q(0),2]
    u=add(C,scal(D,d*X));v=add(S,scal(D,d*Y))
    return add(add(scal(mul(u,u),B*B),scal(mul(v,v),A*A)),scal(mul(D,D),-A*A*B*B))
def rt(x,S=10**30):
    n=isqrt(x.numerator*S*S//x.denominator)
    return Q(n,S),Q(n+1,S)
def xx(b,g,c):return c*(b+2*g-g*c*c)
def bisect_c(b,g,X,l,h,incr):
    assert (xx(b,g,l)<=X<=xx(b,g,h)) if incr else (xx(b,g,h)<=X<=xx(b,g,l))
    for _ in range(90):
        m=(l+h)/2;a=xx(b,g,m)
        if a==X:return m,m
        if (a<X)==incr:l=m
        else:h=m
    return l,h
def ym2(b,g,c):
    l,h=c;L,H=l*l,h*h
    assert 0<=L<=H<=1
    return (1-H)*max(0,g*L-b)**2,(1-L)*max(0,g*H-b)**2
def region4(b,g,X,Y):
    X=abs(X);Y2=Y*Y
    base2=4*b*g; top2=Q(4,27)*(b+2*g)**3/g
    if X*X<base2 or X*X>top2:return False
    if X*X==base2 or X*X==top2:return None
    l,h=rt((b+2*g)/(3*g))
    e=ym2(b,g,bisect_c(b,g,X,Q(0),l,True))
    if Y2>e[1]:return False
    if not Y2<e[0]:return None
    if X<b+g:return True
    if X==b+g:return True if Y2>0 else None
    e=ym2(b,g,bisect_c(b,g,X,h,Q(1),False))
    if Y2>e[1]:return True
    if Y2<e[0]:return False
    return None

def cbrt(x,S=10**30):
    m=x.numerator*S**3//x.denominator
    l,h=0,1
    while h**3<=m:h*=2
    while l+1<h:
        mid=(l+h)//2
        if mid**3<=m:l=mid
        else:h=mid
    assert Q(l,S)**3<=x<Q(l+1,S)**3
    return Q(l,S),Q(l+1,S)
def qx(A,B,c,X):
    h2=B*B+(A*A-B*B)*c*c
    return sgn(A**4*c*c-(X+c)**2*h2)
def inverse_x(A,B,X,l,h,incr):
    assert ((qx(A,B,l,X)<=0<=qx(A,B,h,X)) if incr else (qx(A,B,h,X)<=0<=qx(A,B,l,X)))
    for _ in range(85):
        m=(l+h)/2;a=qx(A,B,m,X)
        if a==0:return m,m
        if (a<0)==incr:l=m
        else:h=m
    return l,h
def abs_y2(A,B,c):
    l,h=c;C,D=l*l,h*h
    h1=rt(B*B+(A*A-B*B)*C)[0]
    h2=rt(B*B+(A*A-B*B)*D)[1]
    g0=max(0,1-B*B/h1);g1=max(0,1-B*B/h2)
    return (1-D)*g0*g0,(1-C)*g1*g1
def true_cusp_caps(A,B):
    hc0,hc1=cbrt(A*A*B*B)
    l=rt((hc0**2-B*B)/(A*A-B*B))[0]
    h=rt((hc1**2-B*B)/(A*A-B*B))[1]
    assert 0<l<h<1
    return l,h,(A*A/hc1-1)*l,(A*A/hc0-1)*h
def exact_region4(A,B,X,Y,cap):
    X=abs(X);Y2=Y*Y
    base2=(B*B-1)*(A*A/(B*B)-1)
    l,h,top0,top1=cap
    if X*X<base2 or X>top1:return False
    if X*X==base2 or X>=top0:return None
    e=abs_y2(A,B,inverse_x(A,B,X,Q(0),l,True))
    if Y2>e[1]:return False
    if not Y2<e[0]:return None
    if X<A-1:return True
    if X==A-1:return True if Y2>0 else None
    e=abs_y2(A,B,inverse_x(A,B,X,h,Q(1),False))
    if Y2>e[1]:return True
    if Y2<e[0]:return False
    return None
def conicpoly(A,B,X,Y):
    D=[Q(1),0,1];C=[Q(1),0,-1];S=[Q(0),2]
    u=add(C,scal(D,X));v=add(S,scal(D,Y))
    return add(add(scal(mul(u,u),B*B),scal(mul(v,v),A*A)),scal(mul(D,D),-A*A*B*B))
def controls():
    A_B=[(Q(8,5),Q(6,5)),(Q(5),Q(2)),(Q(10),Q(2)),(Q(11),Q(3)),(Q(2),Q(1)),(Q(20),Q(1)),(Q(30),Q(4)),(Q(401,100),Q(2))]
    count={};n=0;skip=0;mid=0
    for A,B in A_B:
        assert A>B*B>=1
        cap=true_cusp_caps(A,B)
        Dmin2=(B*B-1)*(A*A/(B*B)-1)
        d0,d1=rt(Dmin2)
        assert d1<A-1
        for f in (Q(1,10),Q(1,2),Q(9,10)):
            X=d1+f*(A-1-d1)
            assert exact_region4(A,B,X,Q(0),cap) is True
            assert roots(conicpoly(A,B,X,Q(0)))==4
            mid+=1
        for i,j in product(range(1,51),range(-20,21)):
            X=Q(i,50)*(A+2)+Q(1,1703);Y=Q(j,20)*(B+2)+Q(1,1907)
            r=roots(conicpoly(A,B,X,Y))
            v=exact_region4(A,B,X,Y,cap)
            if r is None or v is None:skip+=1;continue
            assert r in (0,2,4) and (r==4)==v,(A,B,X,Y,r,v)
            count[r]=count.get(r,0)+1;n+=1
    print("actual general nested caustic/Sturm controls",n,count,"uncertain boundary",skip)
    print("exact narrow horizontal witnesses",mid)
def uniform_cusp_controls():
    # Independent exact signed area calculation for the normalized caustic.
    U=[Q(0),0,1,0,Q(-3,2)];V=[Q(0),-2,0,2]
    det=add(mul(U,deriv(V)),scal(mul(V,deriv(U)),-1))
    area=-sum((v/Q(i+1) for i,v in enumerate(det) if i%2==0),Q(0))
    assert area==Q(32,105)
    print("normalized signed loop area",area)
    # Rational enclosures of full nonlinear caustic coordinates, directly
    # measuring convergence in three different simultaneous degeneracies.
    cnt=0
    for B in (Q(2),Q(101,100),Q(10000001,10000000)):
        J=1-1/(B*B)
        for scale in (Q(1,10**4),Q(1,10**6)):
            e=J*scale;k=1+e;A=B*B*k;L=k*k-1/(B*B);D0=A-1
            q=k*k-1
            for z in (Q(-1),Q(-3,4),Q(-1,2),Q(0),Q(1,3),Q(3,4),Q(1)):
                slo,shi=rt(q/L)
                Hlo,Hhi=rt(k*k-q*z*z)
                clo,chi=rt(1-z*z*q/L)
                # x normalized by e²/J. y normalized by sqrt(2J)/e^(3/2)
                xlo=(B*B*k*k/Hhi-1)*clo
                xhi=(B*B*k*k/Hlo-1)*chi
                xl,xh=(xlo-D0)*J/(e*e),(xhi-D0)*J/(e*e)
                X=z*z-Q(3,2)*z**4
                assert X-Q(1,1000)<xl<=xh<X+Q(1,1000),(B,e,z,xl,xh,X)
                # Instead compare y normalized by squaring to remove radicals, and sign exactly.
                # y²*(2J)/e³ = (q/L)*z²*(1/H-1)² * (2J)/e³.
                yl=(q/L)*z*z*(max(0,1-1/Hlo))**2*2*J/e**3
                yh=(q/L)*z*z*(max(0,1-1/Hhi))**2*2*J/e**3
                Y=2*(z**3-z)
                assert Y*Y-Q(1,200)<yl<=yh<Y*Y+Q(1,200),(B,e,z,yl,yh,Y)
                if z and abs(z)<1:assert Hlo>1 and sgn(Y)==-sgn(z)
                cnt+=1
    print("joint small-excess caustic coordinate controls",cnt,"uniform normalized tolerances")
if __name__=="__main__":controls();uniform_cusp_controls()
