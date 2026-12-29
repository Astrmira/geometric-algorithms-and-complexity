#!/usr/bin/env python3
"""Exact A=H residual mirror exclusion at G=91/40 using coupled metric constraints."""
from fractions import Fraction as F
from math import isqrt
import json
G=F(91,40);K=G*G;m=1-1/K;kbase=F(13,100)
Cmin=(K+kbase)/(K-1)
init=[(Cmin,K),(Cmin,K),(F(1),m*K-kbase/K),(F(1),m*K-kbase/K)]
T=10**10
def down(v):return F((v*T)//1,T)
def slo(v):
    assert v>=0
    n=isqrt((v*T*T)//1);lo=F(n,T)
    assert lo*lo<=v<(lo+F(1,T))**2
    return lo
def shi(v):return slo(v)+F(1,T)
def bounds(box,k0):
    c,s,r,j=[list(x) for x in box]
    for _ in range(3):
        c[0]=max(c[0],s[0]);s[0]=max(s[0],(K*r[0]+k0)/(K-1));s[1]=min(s[1],c[1])
        r[0]=max(r[0],j[0]);r[1]=min(r[1],m*s[1]-k0/K);j[1]=min(j[1],r[1])
        s[0]=max(s[0],r[0]);c[0]=max(c[0],s[0]);s[1]=min(s[1],c[1])
        if any(a>b for a,b in (c,s,r,j)):return 'D',None,None
        c0,c1=c;s0,s1=s;r0,r1=r;j0,j1=j
        ccrit=1+(K-1)**2/(2*K);cp=min(c1,max(c0,ccrit))
        u=shi(cp-K*(cp-1)**2/(K-1)**2)
        tl=slo(j0/r1);tu=min(1,shi(j1/r0));xl=slo(j0*r0);xu=shi(j1*r1)
        # E0=r+J(C−2)−2C: bilinear extrema occur at corners.
        e0hi=r1+max(jv*(cv-2)-2*cv for cv in (c0,c1) for jv in (j0,j1))
        e=e0hi+2*tu*u
        if e<=0:return 'E',None,-e
        # Z=J(C−1)−2C+s+C/s>0; minimize at J=j0 and C endpoints.
        def zpart(cv):
            if s1*s1<=cv:sv=s1;lo=sv+cv/sv
            elif s0*s0>=cv:sv=s0;lo=sv+cv/sv
            else:lo=2*slo(cv)
            return j0*(cv-1)-2*cv+lo
        zlo=max(F(0),min(zpart(cv) for cv in (c0,c1)))
        span=s1-r0
        if span<=0:return 'D',None,None
        fhi=(K-1)*span*e-(r0+k0)*zlo
        if fhi<=0:return 'F',None,-fhi
        # Physical F>0 yields this lower U bound using t<=tu.
        umin=max(F(0),((r0+k0)*zlo/((K-1)*span)-e0hi)/(2*tu))
        if umin>u:return 'U',None,umin-u
        # Normalized H=[[1,W],[W,C_H]], C_H<1, and lambda H<=L<=K lambda H.
        # lambda>=C/(K*C_H)>=C/K, |U−lambda W|^2 <= C(1−C/K).
        chlo=c0/K
        cpeak=min(c1,max(c0,K/2));dU=shi(cpeak*(1-cpeak/K))
        q=umin-dU
        w=max(F(-1),q if q>=0 else q/chlo)
        # T6,H/T6,L=(Jr−2W*sqrt(Jr)+C_H)/(Jr−2U*sqrt(Jr)+C).
        qlo=max(c0-u*u+max(F(0),xl-u,umin-xu)**2,j0*r0-2*u*xu+c0)
        qhi=j1*r1+1+max(-2*w*xl,-2*w*xu)
        Hmax=K*e
        if qlo>0:Hmax=min(Hmax,e*qhi/qlo)
        # T0,H >= h*kappa + 2t W + C_H/kappa; T0,H<T6,H.
        denom=Hmax+max(-2*tl*w,-2*tu*w)
        if denom<=0:return 'H',None,-denom
        n=down(chlo/denom)
        if n<=k0:break
        k0=n
    return None,([c,s,r,j],k0),None
stats={};depth=0;minima={};nodes=0;max_k=kbase
def rec(box,k,d=0):
    global depth,nodes,max_k
    nodes+=1;depth=max(depth,d)
    tag,dat,margin=bounds(box,k)
    if tag:
        stats[tag]=stats.get(tag,0)+1
        if margin is not None:minima[tag]=min(margin,minima.get(tag,margin))
        return tag
    assert d<48,(box,dat,d)
    box,k=dat;max_k=max(max_k,k)
    a=max(range(4),key=lambda a:(box[a][1]-box[a][0])/(init[a][1]-init[a][0]))
    l,h=box[a];mid=(l+h)/2
    left=[tuple(v) for v in box];right=left.copy();left[a]=(l,mid);right[a]=(mid,h)
    return [a,rec(left,k,d+1),rec(right,k,d+1)]
tree=rec(init,kbase)
print(json.dumps(dict(G=str(G),kappa0=str(kbase),nodes=nodes,leaves=sum(stats.values()),depth=depth,types=stats,minima={a:str(v) for a,v in minima.items()},max_kappa_lower=str(max_k),tree=tree),separators=(",",":")))
