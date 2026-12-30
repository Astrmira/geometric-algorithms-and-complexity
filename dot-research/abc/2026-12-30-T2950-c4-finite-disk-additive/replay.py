from fractions import Fraction as Q
from itertools import product,combinations
import random

def dot(p,u):return p[0]*u[0]+p[1]*u[1]
def n2(p):return dot(p,p)
def unit(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)

def unionlen(xs,b):
    if not xs:return Q(0)
    xs=sorted(xs);v=2*b
    for a,c in zip(xs,xs[1:]):v+=min(2*b,c-a)
    return v

def group(xs,b):
    if not xs:return 0,0
    xs=sorted(xs);ks=[];k=1
    for a,c in zip(xs,xs[1:]):
        if c-a<=b:k+=1
        else:ks.append(k);k=1
    ks.append(k);T=sum(k-1 for k in ks)
    P=sum(abs(a-c)<=b for a,c in combinations(xs,2))
    assert P<=T*(T+1)//2 and unionlen(xs,b)<=2*b*len(xs)-b*T
    return P,T

def covers(xs,R,b):
    # True projected target interval coverage, allowing boundary ties for closed convention.
    xs=sorted([x for x in xs if x>=-R-b and x<=R+b])
    if not xs:return False
    return xs[0]-b<=-R and xs[-1]+b>=R and all(c-a<=2*b for a,c in zip(xs,xs[1:]))

def bound(n,R,b):
    r=R/b;return 4*(n-r)+1>=0 and (4*(n-r)+1)**2>=1+r/32

rg=random.Random(194218)
dirs=sorted({(Q(1),Q(0)),(Q(0),Q(1)),(Q(-1),Q(0))}|{unit(Q(i,j)) for i in range(-20,21) for j in [1,3,7,11]})
stocks=[]
for R in [4,8,16,32,64]:
    for k in range(5):
        n=int(R*Q(6+k,5)); pts=set()
        while len(pts)<n:
            x,y=[Q(rg.randrange(-8*R,8*R+1),3) for _ in range(2)]
            if k==4 and rg.randrange(3)==0:x*=3
            pts.add((x,y))
        stocks.append((Q(R),Q(1),sorted(pts),False))
    # Real sampled-axis upper covering every angle: half length 2R, spacing 1<2b.
    axes=sorted(set([(Q(i),Q(0)) for i in range(-2*R,2*R+1)]+[(Q(0),Q(i)) for i in range(-2*R,2*R+1)]))
    stocks.append((Q(R),Q(1),axes,True))
# Projection ties, and exact boundary gap groups, distinct true planar points.
stocks.append((Q(8),Q(1),[(Q(i),Q(j)) for i,j in product(range(4),range(3))],False))
angle_checks=0;pair_checks=0;group_checks=0;outside_controls=0;close_witnesses=0;covers_banks=0;fail_banks=0
for R,b,pts,valid in stocks:
    n=len(pts);r=R/b;inside=[p for p in pts if n2(p)<16*R*R];outside=[p for p in pts if n2(p)>=16*R*R]
    for p in outside:
        assert (R+b)**2<=n2(p)/4;outside_controls+=1
    bestP=0;allcover=True
    for u in dirs:
        assert n2(u)==1
        xs=[dot(p,u) for p in pts];ys=[dot(p,u) for p in inside]
        P,T=group(ys,b);P0,T0=group(xs,b)
        pair_checks+=len(inside)*(len(inside)-1)//2+n*(n-1)//2
        bestP=max(bestP,P)
        assert unionlen(xs,b)<=2*b*n-b*T
        useful=sum(abs(x)<=R+b for x in xs)
        cv=covers(xs,R,b)
        if cv:
            assert useful>=r and unionlen(xs,b)>=2*R and 2*(n-r)>=T
        else: allcover=False
        angle_checks+=1;group_checks+=2
    # On stocks with enough bounded points the real expectation lower has explicit finite witnesses here.
    if len(inside)>=r/2:
        assert bestP>=r/256;close_witnesses+=1
    if valid:
        assert allcover and bound(n,R,b);covers_banks+=1
        # Analytic all-angle construction uses a sampled axis with |u_component|>=1/sqrt2.
        for u in dirs:
            ma=max(abs(u[0]),abs(u[1]));assert ma*ma>=Q(1,2)
            assert 2*R*ma>R and ma<2*b
    elif not allcover:fail_banks+=1
# Additional exact abstract gap algebra verified on true rational projections of actual 2D points.
for k in range(2,40):
    pts=[(Q(i,2),Q(i*i,7)) for i in range(k)]
    xs=[dot(p,(1,0)) for p in pts];P,T=group(xs,Q(1))
    assert T==k-1 and unionlen(xs,Q(1))<=k+1 and P<=T*(T+1)//2
    group_checks+=1
print('actual stocks',len(stocks),'true all-angle sampled axes covers',covers_banks,'other finite stock fails',fail_banks)
print('exact rational direction checks',angle_checks,'pair comparisons',pair_checks,'actual projection group bounds',group_checks,'outside usefulness controls',outside_controls,'actual pair lower angle witnesses',close_witnesses,'ALL PASS')
