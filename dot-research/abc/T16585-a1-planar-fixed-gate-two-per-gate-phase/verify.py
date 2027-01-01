#!/usr/bin/env python3
"""Exact rational multi-gate separator capacity controls."""
from fractions import Fraction as Q
from math import sin,cos,tan,pi,isqrt,factorial
from itertools import combinations
from random import Random
from functools import lru_cache
import json,math
rng=Random(20270101)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def d2(a,b):return sum((x-y)**2 for x,y in zip(a,b))
def sc(a,t):return tuple(t*x for x in a)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def norm(a):return dot(a,a)
def unit(angle):
    angle=(angle+pi)%(2*pi)-pi
    if abs(abs(angle)-pi)<1e-14:return Q(-1),Q(0)
    t=Q(tan(angle/2)).limit_denominator(10**12)
    u=((1-t*t)/(1+t*t),2*t/(1+t*t))
    assert norm(u)==1
    return u
def atanbound(x,n):
    s=sum(((-1)**i*x**(2*i+1)/Q(2*i+1)for i in range(n)),Q(0))
    t=(-1)**n*x**(2*n+1)/Q(2*n+1)
    return min(s,s+t),max(s,s+t)
def pibound():
    a,b=atanbound(Q(1,5),35);c,d=atanbound(Q(1,239),15)
    return 16*a-4*d,16*b-4*c
PI=pibound()
def cosbound(x,n=28):
    z=Q(1);term=Q(1);xx=x*x
    for i in range(1,n):
        term=-term*xx/((2*i-1)*(2*i));z+=term
    err=abs(term*xx/((2*n-1)*(2*n)))
    return z-err,z+err
@lru_cache(None)
def acosbound(x):
    x=Q(x);assert 0<=x<=1
    if x==1:return Q(0),Q(0)
    if x==0:return PI[0]/2,PI[1]/2
    if x==Q(1,2):return PI[0]/3,PI[1]/3
    lo=Q(0);hi=Q(2)
    for _ in range(51):
        mid=(lo+hi)/2;a,b=cosbound(mid)
        if a>x:lo=mid
        elif b<x:hi=mid
        else:
            a,b=cosbound(mid,48)
            if a>x:lo=mid
            elif b<x:hi=mid
            else:raise AssertionError("cos interval undecided")
    return lo,hi
@lru_cache(None)
def theta0(lam):
    a,b=acosbound((lam-1)/2)
    return PI[0]-2*b,PI[1]-2*a
@lru_cache(None)
def gstar(lam):
    a,b=acosbound(lam/2)
    return 2*PI[0]/3-2*b,2*PI[1]/3-2*a
def less2pi(ab):
    lo,hi=ab
    if hi<2*PI[0]:return True
    if lo>=2*PI[1]:return False
    raise AssertionError("undecidable angular equality: rational parameters chosen away from mixed threshold")
@lru_cache(None)
def globalM(lam):
    if lam>=3:return 1
    if lam==2:return 5
    a,b=theta0(lam);m=2
    while less2pi((m*a,m*b)):m+=1
    return m-1
def exact_graph(gates,leaves):
    k=len(gates);n=len(leaves);P=gates+leaves
    assert len(set(P))==len(P) and k>=1
    G=[set()for _ in P]
    for i in range(k):
        for j in range(len(P)):
            if i!=j:G[i].add(j);G[j].add(i)
    nearest=[min(range(k),key=lambda i:d2(gates[i],x))for x in leaves]
    D=[d2(gates[i],x)for i,x in zip(nearest,leaves)]
    rows=0
    for i in range(len(P)):
        for j in range(len(P)):
            if i==j:continue
            z=j if j in G[i] else nearest[j-k]
            assert z in G[i] and d2(P[z],P[j])<d2(P[i],P[j]);rows+=1
    # Induced graph outside gates really consists of these isolated representatives.
    assert all(not any(j>=k for j in G[i])for i in range(k,len(P)))
    assert all(D[i]<d2(leaves[i],leaves[j])for i in range(n)for j in range(n)if i!=j)
    # Same-nearest-gate strict angular separation without floating angles.
    for i,j in combinations(range(n),2):
        if nearest[i]==nearest[j]:
            a=sub(leaves[i],gates[nearest[i]]);b=sub(leaves[j],gates[nearest[i]])
            z=dot(a,b)
            assert z<=0 or 4*z*z<norm(a)*norm(b)
    return rows
