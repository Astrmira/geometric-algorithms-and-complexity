from fractions import Fraction as F
from itertools import product, permutations, combinations
from math import prod, factorial
import random

def ff(n,r):
    return prod(range(n-r+1,n+1)) if n>=r else 0

rng=random.Random(90173)
banks=0; states=0; lists=0; cond_checks=0; iid_checks=0
for n in (3,4,5):
    for trial in range(5):
        vertices=list(range(2*n))
        universe=[(i,n+j) for i in range(n) for j in range(n)]
        # Different degree patterns, shared edges and alternating connected overlaps.
        G=[e for e in universe if (e[1]-n-e[0])%n in (0,1)]
        H=[e for e in universe if (e[1]-n-e[0])%n in (0,2)]
        rng.shuffle(G); rng.shuffle(H)
        G=G[:rng.randrange(3,len(G)+1)]; H=H[:rng.randrange(3,len(H)+1)]
        ps=[F(rng.randrange(1,5),7) for v in vertices]
        e=G[0]; unanch=set(e)
        G0=[a for a in G if not unanch.intersection(a)]
        H0=[a for a in H if not unanch.intersection(a)]
        def prob(verts):
            return prod((ps[v] for v in verts),start=F(1))
        def expansion(A,B,r):
            nonlocal_dummy=0
            sums=[F(0)]*3
            global lists
            for a in permutations(A,r):
                for b in permutations(B,r):
                    es=a+b
                    vs=set(v for edge in es for v in edge)
                    # Classify exactly: distinct vertex-disjoint; components of size 2
                    # with repeated edges; or a component containing >=3 vertices.
                    if len(vs)==2*len(es): typ=0
                    else:
                        deg={v:set() for v in vs}
                        for u,v in es: deg[u].add(v); deg[v].add(u)
                        typ=2 if any(len(ns)>1 for ns in deg.values()) else 1
                        if typ==1:
                            assert set(a).intersection(b)
                        else:
                            assert any(x!=y and set(x).intersection(y) for x,y in combinations(es,2))
                    sums[typ]+=prob(vs)
                    lists+=1
            return sum(sums),sums
        for r in (1,2,3):
            if r>min(len(G),len(H)): continue
            exp,by=expansion(G,H,r)
            ex0,by0=expansion(G0,H0,r)
            brute=F(0); conditional=F(0)
            for bits in product((0,1),repeat=2*n):
                weight=prod((ps[i] if b else 1-ps[i] for i,b in enumerate(bits)),start=F(1))
                D=sum(bits[u]*bits[v] for u,v in G)
                D2=sum(bits[u]*bits[v] for u,v in H)
                a=sum(bits[u]*bits[v] for u,v in G0)
                b=sum(bits[u]*bits[v] for u,v in H0)
                brute+=weight*ff(D,r)*ff(D2,r)
                if all(bits[i] for i in e):
                    conditional+=weight*ff(a,r)*ff(b,r)
                    assert ff(D,r)>=r*ff(a,r-1)
                    cond_checks+=1
                states+=1
            assert exp==brute
            assert ex0==conditional/prob(unanch)
            if not set(G).intersection(H): assert by[1]==0
            banks+=1

# Exact iid multinomial guards by an independently propagated occupancy DP.
# State records each chosen subcell once, excludes any extra cell point.
for n in (6,9,12,18):
    for k in (1,2,3,4):
        if 3*k>n: continue
        sub=[F(i%4+1,101) for i in range(3*k)]
        outside=1-sum(sub)-F(k,97)
        assert outside>0
        dp={0:F(1)}
        for step in range(n):
            nd={}
            for mask,p in dp.items():
                nd[mask]=nd.get(mask,F(0))+p*outside
                for j,q in enumerate(sub):
                    if not mask>>j&1:
                        m=mask|1<<j
                        nd[m]=nd.get(m,F(0))+p*q
            dp=nd
        actual=dp[(1<<(3*k))-1]
        direct=ff(n,3*k)*prod(sub,start=F(1))*outside**(n-3*k)
        assert actual==direct
        # Remove common exponential factor from reference Poisson product, as in (4).
        reference_scaled=n**(3*k)*prod(sub,start=F(1))
        ratio=F(ff(n,3*k),n**(3*k))*outside**(n-3*k)
        assert actual==reference_scaled*ratio
        iid_checks+=1

