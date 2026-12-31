# Exact dyadic comb guard intervals and active-block anchor containment.
from fractions import Fraction as F
from collections import defaultdict
from itertools import combinations,product
from math import floor
total_demands=total_blocks=0
for m,r in [(4,8),(6,10),(10,12),(16,16)]:
    M=4*m*m;beta=[M*i+i*i for i in range(m)]
    K=3
    while 2**K<100*(1+max(beta)):K+=1
    anchors=[F(1,8)+F(v,2**K) for v in beta]
    delta=F(1,2**(K+10));rho=32
    t=[F(0)]+[delta/F(rho**l) for l in range(1,r+1)]
    points=sorted((a+t[l],i,l) for i,a in enumerate(anchors) for l in range(1,r+1))
    theta=[v for v,i,l in points];idx={(i,l):j for j,(v,i,l) in enumerate(points)}
    demands=[]
    for i,j in combinations(range(m),2):
        for l in range(2,r):
            a=idx[(i,l)];b=idx[(j,l)]
            assert b-a>1
            # Exact actual adjacent Voronoi endpoints, as a doubled-axis interval.
            lo=(theta[a-1]+theta[a]+theta[b-1]+theta[b])/2
            hi=(theta[a+1]+theta[a]+theta[b+1]+theta[b])/2
            assert lo==anchors[i]+anchors[j]+t[l]+t[l+1]
            assert hi==anchors[i]+anchors[j]+t[l]+t[l-1]
            demands.append((lo,hi))
    demands.sort()
    assert all(a[1]<=b[0] for a,b in zip(demands,demands[1:]))
    # Examine every fine scale containing any active block; beyond this bound
    # mesh is smaller than one third of all actual adjacent separations.
    kmax=K+10+5*r+6
    coarse=0;fine=0;corepairs=set()
    for k in range(kmax+1):
        h=F(1,2**k);B=2**k
        active=[]
        for off in [F(0),F(1,3),F(2,3)]:
            occ=defaultdict(list)
            for p in points:occ[floor(p[0]/h-off)%B].append(p)
            centers={(i+d)%B for i in occ for d in [-1,0,1]}
            for i in centers:
                block=[p for j in {(i-1)%B,i,(i+1)%B} for p in occ[j]]
                if len(block)<3:continue
                if k>=K+3:
                    groups={g for _,g,_ in block}
                    assert len(groups)==1
                    group=next(iter(groups));a=anchors[group]
                    pmin=min(x for x,_,_ in block)
                    assert pmin-a<h/3
                    corebin=floor(a/h-off)%B
                    assert corebin in {(i-1)%B,i,(i+1)%B}
                    # Fine active blocks are far from the circle wrap.
                    lo=(i-1+off)*h;hi=(i+2+off)*h
                    assert lo<=a<hi
                    active.append((group,lo,hi));fine+=1
                else:
                    active.append(None)
        if k<K+3:
            coarse+=len(active)**2
            assert len(active)<=18*m
        else:
            for A,C in product(active,repeat=2):
                gi,lo,hi=A;gj,lo1,hi1=C
                x=anchors[gi]+anchors[gj]
                assert lo+lo1<=x<hi+hi1
                corepairs.add(tuple(sorted((gi,gj))))
    assert len(corepairs)<=m*(m+1)//2
    print("m",m,"r",r,"real disjoint demands",len(demands),"coarse window bound",coarse,
          "fine anchor-pair types",len(corepairs),"fine active blocks",fine)
    total_demands+=len(demands);total_blocks+=fine
print("Total exact demands:",total_demands,"Total fine anchor-block containments:",total_blocks)