def realize(lam,dirs,gate_dirs,k):
    G=[sc(u,lam)for u in gate_dirs]
    while len(G)<k:
        G.append((lam+2+len(G),Q(0)))
    assert len(set(G))==k and min(norm(v)for v in G)==lam*lam
    for K in [1000,100000,10**7,10**9,10**12,10**15]:
        r=1-Q(1,K);P=[sc(u,r)for u in dirs]
        if all(min(d2(g,P[i])for g in G)<min((d2(P[i],P[j])for j in range(len(P))if j!=i),default=Q(10**50))for i in range(len(P))):
            assert all(norm(p)<1 for p in P)
            return dict(radius=str(r),rows=exact_graph(G,P))
    raise AssertionError("strict radial approximation failed")

def budget(lam,m,k):
    if m==1:return True
    if lam>=2:return m<=min(k,globalM(lam))
    if m>2*k:return False
    p=max(0,m-k);s=m-2*p
    if p==0:return m<=globalM(lam)
    a,b=gstar(lam);c,d=theta0(lam)
    if s==0:return less2pi((m*a,m*b))
    return less2pi(((2*p+1)*a+(s-1)*c,(2*p+1)*b+(s-1)*d))
def construct(lam,m,k):
    p=max(0,m-k)
    if p==0 or lam>=2:
        U=[unit(2*pi*i/m)for i in range(m)]
        return U,U
    if m==2:
        return [unit(-pi/3),unit(pi/3)],[unit(0)]
    s=m-2*p;groups=[2]*p+[1]*s
    theta=sum(map(float,theta0(lam)))/2;g0=sum(map(float,gstar(lam)))/2
    B=m*g0 if s==0 else (2*p+1)*g0+(s-1)*theta
    eps=min(.001,(2*pi-B)/(8*m),(2*acos_float(lam/2))*0.1)
    assert eps>0
    g=g0+eps;gaps=[];external=[]
    starts=[]
    for j,a in enumerate(groups):
        starts.append(len(gaps))
        if a==2:gaps.append(g)
        external.append(len(gaps));gaps.append(g if a==2 or groups[(j+1)%len(groups)]==2 else theta+eps)
    rest=2*pi-sum(gaps);assert rest>0
    for i in external:
        extra=min(rest,pi-gaps[i]);gaps[i]+=extra;rest-=extra
    assert abs(rest)<1e-10
    ang=[0.0]
    for z in gaps[:-1]:ang.append(ang[-1]+z)
    G=[unit(ang[i]+g/2 if j<p else ang[i])for j,i in enumerate(starts)]
    U=[unit(t)for t in ang]
    return U,G
def acos_float(x):return math.acos(float(x))
def radial_controls():
    count=0;low=0;high=0;pairs=0;smaller=0;larger=0
    for it in range(5000):
        lam=rng.choice([Q(5,4),Q(63,50),Q(13,10),Q(27,20),Q(7,5),Q(3,2)])
        m=rng.randrange(2,6);phase=rng.random()*2*pi
        dirs=[unit(phase+2*pi*i/m+rng.uniform(-.18,.18))for i in range(m)]
        radii=[Q(rng.randrange(40,100),100)for i in dirs]
        gd=[unit(phase+2*pi*i/m+rng.uniform(-.7,.7))for i in range(m)]
        gr=[lam]+[lam+Q(rng.randrange(0,20),100)for _ in range(m-1)]
        X=[sc(u,r)for u,r in zip(dirs,radii)];G=[sc(u,r)for u,r in zip(gd,gr)]
        near=[min(range(m),key=lambda a:d2(G[a],X[i]))for i in range(m)]
        if not all(d2(X[i],X[j])>d2(G[near[i]],X[i])for i in range(m)for j in range(m)if i!=j):continue
        count+=1
        GP=[sc(u,lam)for u in gd]
        for i in range(m):
            D=d2(GP[near[i]],dirs[i]);low+=D<1;high+=D>=1
            for j in range(m):
                if i==j:continue
                assert d2(X[i],X[j])<=d2(dirs[i],dirs[j])
                assert d2(dirs[i],dirs[j])>D
                a,b=radii[i],radii[j];chord=d2(dirs[i],dirs[j])
                # polynomial obstruction Q(a,b)>0 cannot coexist with push failure.
                Qab=(a-b)**2-(1-a)*(lam*lam-a)-a*(1-b)*chord
                if a<=b:assert Qab<=0;smaller+=1
                else:larger+=1
                pairs+=1
    assert count and low and high
    return dict(banks=count,lessUnit=low,atLeastUnit=high,pairs=pairs,endpointSmaller=smaller,endpointLarger=larger)