# Actual rational nonconic oval r(theta)=1+cos(theta)^3/100.
# Its global curvature numerator is positive by r>=.99 and |r''|<=9/100.
def xy(t):
    if t is None: c,s=F(-1),F(0)
    else: c,s=(1-t*t)/(1+t*t),2*t/(1+t*t)
    r=1+c**3/100
    return r*c,r*s
def tangent(t):
    c,s=(1-t*t)/(1+t*t),2*t/(1+t*t)
    cp,sp=-4*t/(1+t*t)**2,2*(1-t*t)/(1+t*t)**2
    r=1+c**3/100; rp=3*c*c*cp/100
    return rp*c+r*cp,rp*s+r*sp
def sub(a,b): return a[0]-b[0],a[1]-b[1]
def dot(a,b): return a[0]*b[0]+a[1]*b[1]
def rot(a): return -a[1],a[0]
def mat(Q,a,b): return Q[0]*a[0]*b[0]+Q[1]*(a[0]*b[1]+a[1]*b[0])+Q[2]*a[1]*b[1]
def coeff(p,q):
    c=sub(xy(q),xy(p)); z=rot(c); den=dot(c,c)
    tp,tq=tangent(p),tangent(q)
    s=dot(tp,c)/dot(tp,z)+dot(tq,c)/dot(tq,z)
    # F=tr(Q L); symmetric coordinate Q=(A,B,D), use coefficients of B with factor 2.
    return ((s*c[0]**2+2*c[0]*z[0])/den,
            (2*s*c[0]*c[1]+2*(c[0]*z[1]+c[1]*z[0]))/den,
            (s*c[1]**2+2*c[1]*z[1])/den),c,z,den,s
def shape(p,q,a):
    L,c,z,den,s=coeff(p,q)
    Q=tuple((a*c[i]*c[j]+(1-a)*z[i]*z[j]-a*s*(c[i]*z[j]+z[i]*c[j])/2)/den for i,j in ((0,0),(0,1),(1,1)))
    assert Q[0]+Q[2]==1 and Q[0]>0 and Q[0]*Q[2]>Q[1]**2
    assert sum(x*y for x,y in zip(Q,L))==0
    return Q
def actual(Q,p,q,stock):
    a,b=xy(p),xy(q); c=sub(b,a); z=rot(c); den=dot(c,c)
    cc,cz,zz=mat(Q,c,c),mat(Q,c,z),mat(Q,z,z)
    lo=[]; hi=[]
    for t,w in stock:
        if t==p or t==q: continue
        d=(w[0]-(a[0]+b[0])/2,w[1]-(a[1]+b[1])/2)
        X,Y=dot(d,c),dot(d,z); assert Y
        # Common positive scale omitted from exact D.
        D=-zz*Y-2*cz*X-cc*(X*X-den*den/4)/Y
        (hi if Y>0 else lo).append(D)
    return not hi or not lo or max(hi)<min(lo)
physical=0; selectors=0; overlap=0; anchor_lines=0
for den in (96,144):
    h=F(1,den)
    P=[i*h for i in range(-6,7)]
    R=[1+j*h for j in range(-9,10)]
    stockpars=sorted({t+off*h for t in P+R for off in (F(-1,3),F(0),F(1,3))} | {F(i) for i in (-5,-3,-2,-1,2,3,5)} | {F(-1,2),F(1,2)})+[None]
    stock=[(t,xy(t)) for t in stockpars]
    Ls={(p,q):coeff(p,q)[0] for p in P for q in R}
    for p,q in product(P[4:9:2],R[7:12:2]):
        traces=[]
        for a in (F(1,100),F(3,200),F(1,50)):
            Q=shape(p,q,a)
            trace={e for e,L in Ls.items() if abs(sum(x*y for x,y in zip(Q,L)))<=h/100}
            assert (p,q) in trace
            for e in trace:
                assert actual(Q,*e,stock)
                physical += len(stock)-2
                selectors+=1
            traces.append(trace)
            anchor_lines+=1
        # Exact incidence intersections at varying points on the same anchor pencil.
        for E,Ff in combinations(traces,2):
            assert (p,q) in E&Ff
            overlap+=len(E&Ff)
print("MATCH",banks,states,lists,cond_checks,iid_checks,anchor_lines,selectors,physical,overlap)
