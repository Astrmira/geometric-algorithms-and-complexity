#!/usr/bin/env python3
"""Rational exact ellipse-carrier phase windows, physical ellipses, and independent linear feasibility."""
from fractions import Fraction as F
from itertools import combinations,product
from functools import cmp_to_key
from random import Random
rng=Random(20261229)
Z=F(0);O=F(1)

def mul(a,b):return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def conj(a):return (a[0],-a[1])
def cprod(v):
    z=(O,Z)
    for a in v:z=mul(z,a)
    return z
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def lin(a,b,r):return tuple(r*x+y for x,y in zip(a,b))
def half(t):return (O,t)
def unit(a):
    x,y=a;d=x*x+y*y;return ((x*x-y*y)/d,2*x*y/d)
def epoint(p,q,u):return (p[0]*u[0]+q[0]*u[1],p[1]*u[0]+q[1]*u[1])
def vrow(a,b):return ((a*a-b*b)/2,a*b)
def basis(p,q,cut):
    c,s=cut;return epoint(p,q,(c,s)),epoint(p,q,(-s,c))
def hdir(u):
    x,y=u
    if y>0:return (1+x,y)
    if y<0:return (-1-x,-y)
    return (O,Z) if x>0 else (Z,O)
def polmul(a,b):
    c=[Z]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return c
def shape(p,q,roots,r):
    pp=[O]
    for a,b in roots:pp=polmul(pp,[-b,a])
    c0,c1,c2,c3,c4=pp
    A=(c0+c4-c2)/8;B=(c1-c3)/8
    C=(c0-c4)/2;D=(c1+c3)/4;E=(c0+c4)/2-A
    V=lin(vrow(p[0],q[0]),vrow(p[1],q[1]),r)
    assert det((A,B),V)==0 and dot((A,B),V)>0
    scale=V[0]/A if A else V[1]/B
    assert scale>0
    C*=scale;D*=scale;E*=scale
    d=det(p,q)
    lx=(C*q[1]-D*p[1])/d;ly=(p[0]*D-q[0]*C)/d
    h=-lx/(2*r);v=-ly/2
    avg=(r*(p[0]**2+q[0]**2)+p[1]**2+q[1]**2)/2
    W=r*h*h+v*v+avg-E;assert W>0
    return r,h,v,W

def phys(P,E,goal):
    r,h,v,W=E
    for (x,y),b in zip(P,goal):
        s=r*(x-h)**2+(y-v)**2-W
        assert s!=0 and (s<0)==b
    return len(P)

def polar(a,b):
    ha=0 if (a[1]>0 or (a[1]==0 and a[0]>=0)) else 1
    hb=0 if (b[1]>0 or (b[1]==0 and b[0]>=0)) else 1
    if ha!=hb:return -1 if ha<hb else 1
    k=det(a,b);return -1 if k>0 else (1 if k<0 else 0)

def allowed(gaps,va,vb):
    lo=cprod([a for a,b in gaps]);hi=cprod([b for a,b in gaps])
    # phase arc ccw of length at most pi. In width=pi, inequalities coincide.
    assert det(lo,hi)>=0
    L=Z;U=None
    for a,b in [(det(lo,va),det(lo,vb)),(det(va,hi),det(vb,hi))]:
        if a>0:L=max(L,-b/a)
        elif a<0:U=-b/a if U is None else min(U,-b/a)
        elif b<=0:return None
    if U is not None and U<=L:return None
    return L,U
def inside(r,I):return I is not None and I[0]<r and (I[1] is None or r<I[1])
def pick(I):return I[0]+1 if I[1] is None else (I[0]+I[1])/2

def roots_at(gaps,V):
    low=Z;high=O
    for step in range(1,513):
        s=(low+high)/2
        hs=[tuple((1-s)*x+s*y for x,y in zip(a,b)) for a,b in gaps]
        z=cprod(hs[:3]);last=mul(V,conj(z))
        a,b=gaps[3]
        if det(a,last)>0 and det(last,b)>0:
            rr=hs[:3]+[last];assert det(cprod(rr),V)==0 and dot(cprod(rr),V)>0
            return rr,step
        d=det(cprod(hs),V)
        assert d!=0
        if d>0:low=s
        else:high=s
    raise AssertionError("rational root recovery exhausted")