def radical_sign(a,b):
    if a==0:return (b>0)-(b<0)
    if b==0:return (a>0)-(a<0)
    if a*b>0:return (a>0)-(a<0)
    z=a*a-3*b*b
    return ((z>0)-(z<0))*((a>0)-(a<0))
def exact_boundary():
    D=10**30;r=isqrt(3*D*D)
    l,h=Q(r,D),Q(r+1,D)
    a=acosbound((h-1)/2)[0];b=acosbound((l-1)/2)[1]
    t=(PI[0]-2*b,PI[1]-2*a)
    def ok(m,k):
        if m==1:return True
        if m>2*k:return False
        p=max(0,m-k);s=m-2*p
        if p==0:return less2pi((m*t[0],m*t[1]))
        if s==0:return m<6
        if s==1:return 2*p+1<6
        return less2pi(((2*p+1)*PI[0]/3+(s-1)*t[0],(2*p+1)*PI[1]/3+(s-1)*t[1]))
    up=Q(86603,50000);assert up*up>3
    banks=[]
    for k in range(1,9):
        m=max(i for i in range(1,2*k+1)if ok(i,k))
        assert budget(up,m,k)
        U,G=construct(up,m,k)
        # Actual gates at exact sqrt(3); additional distinct farther gates never needed.
        for K in [1000,100000,10**7]:
            rr=1-Q(1,K);X=[sc(u,rr)for u in U]
            good=True
            for i,u in enumerate(U):
                good &= any(all(radical_sign(d2(X[i],X[j])-3-rr*rr,2*rr*dot(g,u))>0 for j in range(m)if j!=i)for g in G)
            if good:break
        else:raise AssertionError("sqrt3 algebraic boundary physical construction")
        banks.append(dict(k=k,components=m,radius=str(rr),orderedRows=(k+m)*(k+m-1)))
    return banks


def push_failure():
    U=lambda t:((1-t*t)/(1+t*t),2*t/(1+t*t))
    lam=Q(6,5);u=U(Q(0));v=U(Q(1,4));w=U(Q(207,1000))
    x=sc(u,Q(9999,10000));y=sc(v,Q(3,4));g=sc(w,lam);h=sc(v,lam)
    d=d2(x,y);c=d2(u,v)
    assert d==Q(406135017,1700000000) and c==Q(4,17)
    rows=exact_graph([g,h],[x,y])
    assert d>min(d2(x,g),d2(x,h)) and d>min(d2(y,g),d2(y,h))
    assert min(d2(u,g),d2(u,h))>c
    return dict(lam=str(lam),originalPairSquared=str(d),sphereChordSquared=str(c),sphereGateSquared=[str(d2(u,g)),str(d2(u,h))],actualOrderedRows=rows)


# Lower two-per-gate phase: exact algebraic g* chord threshold.
def surd_sign(a,b,D):
    if not a:return (b>0)-(b<0)
    if not b:return (a>0)-(a<0)
    if a*b>0:return (a>0)-(a<0)
    z=a*a-b*b*D
    return ((z>0)-(z<0))*((a>0)-(a<0))
def chord_vs_g(lam,c2):
    # c2 - [1+lam^2/2-lam sqrt(3(4-lam^2))/2]
    return surd_sign(c2-1-lam*lam/2,lam/2,3*(4-lam*lam))
def dot_vs_2g(lam,z):
    # cos g* = A+B sqrt(D)
    A=Q(1,2)-lam*lam/4;B=lam/4;D=3*(4-lam*lam)
    return surd_sign(z-2*(A*A+B*B*D)+1,-4*A*B,D)
