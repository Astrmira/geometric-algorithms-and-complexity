#!/usr/bin/env python3
"""Strict true dual shattering controls for four physical affine-law ellipses. stdlib."""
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
    goal=[O,O,-O,-O]
    assert dot(w,goal)==0
    dz,dh,dv=solve(J[:3],goal[:3])
    # Goal column (+,+,-,-), E2 vertical translation column (-,+,-,+).
    offsets=[(F(u),-2*q[1]) for u,q in zip(goal,S)]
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
    for b in range(8,240,8):
        eps=F(1,1<<b);z=1+eps*dz
        if not(t<z<2-t):continue
        E=[E1,(z**Q,z**P,eps*dh,eps*dv),E2,(r,W,h,eps)]
        X={pat:tuple(a+eps*b for a,b in zip(S[i],d)) for pat,(i,d) in directions.items()}
        if all(tuple(sgn(evalE(x,e)) for e in E)==pat for pat,x in X.items()):
            break
    else:raise AssertionError("no common strict perturbation")
    assert len(set(E))==4 and len(set(X.values()))==16
    checks=0
    for pat,x in X.items():
        rr=[]
        for e in E:
            a,ww,h,v=e
            val=evalE(x,e)
            e2=(1/a,ww/a,v,h)
            assert evalE(x[::-1],e2)==val/a
            rr.append(sgn(evalE(x[::-1],e2)))
            checks+=2
        assert tuple(rr)==pat
    return (16,checks,bits(X.values()),b)

tot=0;cases=0
for lam in [F(0),F(1,2),F(1),F(3,2),F(2),F(5,2),F(29,10)]:
    for t in [F(9,10),F(65535,65536)]:
        q=run(lam,t);print("lambda",lam,"t",t,"all dual traces, strict signs incl reflection, witnessbits, commonstepbits",q)
        cases+=1;tot+=q[1]
# Three fixed unit circles, transpose the primal exact fixed-shape witness.
d=F(1,64);C=[(Z,Z),(d,Z),(Z,d)]
U=[((-1,-1,-1),(Z,Z)),((1,1,1),(F(3),Z))]
for pat,n,b in [((-1,1,1),(-F(3,5),-F(4,5)),-d/4),
   ((1,-1,1),(O,Z),d/2),((1,1,-1),(Z,O),d/2),
   ((1,-1,-1),(F(3,5),F(4,5)),d/4),
   ((-1,-1,1),(Z,-O),-d/2),((-1,1,-1),(-O,Z),-d/2)]:
    assert dot(n,n)==1;U.append((pat,tuple((1+b)*x for x in n)))
for pat,q in U:
    assert tuple(sgn(evalE(q,(O,O,h,v))) for h,v in C)==pat
assert len(set(pat for pat,E in U))==8
print("TOTAL",cases,"four-ellipse banks plus reflections,",tot,"physical signs;",len(U)*len(C),"strict fixed-shape dual signs.")
