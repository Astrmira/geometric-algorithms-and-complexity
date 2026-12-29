#!/usr/bin/env python3
"""Exact rational controls: arbitrary parabola and two-branch hyperbola palette windows."""
from fractions import Fraction as F
from itertools import product,combinations
from random import Random
from math import prod
rng=Random(20261229);Z=F(0);O=F(1)

def det(a,b):return a[0]*b[1]-a[1]*b[0]
def pxy(p,q,t,kind):
    a,b=(t*t,t) if kind=="P" else (t,1/t)
    return (p[0]*a+q[0]*b,p[1]*a+q[1]*b)
def Acoef(p,r):return r*p[0]*p[0]+p[1]*p[1]
def Bcoef(p,q,r):return 2*(r*p[0]*q[0]+p[1]*q[1])

def fm(P,goal,r):
    rows=[]
    for (x,y),b in zip(P,goal):
        s=O if b else -O
        rows.append((s*x,s*y,s,-s*(r*x*x+y*y)))
    for k in range(3):
        po=[z for z in rows if z[0]>0];ne=[z for z in rows if z[0]<0]
        new=[z[1:] for z in rows if z[0]==0]
        for a in po:
            for b in ne:new.append(tuple(x/a[0]-y/b[0] for x,y in zip(a[1:],b[1:])))
        rows=set(new)
    return all(z[0]>0 for z in rows)

def blocks(goal):
    a=[];i=0
    while i<len(goal):
        if not goal[i]:i+=1;continue
        j=i+1
        while j<len(goal) and goal[j]:j+=1
        a.append((i,j));i=j
    return a
def gap(ts,j,kind):
    return (ts[j-1] if j else (Z if kind=="H" else None),ts[j] if j<len(ts) else None)
def suminf(v):return None if None in v else sum(v)
def ubmin(a,b):return b if a is None else (a if b is None else min(a,b))
def lbmax(a,b):return b if a is None else (a if b is None else max(a,b))
def choose(l,u):
    assert l is None or u is None or l<u
    return (Z if u is None else u-1) if l is None else (l+1 if u is None else (l+u)/2)
def inside(x,I):return I is not None and (I[0] is None or I[0]<x) and (I[1] is None or x<I[1])
def affine_interval(rows):
    L=Z;U=None
    for a,b in rows:
        if a>0:L=max(L,-b/a)
        elif a<0:U=ubmin(U,-b/a)
        elif b<=0:return None
    if U is not None and U<=L:return None
    return L,U

def Iwin(p,q,kind,gaps):
    if len(gaps)>4:return None
    if len(gaps)<=2:return Z,None
    aa=p[0]**2;ab=p[1]**2
    if kind=="P":
        L=suminf([l for l,u,s in gaps]);U=suminf([u for l,u,s in gaps])
        ca=-2*p[0]*q[0];cb=-2*p[1]*q[1]
    else:
        L=prod(l for l,u,s in gaps);U=None if any(u is None for l,u,s in gaps) else prod(u for l,u,s in gaps)
        ca=q[0]**2;cb=q[1]**2
    rows=[]
    if L is not None:rows.append((ca-L*aa,cb-L*ab))
    if U is not None:rows.append((U*aa-ca,U*ab-cb))
    return affine_interval(rows)

def roots4(gaps,target,kind):
    rr=[]
    for j,(l,u,s) in enumerate(gaps):
        if j==3:
            assert inside(target,(l,u));rr.append(s*target);break
        rest=gaps[j+1:]
        if kind=="P":
            L=suminf([a for a,b,c in rest]);U=suminf([b for a,b,c in rest])
            lo=lbmax(l,None if U is None else target-U)
            hi=ubmin(u,None if L is None else target-L)
            t=choose(lo,hi);target-=t
        else:
            L=prod(a for a,b,c in rest);U=None if any(b is None for a,b,c in rest) else prod(b for a,b,c in rest)
            lo=max(l,Z if U is None else target/U)
            hi=ubmin(u,None if L==0 else target/L)
            t=choose(lo,hi);target/=t
        rr.append(s*t)
    return rr

def polmul(a,b):
    c=[Z]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return c