def lower_boundary():
    D=10**35;r=isqrt(4*D*D//3)
    lo,hi=Q(r,D),Q(r+1,D)
    assert lo*lo<Q(4,3)<hi*hi
    gl,gh=gstar(lo)[0],gstar(hi)[1]
    tl,th=theta0(lo)[0],theta0(hi)[1]
    def ok(m,k):
        if m==1:return True
        if m>2*k:return False
        p=max(0,m-k);s=m-2*p
        if not p:return less2pi((m*tl,m*th))
        if not s:return less2pi((m*gl,m*gh))
        return less2pi(((2*p+1)*gl+(s-1)*tl,(2*p+1)*gh+(s-1)*th))
    up=Q(577351,500000);assert up*up>Q(4,3)
    banks=[]
    for k in range(1,21):
        m=max(i for i in range(1,2*k+1)if ok(i,k))
        assert budget(up,m,k)
        U,G=construct(up,m,k)
        # Exact gates at 2sqrt(3)/3. Extra gates at rational far radii.
        for K in [1000,100000,10**7,10**9]:
            rr=1-Q(1,K);X=[sc(u,rr)for u in U]
            chosen=[]
            for i,u in enumerate(U):
                j0=next((q for q,g in enumerate(G)if all(radical_sign(d2(X[i],X[j])-Q(4,3)-rr*rr,Q(4,3)*rr*dot(g,u))>0 for j in range(m)if j!=i)),None)
                if j0 is None:break
                chosen.append(j0)
            if len(chosen)==m:break
        else:raise AssertionError("algebraic boundary physical construction")
        assert len(set(U))==m and len(set(G))==len(G) and rr<1 and len(G)<=k
        rows=(k+m)*(k+m-1)
        banks.append(dict(k=k,components=m,radius=str(rr),orderedRows=rows))
    return banks
def triple_controls():
    stats={k:0 for k in ['banks','deficit','bothSmallGaps','smallComparison','oppositeComparison','fullRadialFailure','totalRows']}
    for it in range(16000):
        lam=rng.choice([Q(231,200),Q(29,25),Q(59,50),Q(6,5),Q(31,25),Q(1249,1000)])
        assert lam*lam>=Q(4,3) and lam<Q(5,4)
        g0=sum(map(float,gstar(lam)))/2
        g=rng.uniform(.8,2.3)*g0;h=rng.uniform(.75,1.8)*g0
        if it%2:
            g=rng.uniform(1.12,1.48)*g0;h=rng.uniform(.97,.999)*g0
            w=lambda v: math.acos((float(lam)**2-1+2*math.cos(v))/(2*float(lam)))
            u=(g-w(g)+w(h))/2
        else:u=rng.uniform(.15,.75)*g
        U=[unit(0),unit(g),unit(-h)]
        R=[Q(100000-rng.randrange(1,100 if it%2 else 5500),100000)for _ in U]
        X=[sc(v,r)for v,r in zip(U,R)]
        GD=[unit(u),U[2]]
        G=[sc(v,lam)for v in GD]
        near=[min(range(2),key=lambda j:d2(G[j],p))for p in X]
        if not all(d2(X[i],X[j])>d2(X[i],G[near[i]])for i in range(3)for j in range(3)if i!=j):continue
        stats['banks']+=1;stats['totalRows']+=exact_graph(G,X)
        for i,j in combinations(range(3),2):
            c2=d2(U[i],U[j])
            if chord_vs_g(lam,c2)<=0:
                for a,b in [(i,j),(j,i)]:
                    assert d2(U[a],G[near[a]])<c2
                    stats['smallComparison']+=1
                # Low gap implies each actual radius > 1-c_gstar^2 (strict).
                for a in [i,j]:
                    assert chord_vs_g(lam,1-R[a])<0
        if any(d2(U[i],G[near[i]])>=d2(U[i],U[j])for i in range(3)for j in range(3)if i!=j):
            stats['fullRadialFailure']+=1
        if near[0]!=near[1]:continue
        assert chord_vs_g(lam,d2(U[0],U[1]))>0
        if chord_vs_g(lam,d2(U[0],U[2]))<0:
            stats['deficit']+=1
            assert near[2]!=near[0]
            # g+h<pi by construction, exact test g+h>2g*.
            assert dot_vs_2g(lam,dot(U[1],U[2]))<0
            assert d2(U[1],G[near[1]])<d2(U[0],U[1])
            stats['oppositeComparison']+=1
    assert stats['deficit']>0 and stats['smallComparison']>0 and stats['oppositeComparison']>0
    return stats
def run():
    banks=[]
    for lam in map(Q,["231/200","29/25","59/50","6/5","31/25","1249/1000"]):
        for k in range(1,21):
            cand=[m for m in range(1,min(2*k,globalM(lam))+1)if budget(lam,m,k)]
            assert cand==list(range(1,max(cand)+1))
            m=max(cand);U,G=construct(lam,m,k)
            assert len(U)==m and len(G)<=k
            z=realize(lam,U,G,k);banks.append(dict(lam=str(lam),k=k,components=m,**z))
    return dict(banks=banks,algebraicBoundary=lower_boundary(),triple=triple_controls(),pushFailure=push_failure(),totalRows=sum(b["rows"]for b in banks))
if __name__=="__main__":print(json.dumps(run(),indent=2,sort_keys=True))
