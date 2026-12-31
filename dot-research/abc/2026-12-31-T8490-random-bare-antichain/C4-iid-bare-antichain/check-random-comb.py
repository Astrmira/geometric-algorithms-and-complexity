# Rational singleton-depth matching and exceptional-slot anchor tests.
from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict
from random import Random
from math import floor
rng=Random(20261231)
total_demands=activeblocks=anchors_checked=0
for m,r in [(4,18),(6,22),(8,28)]:
    M=4*m*m;beta=[M*i+i*i for i in range(m)]
    K=3
    while 2**K<100*(1+max(beta)):K+=1
    a0=F(1,8);s=F(1,2**16)
    core=[a0+s*F(v,2**K) for v in beta]
    delta=s/F(2**(K+10));rho=32;eta=F(1,100)
    pts=[];counts={}
    for i,a in enumerate(core):
        for l in range(1,r+1):
            count=rng.choice([0,1,1,1,1,1,3])
            counts[i,l]=count
            t=delta/F(rho**l)
            for j in range(count):
                pos=a+t*(1+eta*F(j+1,count+1))
                pts.append((pos,i,l,j))
    pts.sort();theta=[v[0] for v in pts];index={(i,l,j):q for q,(_,i,l,j) in enumerate(pts)}
    demands=[]
    for i,j in combinations(range(m),2):
        ls=[l for l in range(1,r+1) if counts[i,l]==counts[j,l]==1]
        for l in ls[1:-1:2]:
            p=index[i,l,0];q=index[j,l,0]
            assert q-p>1
            assert pts[p-1][1]==pts[p+1][1]==i
            assert pts[q-1][1]==pts[q+1][1]==j
            lo=(theta[p-1]+theta[p]+theta[q-1]+theta[q])/2
            hi=(theta[p+1]+theta[p]+theta[q+1]+theta[q])/2
            demands.append((lo,hi))
    demands.sort()
    assert all(a[1]<=b[0] for a,b in zip(demands,demands[1:]))
    # Fine blocks with two-slot observations must contain the core. One-slot
    # active blocks instead contain an exceptional sample observation.
    ex={v for v,i,l,j in pts if counts[i,l]>=3}
    anchors=set(core)|ex
    kmin=16+K+3;kmax=16+K+10+5*r+15
    for k in range(kmin,kmax+1):
        h=F(1,2**k)
        for off in [F(0),F(1,3),F(2,3)]:
            occ=defaultdict(list)
            for q in pts:occ[floor(q[0]/h-off)].append(q)
            for d in {i+j for i in occ for j in [-1,0,1]}:
                block=sum((occ.get(q,[]) for q in [d-1,d,d+1]),[])
                if len(block)<3:continue
                group={p[1] for p in block}
                assert len(group)==1
                i=next(iter(group));slots={p[2] for p in block}
                lo=(d-1+off)*h;hi=(d+2+off)*h
                if len(slots)>=2:
                    assert lo<=core[i]<hi
                    a=core[i]
                else:
                    a=block[0][0];assert a in ex and lo<=a<hi
                assert a in anchors
                anchors_checked+=1
                activeblocks+=1
    total_demands+=len(demands)
    print("m",m,"r",r,"actual points",len(pts),"matched singleton demands",len(demands),"exceptional observation anchors",len(ex))
print("Exact distinct physical demands:",total_demands,"Exact fine-block anchor certificates:",anchors_checked)