def physical(p,q,r,kind,gaps):
    A=Acoef(p,r);B=Bcoef(p,q,r);G=Acoef(q,r);coef=[A]
    if len(gaps)==4:
        rr=roots4(gaps,-B/A if kind=="P" else G/A,kind)
        for u in rr:coef=polmul(coef,[-u,O])
    else:
        assert len(gaps)==2
        rr=[s*choose(l,u) for l,u,s in gaps]
        for u in rr:coef=polmul(coef,[-u,O])
        if kind=="P":
            s=(-B/A-sum(rr))/2
            coef=polmul(coef,[s*s+1,-2*s,O])
        else:
            coef=polmul(coef,[G/(A*prod(rr)),Z,O])
    E0,D0,C0,B0,A0=coef;assert A0==A
    if kind=="P":
        assert B0==B
        C=C0-G;D=D0;E=E0
    else:
        assert E0==G
        C=B0;D=D0;E=C0-B
    d=det(p,q);lx=(C*q[1]-D*p[1])/d;ly=(p[0]*D-q[0]*C)/d
    h=-lx/(2*r);v=-ly/2;W=r*h*h+v*v-E;assert W>0
    return r,h,v,W
def signs(P,E,goal):
    r,h,v,W=E
    for (x,y),b in zip(P,goal):
        s=r*(x-h)**2+(y-v)**2-W
        assert s!=0 and (s<0)==b
    return len(P)

def test(p,q,groups,kind):
    ts=[s*t for s,g in groups for t in g];P=[pxy(p,q,t,kind) for t in ts];n=len(P)
    counts=[0,0,0,0]
    for goal in product([False,True],repeat=n):
        gaps=[];off=0
        for s,ss in groups:
            for a,b in blocks(goal[off:off+len(ss)]):
                for j in [a,b]:gaps.append((*gap(ss,j,kind),s))
            off+=len(ss)
        I=Iwin(p,q,kind,gaps)
        counts[0]+=1
        for r in [F(1,4),O,F(4)]:
            assert inside(r,I)==fm(P,goal,r);counts[1]+=1
        if I is not None and len(gaps):
            r=choose(*I);E=physical(p,q,r,kind,gaps);counts[2]+=1
            counts[3]+=signs(P,E,goal)
            assert fm(P,goal,r);counts[1]+=1
    return counts

tot=[0,0,0,0]
for kind in ["P","H"]:
    for trial in range(12):
        p,q=( [(O,Z),(Z,O)] if trial%3==0 else
              ([(O,O),(O,-O)] if trial%3==1 else [(F(2),F(1)),(F(-1),F(3))]) )
        if kind=="P":
            groups=[(O,sorted(F(i,3) for i in rng.sample(range(-12,13),6)))]
        else:
            a=trial%5+1
            groups=[(-O,sorted(F(i,5) for i in rng.sample(range(1,24),a))),
                    (O,sorted(F(i,5) for i in rng.sample(range(1,24),6-a)))]
        z=test(p,q,groups,kind);tot=[a+b for a,b in zip(tot,z)]
    print(kind,"running trace masks, independent FM, physical witnesses, exact signs",tot)

def sidon(m,w):
    p,q=(O,O),(O,-O);M=8*m**4+1
    lab=[j+M*j*j+M*M*j**3+M**3*j**4 for j in range(1,m+1)]
    eps=w/(10**6*lab[-1]**2);tau=eps/1000
    T=[eps*l for l in lab];ts=[t+dt for t in T for dt in [-tau,tau]]
    n=len(ts);P=[pxy(p,q,t,"P") for t in ts]
    windows=[];total=heavy=true=0
    for I in combinations(range(m),4):
        a,b,c,d=I;S=sum(T[i] for i in I)
        L,U=S-4*tau,S+4*tau
        assert Z<L<S<U<2
        r=(2-S)/(2+S);assert O<1/r<(1+w)**2
        windows.append((L,U));gaps=[(T[i]-tau,T[i]+tau,O) for i in I]
        W=Iwin(p,q,"P",gaps);assert W==((2-U)/(2+U),(2-L)/(2+L)) and inside(r,W)
        E=physical(p,q,r,"P",gaps)
        goal=[2*a<i<=2*b or 2*c<i<=2*d for i in range(n)]
        total+=signs(P,E,goal);true+=sum(goal);heavy+=sum(goal)>=n/2
    windows.sort();assert all(u<l for (_,u),(l,_) in zip(windows,windows[1:]))
    B=max(max(abs(v.numerator).bit_length(),v.denominator.bit_length()) for pt in P for v in pt)
    return len(windows),heavy,total,true,B
tot=[0,0,0,0,0]
for m,w in product([5,8,12,16],[F(1,8),F(1,65536)]):
    z=sidon(m,w);tot=[a+b for a,b in zip(tot[:4],z[:4])]+[max(tot[-1],z[-1])]
    print("parabola Sidon",m,w,z)
print("Sidon TOTAL",tot)