def fm(P,goal,r):
    # Strict inequalities ax+by+c < d; exact independent Fourier-Motzkin.
    rows=[]
    for (x,y),b in zip(P,goal):
        s=O if b else -O
        rows.append((s*x,s*y,s,-s*(r*x*x+y*y)))
    for k in range(3):
        po=[z for z in rows if z[0]>0];ne=[z for z in rows if z[0]<0]
        new=[z[1:] for z in rows if z[0]==0]
        for a in po:
            for b in ne:
                new.append(tuple(x/a[0]-y/b[0] for x,y in zip(a[1:],b[1:])))
        rows=set(new)
    return all(z[0]>0 for z in rows)

def general(p,q,U):
    U=sorted(set(U),key=cmp_to_key(polar));n=len(U)
    P=[epoint(p,q,u) for u in U]
    count=feas=checks=signs=steps=0
    for a,b,c,d in combinations(range(n),4):
        for flip in [False,True]:
            goal=[(a<i<=b or c<i<=d)^flip for i in range(n)]
            k=goal.index(False);cut=U[k]
            rel=[mul(u,conj(cut)) for u in U[k:]+U[:k]]
            g=goal[k:]+goal[:k]
            H=[hdir(u) for u in rel]+[(-O,Z)]
            inds=[i for i in range(n) if g[i]!=g[(i+1)%n]]
            gaps=[(H[i],H[i+1]) for i in inds]
            assert len(gaps)==4 and all(det(a,b)>0 for a,b in gaps)
            pp,qq=basis(p,q,cut)
            va=vrow(pp[0],qq[0]);vb=vrow(pp[1],qq[1]);I=allowed(gaps,va,vb)
            count+=1
            for r in [F(1,4),O,F(4)]:
                assert inside(r,I)==fm(P,goal,r);checks+=1
            if I is not None:
                r=pick(I);V=lin(va,vb,r)
                rr,s=roots_at(gaps,V);steps=max(steps,s)
                E=shape(pp,qq,rr,r);signs+=phys(P,E,goal);feas+=1
                assert fm(P,goal,r);checks+=1
    return count,feas,checks,signs,steps

def sidon(m,w):
    p=(F(2),O);q=(F(-1,2),O);M=8*m**4+1
    lab=[j+M*j*j+M*M*j**3+M**3*j**4 for j in range(1,m+1)]
    eps=w/(1000000*lab[-1]**2);tau=eps/1000
    T=[eps*x for x in lab];ts=[x+dt for x in T for dt in [-tau,tau]]
    P=[epoint(p,q,unit(half(t))) for t in ts];n=len(P)
    zfun=lambda roots:O+F(15,8)*((v:=cprod([half(t) for t in roots]))[1]/v[0])
    wins=[];signs=true=heavy=0
    for a,b,c,d in combinations(range(m),4):
        roots=[T[i] for i in [a,b,c,d]]
        l=zfun([x-tau for x in roots]);u=zfun([x+tau for x in roots]);z=zfun(roots)
        assert O<l<z<u<(1+w)**2;wins.append((l,u))
        E=shape(p,q,[half(t) for t in roots],1/z)
        goal=[2*a<i<=2*b or 2*c<i<=2*d for i in range(n)]
        signs+=phys(P,E,goal);true+=sum(goal);heavy+=sum(goal)>=n/2
    wins.sort();assert all(u<l for (_,u),(l,_) in zip(wins,wins[1:]))
    bits=max(max(abs(z.numerator).bit_length(),z.denominator.bit_length()) for pt in P for z in pt)
    return len(wins),heavy,signs,true,bits

tot=[0,0,0,0,0]
for case in range(20):
    p,q=([(F(2),O),(F(-1,2),O)] if case%3==0 else
         ([(F(2),Z),(Z,O)] if case%3==1 else [(F(3),F(2)),(O,F(-2))]))
    ts=rng.sample([F(i,3) for i in range(-13,14)],6)
    U=[unit(half(t)) for t in ts]+([(-O,Z)] if case%4==0 else [])
    z=general(p,q,U)
    tot=[a+b for a,b in zip(tot[:4],z[:4])]+[max(tot[-1],z[-1])]
print("GENERAL mandatory trace windows, feasible, FM comparisons, strict physical signs, max bisections",tot)
tot=[0,0,0,0,0]
for m,w in product([5,8,12,16],[F(1,8),F(1,65536)]):
    z=sidon(m,w);tot=[a+b for a,b in zip(tot[:4],z[:4])]+[max(tot[-1],z[-1])]
    print("SIDON n",2*m,"width",w,"mandatory windows, half-heavy, strict signs, true, stock bits",z)
print("SIDON TOTAL",tot)
