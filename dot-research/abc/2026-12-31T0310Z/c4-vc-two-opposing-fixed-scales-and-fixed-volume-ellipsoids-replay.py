#!/usr/bin/env python3
"""Exact VC controls for two fixed opposing shapes and fixed-volume ellipsoids."""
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
def primal_pair(a,b):
    assert a>1>b>0
    for k in range(8,256,8):
        e=F(1,1<<k);X=1-e;Y=b*(1-e)
        u=X;v=Y;up=X/a;vp=Y/b
        # Signs in point order (+X, -X, +Y, -Y). -1 is inside.
        bank=[((-1,-1,-1,-1),1,Z,Z),((1,1,1,1),1,F(3),Z)]
        for s in [-1,1]:
            bank.append((tuple(-1 if j==(0 if s==1 else 1) else 1 for j in range(4)),1,s*(1+u/2),Z))
            bank.append((tuple(-1 if j==(2 if s==1 else 3) else 1 for j in range(4)),1,Z,s*(1+v/2)))
            bank.append((tuple(1 if j==(0 if s==1 else 1) else -1 for j in range(4)),1,-s*2*e,Z))
            bank.append((tuple(1 if j==(2 if s==1 else 3) else -1 for j in range(4)),2,Z,-s*2*e))
        for sx,sy in product([-1,1],repeat=2):
            sat={0 if sx==1 else 1,2 if sy==1 else 3}
            bank.append((tuple(-1 if i in sat else 1 for i in range(4)),1,sx*u,sy*v))
        bank.append(((1,1,-1,-1),1,Z,(1-b)/2))
        bank.append(((-1,-1,1,1),2,(1-1/a)/2,Z))
        stock=[(X,Z),(-X,Z),(Z,Y)]
        stock.append((Z,-Y))
        ell=[]
        for pat,i,h,vv in bank:
            A,B=(O,O) if i==1 else (a,b)
            E=(B*B/(A*A),B*B,h*A,vv*B)
            ell.append((pat,E))
        if all(signbank(stock,E)==pat for pat,E in ell):break
    else:raise AssertionError("primal pair")
    assert len(set(pat for pat,E in ell))==16
    return 64,k,bits(stock)
def dual_pair(a,b):
    r=b*b/(a*a);W=b*b
    E1=(O,O,Z,Z);E2=(r,W,Z,Z)
    x=sqrtmid((1-W)/(1-r));y=sqrtmid(1-x*x)
    S=[(-x,y),(-x,-y),(x,y),(x,-y)]
    offsets=[(-2*x,-2*y) for x,y in S]
    assert len(set(tuple(sgn(t) for t in u) for u in offsets))==4
    def target_a(sigmas,v):
        if sigmas[0]==sigmas[1]:return sigmas[0]*(abs(v)+1)
        assert sgn(v)==sigmas[1]
        return -v/2
    directions={}
    for pat in product([-1,1],repeat=4):
        i=next(i for i,(u,v) in enumerate(offsets)
               if (pat[0]==pat[1] or pat[1]==sgn(u))
               and (pat[2]==pat[3] or pat[3]==sgn(v)))
        A=[grad(S[i],E1),grad(S[i],E2)]
        t1=target_a(pat[:2],offsets[i][0]);t2=target_a(pat[2:],offsets[i][1])
        directions[pat]=(i,solve(A,[t1,t2]))
    for b in range(8,248,8):
        eps=F(1,1<<b)
        E=[E1,(O,O,eps,Z),E2,(r,W,Z,eps)]
        X={pat:tuple(a+eps*b for a,b in zip(S[i],d)) for pat,(i,d) in directions.items()}
        if all(tuple(sgn(evalE(x,e)) for e in E)==pat for pat,x in X.items()):break
    else:raise AssertionError("dual pair")
    assert len(E)==4 and len(X)==16
    return 64,b,bits(X.values())
def evald(x,a,h):
    return sum(((u-v)/t)**2 for u,v,t in zip(x,h,a))-1
def primal_dim(d):
    A=[O]*d;h=[Z]*d
    P=[tuple(s*O if i==j else Z for i in range(d)) for j in range(d) for s in [1,-1]]
    for k in [8,16,24,32]:
        e=F(1,1<<k);S=[tuple((1-e*e)*x for x in q) for q in P]
        count=0
        for pat in product([-1,1],repeat=2*d):
            if len(set(pat))==1:
                a=A
                hh=h if pat[0]<0 else [F(3)]+[Z]*(d-1)
            else:
                m=pat.count(1);n=pat.count(-1)
                v=[F(s,m if s==1 else n) for s in pat]
                t=[-(v[2*j]+v[2*j+1])/4 for j in range(d)]
                assert sum(t)==0
                a=[1+e*z for z in t[:-1]]
                a.append(1/prod(a))
                hh=[e*(v[2*j+1]-v[2*j])/4 for j in range(d)]
            assert prod(a)==1
            if tuple(sgn(evald(q,a,hh)) for q in S)!=pat:break
            count+=1
        if count==1<<(2*d):break
    else:raise AssertionError("primal dimensional")
    return count,count*2*d,k
def dual_dim(d):
    if d==1:
        E=[((O,),(-F(1,2),)),((O,),(F(1,2),))]
        opts=[(-F(2),),(F(-1),),(Z,),(O,)]
        masks={tuple(sgn(evald(q,a,h)) for a,h in E) for q in opts}
        assert len(masks)==4
        return 4,8,0
    for k in [1,2,3,4,5]:
        delta=F(2,3*(1<<((d-1)*k)));E=[]
        for i in range(d):
            for j in [-1,1]:
                a=tuple(F(3,2)*delta if i==l else F(1<<k) for l in range(d))
                h=tuple(j*delta/2 if i==l else Z for l in range(d))
                assert prod(a)==1
                E.append((a,h))
        opts=[F(-3),-F(3,2),Z,F(3,2)]
        masks=set()
        for U in product(opts,repeat=d):
            q=tuple(delta*u for u in U)
            m=tuple(sgn(evald(q,a,h)) for a,h in E)
            assert 0 not in m
            masks.add(m)
        if len(masks)==1<<(2*d):break
    else:raise AssertionError("dual dimensional")
    return len(masks),len(masks)*2*d,k
from math import prod
tot=[0,0]
for A,B in [(F(2),F(1,3)),(F(5,4),F(9,10)),(1+F(1,2**16),1/(1+F(1,2**16))),
            (1+F(1,2**32),1/(1+F(1,2**40))),
            (1+F(1,2**40),1/(1+F(1,2**32)))]:
    q=primal_pair(A,B);w=dual_pair(A,B)
    print('fixed opposing',A,B,'primal signs,epsbits,stockbits',q,'dual',w)
    tot[0]+=q[0];tot[1]+=w[0]
print('opposing pair total',tot)
tot=[0,0]
for d in range(1,7):
    q=primal_dim(d);w=dual_dim(d);print('fixed product dimension',d,'primal masks, signs, exponent',q,'dual',w)
    tot[0]+=q[1];tot[1]+=w[1]
print('fixed-volume total',tot)
