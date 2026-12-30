#!/usr/bin/env python3
# Exact rational physical controls; no third-party packages.
from fractions import Fraction as F
from math import isqrt
from itertools import combinations
from random import Random
rng=Random(20261230)
def sign(x):return (x>0)-(x<0)
def sqroot_floor(x):
    Z=10**18
    return F(isqrt((x.numerator*Z*Z)//x.denominator),Z)
def radical_cmp(u,A,B):
    # sign(u+sqrt(A)-sqrt(B)); all chart residuals strictly positive
    assert A>0 and B>0
    if u<0:return -radical_cmp(-u,B,A)
    if u==0:return sign(A-B)
    z=B-A-u*u
    if z<=0:return 1
    return sign(4*u*u*A-z*z)
def orient(p,q,r):return sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]))
def cross(P,e,f):
    i,j=e;k,l=f
    return len({i,j,k,l})==4 and orient(P[i],P[j],P[k])*orient(P[i],P[j],P[l])<0 and orient(P[k],P[l],P[i])*orient(P[k],P[l],P[j])<0
def ellipse_power(E,p):
    a,b,h,v=E;x,y=p
    return (x-h)**2/a**2+(y-v)**2/b**2-1
def graphrad(E,y):
    a,b,h,v=E
    return a*a*(1-((y-v)/b)**2)
def graphcmp(E,D,y):return radical_cmp(E[2]-D[2],graphrad(E,y),graphrad(D,y))
def pairmask(P,E):
    powers=[ellipse_power(E,p) for p in P]
    return sum(1<<i for i,pow in enumerate(powers) if pow<0)
def edge_of(m):
    return tuple(i for i in range(m.bit_length()) if (m>>i)&1)
TOTAL=[0]*7
for case,(l2,mode) in enumerate([(0,'sep'),(1,'sep'),(3,'sep'),(5,'sep'),(-1,'sep'),
                               (0,'mono'),(3,'mono'),(5,'mono'),(-1,'mono')]):
    ts=[F(1,2),F(1),F(2),F(4)] if mode=='sep' else [F(1),F(101,100),F(51,50),F(103,100),F(26,25)]
    ab=[(t**(l2+2),t**(l2-2)) for t in ts]
    Amin=min(a for a,b in ab); Bmin=min(b for a,b in ab)
    ys=sorted(rng.sample(range(-8,9) if mode=='sep' else range(1,17),12))
    # all units exact and chart coordinate order deterministic
    while True:
        P=[(Amin*F(rng.randint(-64,64),4096), Bmin*F(j,64)) for j in ys]
        if all(orient(*q) for q in combinations(P,3)):break
    Elist=[]
    for idx,(a,b) in enumerate(ab):
        for k in range(12):
            if mode=='sep':
                v=Bmin*F(rng.randint(-8,8),128)
            else:
                v=Bmin*(-F(idx+1,16)+F(rng.randrange(8),1024))
            x,y=rng.choice(P); target=x+Amin*F(rng.randint(-16,16),65536)
            h=target-a*sqroot_floor(1-((y-v)/b)**2)
            E=(a,b,h,v)
            assert all(x>=h and abs(y-v)<b for x,y in P)
            if mode=='sep':assert all(abs(y-v)<=b/2 for x,y in P)
            else:assert all(y>v for x,y in P)
            assert all(ellipse_power(E,p)!=0 for p in P)
            Elist.append((idx,E))
    cmp_count=0; zero_count=0
    for (i,E),(j,D) in combinations(Elist,2):
        if i<j:
            # q_j>q_i in all cases; in sep use exact squared curvature bound
            q1=E[0]/E[1]**2;q2=D[0]/D[1]**2
            assert q2>q1
            if mode=='sep':
                assert (q2/q1)**2>F(4,3)**3
                for x,y in P:
                    assert q2**2/(1-((y-D[3])/D[1])**2)**3>q1**2/(1-((y-E[3])/E[1])**2)**3
            else:
                assert D[3]<E[3]
                for x,y in P:
                    assert 2/q1**2/(y-E[3])**3>2/q2**2/(y-D[3])**3
        vals=[graphcmp(E,D,y) for x,y in P]
        cmp_count+=len(vals);zero_count+=vals.count(0)
        z=[v for v in vals if v]
        assert sum(a!=b for a,b in zip(z,z[1:]))<=2
    masks={pairmask(P,E) for i,E in Elist}
    emap={m:edge_of(m) for m in range(1<<len(P)) if m.bit_count()==2}
    crosses={frozenset((m1,m2)) for m1,m2 in combinations(emap,2) if cross(P,emap[m1],emap[m2])}
    edge_occ=0;max_e=0;nonempty=0
    for sample in range(1<<len(P)):
        edges={m&sample for m in masks if (m&sample).bit_count()==2}
        edge_occ+=len(edges);max_e=max(max_e,len(edges));nonempty+=bool(edges)
        assert len(edges)<=3*sample.bit_count()
        assert not any(c in crosses for c in map(frozenset,combinations(edges,2)))
    vals=[len(Elist),len(masks),cmp_count,1<<len(P),nonempty,edge_occ,len(crosses)]
    TOTAL=[x+y for x,y in zip(TOTAL,vals)]
    print('case',case,'lambda',F(l2,2),'mode',mode,'queries/traces/heightcmp/samples/nonempty/edges/potentialcross',*vals,'heightties',zero_count,'maxedges',max_e)

# Negative controls: two genuine exact-two traces on a common right-hand chart.
# First stock is in |y|<=.9b, but distinct close scales not sufficiently separated.
# Second stock is additionally in a common upper quadrant, but the centers violate
# the anti-monotone ordering. All membership and edge crossing tests are exact.
t=F(101,100);a=t**7;b=t**3
E1=(F(1),F(1),F(-1),F(0))
negative=[
    ((a,b,-a+F(36,100000),F(0)),
     [(F(-469548,1000000),F(-85,100)),(F(-134164,1000000),F(-1,2)),
      (F(180,1000000),F(0)),(F(-134164,1000000),F(1,2))]),
    ((a,b,-a-F(26,1000000),F(1,1000)),
     [(F(-1425,10**8),F(2,1000)),(F(-499977,10**8),F(1,10)),
      (F(-10708085,10**8),F(45,100)),(F(-46898305,10**8),F(85,100))])
]
for j,(E2,P) in enumerate(negative):
    assert all(x>=h and abs(y-v)<F(9,10)*bb for aa,bb,h,v in [E1,E2] for x,y in P)
    if j==1:assert all(y>E2[3]>E1[3] for x,y in P)
    assert all(ellipse_power(E,p)!=0 for E in (E1,E2) for p in P)
    M1=pairmask(P,E1); M2=pairmask(P,E2)
    assert sorted([M1,M2])==[5,10] and cross(P,edge_of(M1),edge_of(M2))
    print('negative actual crossing',j,'masks',M1,M2,'minimum power slack',min(abs(ellipse_power(E,p)) for E in (E1,E2) for p in P))
print('totals queries/traces/heightcmp/samples/nonempty/edges/potentialcross',*TOTAL)
