#!/usr/bin/env python3
"""C4 near-threshold cusp controls: independent rational sign and exact polynomial checks."""
from fractions import Fraction as Q
from math import isqrt
from itertools import product

def sqrt_bounds(x,S=10**60):
    assert x>=0
    n=isqrt(x.numerator*S*S//x.denominator)
    assert Q(n,S)**2 <=x<Q(n+1,S)**2
    return Q(n,S),Q(n+1,S)
def cbrt_bounds(x,S=10**60):
    assert x>=0
    m=x.numerator*S**3//x.denominator
    hi=1
    while hi**3<=m: hi*=2
    lo=hi//2
    while lo+1<hi:
        mid=(lo+hi)//2
        if mid**3<=m:lo=mid
        else:hi=mid
    assert Q(lo,S)**3<=x<Q(lo+1,S)**3
    return Q(lo,S),Q(lo+1,S)
def sgn(x):
    return (x>0)-(x<0)
def quadrant_four(A,B,d):
    # Substitute y²=1-x² into the larger ellipse.
    a,b,c=B*B-A*A,-2*B*B*d,B*B*d*d+A*A*(1-B*B)
    assert a<0
    discr=b*b-4*a*c
    if discr<=0:return 0
    vertex=-b/(2*a)
    l,r=a-b+c,a+b+c
    if -1<vertex<1:
        return 2*((l<0)+(r<0))
    if vertex<=-1:
        return 2*(l>0 and r<0)
    return 2*(l<0 and r>0)
def check_one_axis():
    checks=0; split_branch=0
    for B in (Q(11,10),Q(3,2),Q(5,2),Q(10)):
        for k in (Q(101,100),Q(5,4),Q(2),Q(5)):
            A=B*B*k
            D2=(B*B-1)*(A*A/(B*B)-1)
            l,h=sqrt_bounds(D2)
            assert h<A-1
            db_l,db_h=sqrt_bounds(A*A*(1-1/(B*B)))
            ds=[Q(0),l/2,(h+A-1)/2,A-1,A-Q(1,2),A+1,A+2]
            if db_h<A-1:
                ds.append((db_h+A-1)/2);split_branch+=1
            if h<db_l:
                ds.append((h+min(db_l,A-1))/2)
            for d in ds:
                want=D2<d*d and d<A-1
                assert (quadrant_four(A,B,d)==4)==want,(A,B,d,want)
                checks+=1
    print("independent intersection quadratic controls",checks,"crossing the apex branch windows",split_branch)
def qpoly(t,u,v):
    return t**4/2-t*t-v*t+u
def positive_profiles():
    ts=[Q(i,20) for i in range(-40,41)]
    for u,v in product((Q(i,40) for i in range(-10,41)),(Q(i,20) for i in range(-15,16))):
        runs=[]
        for t in ts:
            q=qpoly(t,u,v)
            if q==0:continue
            if not runs or sgn(q)!=sgn(runs[-1][1]):
                runs.append((t,q))
            elif abs(q)>abs(runs[-1][1]):
                runs[-1]=(t,q)
        if len(runs)==5 and [sgn(q) for _,q in runs]==[1,-1,1,-1,1] and min(abs(q) for _,q in runs)>=Q(1,100):
            yield u,v,runs
def check_cusp():
    profiles=list(positive_profiles())
    cnt=0; neg=0; apr=0; clearance=None
    for B,delta in product((Q(5,3),Q(13,5),Q(1001,1000)),(Q(1,1000),Q(1,10000))):
        J=1-1/(B*B); eps=J*delta*delta/2; k=1+eps;A=B*B*k
        # Exact Yc² enclosure using cube-root(k²)=k^(2/3).
        l,h=cbrt_bounds(k*k)
        L=k*k-1/(B*B)
        yc2_l=(l-1)**3/L;yc2_h=(h-1)**3/L
        assert yc2_l>0
        # With y=delta*t, Y=(J*delta³/4)*v, X=A-1-(J*delta⁴/4)*u.
        # Hence scaled critical halfwidth approaches 4/(3*sqrt(3)).
        Yunit=J*delta**3/4;Xunit=J*delta**4/4
        for v in (Q(0),Q(1,2),Q(7,10)):
            assert (Yunit*v)**2<yc2_l
        for v in (Q(4,5),Q(1),Q(2),-Q(4,5)):
            assert (Yunit*v)**2>yc2_h;neg+=1
        vc2_l,vc2_h=yc2_l/Yunit**2,yc2_h/Yunit**2
        assert Q(16,27)-Q(1,10000)<vc2_l<=vc2_h<Q(16,27)+Q(1,10000);apr+=1
        for u,v,runs in profiles:
            X=A-1-Xunit*u;Y=Yunit*v
            assert Y*Y<yc2_l
            local=[]
            for t,q in runs:
                y=delta*t
                l1,h1=sqrt_bounds(1-y*y/(B*B))
                l2,h2=sqrt_bounds(1-(y-Y)**2)
                lo=A*l1-X-h2;hi=A*h1-X-l2
                assert (lo>0 if q>0 else hi<0),(B,delta,u,v,t,q,lo,hi)
                margin=(lo if q>0 else -hi)/Xunit
                if clearance is None or margin<clearance:clearance=margin
                local.append(margin)
                cnt+=1
    assert clearance>Q(1,200)
    print("quartic profiles",len(profiles),"actual 4-cross translations",len(profiles)*6,"signed arc samples",cnt,"scaled clearance > 1/200")
    print("vertical impossible controls",neg,"critical halfwidth squared convergence controls",apr)
def symbolic_control():
    # Area by exact antiderivative of h*dv/dt.
    def F(t):return Q(9,5)*t**5-Q(2,3)*t**3-Q(9,7)*t**7
    area=2*(F(-1)-F(0))
    assert area==Q(32,105)
    print("exact normalized quartic area",area)
if __name__=="__main__":
    check_one_axis();check_cusp();symbolic_control()
