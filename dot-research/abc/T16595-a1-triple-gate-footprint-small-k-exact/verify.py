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


def sqrtbounds(x,D=10**34):
    x=Q(x);assert x>=0
    n=isqrt(x.numerator*D*D//x.denominator)
    return Q(n,D),Q(n+1,D)
def threshold_exact():
    lam=Q(5773,5000);assert 3*lam*lam<4
    S=sqrtbounds(3);W=sqrtbounds(lam*lam-1)
    # T>58 degrees iff sqrt(3) lam/2 > cos(1 degree).
    assert S[0]*lam/2>cosbound(PI[0]/180)[1]
    a=(Q(1,2)+S[0]*W[0]/2,Q(1,2)+S[1]*W[1]/2)
    Rlo=S[0]/2-W[1]/2-sqrtbounds(1-a[0]*a[0])[1]
    assert Rlo>0
    chordlo=Rlo*Rlo-(1-a[0])**2
    # E>32 degrees iff chordlo>2-2cos(32 deg).
    assert chordlo>2-2*cosbound(32*PI[1]/180)[0]
    # At lambda0 the three-triple+two-pair budget < 180+4*34+3*11=349.
    assert Q(1,3)<2-2*cosbound(34*PI[0]/180)[1]
    # g*<11 deg iff sin((60+11)/2 deg)>1/sqrt3.
    assert cosbound(Q(109,2)*PI[1]/180)[0]>1/S[0]
    return dict(lam=str(lam),TLowerDeg=58,ELowerDeg=32,limitTUpperDeg=60,limitEUpperDeg=34,limitGUpperDeg=11,limitBudgetUpperDeg=349)
def group_triple(lam,phi,psi,r):
    U=unit(phi);V=(-U[1],U[0])
    g=sc(U,lam)
    out=[]
    for a in [-psi,0,psi]:
        v=unit(a)
        out.append(add(g,sc(add(sc(U,-v[0]),sc(V,v[1])),r)))
    return g,out
def mixed_stock(lam,t,p):
    assert t>=1 and p>=0 and t+p>=1
    L=float(lam)
    r0=L/2-math.sqrt(1-3*L*L/4)
    T0=2*math.asin(math.sqrt(3)*L/2)-2*pi/3
    E0=2*math.asin(r0/2)
    g0=sum(map(float,gstar(lam)))/2
    H=t+p;sz=[3]*t+[2]*p
    for div in [100,1000,10000,10**5,10**7,10**9]:
        psi=pi/3+(math.asin(1/L)-pi/3)/div
        rlo=L*math.cos(psi)-math.sqrt(max(0,1-L*L*math.sin(psi)**2))
        rhi=L*math.cos(psi)+math.sqrt(max(0,1-L*L*math.sin(psi)**2))
        rr=rlo+(rhi-rlo)/div
        r=Q(rr).limit_denominator(10**14)
        # actual limiting angular spread of the outer triple rays
        ang=math.atan2(float(r)*math.sin(psi),L-float(r)*math.cos(psi))
        gg=g0+min(.001,(2*pi-T0-E0)/div**2)
        widths=[2*ang if z==3 else gg for z in sz]
        outs=[max(E0+4*abs(ang-T0/2)+4*abs(float(r)-r0)+1/div**2,gg)if sz[j]==3 or sz[(j+1)%H]==3 else gg for j in range(H)]
        if H==1:angles=[0.]
        else:
            rest=2*pi-sum(widths)-sum(outs)
            if rest<=0:continue
            outs=[z+rest/H for z in outs]
            angles=[0.]
            for j in range(H-1):angles.append(angles[-1]+widths[j]/2+outs[j]+widths[j+1]/2)
        G=[];X=[]
        for j,s in enumerate(sz):
            if s==3:
                gate,leaves=group_triple(lam,angles[j],psi,r);G.append(gate);X+=leaves
            else:
                G.append(sc(unit(angles[j]),lam));X += [sc(unit(angles[j]+s*gg/2),1-Q(1,div**3))for s in [-1,1]]
        if not all(norm(x)<1 for x in X):continue
        if not all(min(d2(g,X[i])for g in G)<min(d2(X[i],X[j])for j in range(len(X))if j!=i)for i in range(len(X))):continue
        assert len(X)==3*t+2*p and len(G)==H
        near=[min(range(H),key=lambda j:d2(G[j],x))for x in X]
        assert [near.count(j)for j in range(H)]==sz
        return dict(lam=str(lam),triples=t,pairs=p,components=len(X),rows=exact_graph(G,X),div=div)
    raise AssertionError((lam,t,p))
def triple_angle_controls():
    stats={k:0 for k in ["actualTriples","pairLens","outerAngle","actualRows"]}
    for j in range(900):
        lam=rng.choice([Q(101,100),Q(21,20),Q(11,10),Q(23,20),Q(5773,5000)])
        L=float(lam)
        psi=pi/3+(math.asin(1/L)-pi/3)*rng.uniform(.01,.99)
        # Use real rational equal radial rays; verify physical strictness.
        rlo=L*math.cos(psi)-math.sqrt(max(0,1-L*L*math.sin(psi)**2))
        rhi=L*math.cos(psi)+math.sqrt(max(0,1-L*L*math.sin(psi)**2))
        r=Q(rng.uniform(rlo,rhi)).limit_denominator(10**12)
        G,X=group_triple(lam,0.,psi,r)
        if not all(norm(x)<1 for x in X):continue
        stats["actualRows"]+=exact_graph([G],X);stats["actualTriples"]+=1
        # For each actual pair, angle at q > g*. Check using rational Gram and
        # the exact quadratic surd cos(g*) = A+B*sqrt(D).
        A=Q(1,2)-lam*lam/4;B=lam/4;D=3*(4-lam*lam)
        for x,y in combinations(X,2):
            z=dot(x,y)
            if z>0:
                P=norm(x)*norm(y)
                assert surd_sign(P*(A*A+B*B*D)-z*z,P*2*A*B,D)>0
            stats["pairLens"]+=1
        # Outer angles exceed T*=2asin(sqrt3*lam/2)-120deg.
        # cos(T*) = (3lam^2/2-1)/2 + 3lam sqrt(4-3lam^2)/4.
        # Product has positive radical; compare squared cosines when dot>0.
        A=3*lam*lam/4-Q(1,2);B=3*lam/4;D=4-3*lam*lam
        x,y=X[0],X[2];z=dot(x,y)
        if z>0:
            P=norm(x)*norm(y)
            assert surd_sign(P*(A*A+B*B*D)-z*z,P*2*A*B,D)>0
        stats["outerAngle"]+=1
    return stats
def surd_sign(a,b,D):
    if not a:return (b>0)-(b<0)
    if not b:return (a>0)-(a<0)
    if a*b>0:return (a>0)-(a<0)
    z=a*a-b*b*D
    return ((z>0)-(z<0))*((a>0)-(a<0))
def run():
    stocks=[]
    for lam in map(Q,["1001/1000","101/100","21/20","11/10","23/20","5773/5000","115469/100000"]):
        for t,p in [(1,0),(2,0),(3,0),(3,1),(3,2)]:
            stocks.append(mixed_stock(lam,t,p))
    return dict(threshold=threshold_exact(),stocks=stocks,tripleControls=triple_angle_controls(),totalRows=sum(x['rows']for x in stocks))
if __name__=="__main__":print(json.dumps(run(),indent=2,sort_keys=True))
