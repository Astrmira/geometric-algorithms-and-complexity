#!/usr/bin/env python3
from itertools import combinations,product
from collections import defaultdict,Counter
from fractions import Fraction as F
from math import gcd
import random,json
def linekey(p,q):
    d=[b-a for a,b in zip(p,q)];g=gcd(*d);d=[x//g for x in d]
    if next(x for x in d if x)!=abs(next(x for x in d if x)):d=[-x for x in d]
    return tuple(d),tuple(d[i]*p[j]-d[j]*p[i] for i,j in combinations(range(len(p)),2))
def run(P,U,V,known=()):
    L=defaultdict(set)
    for i,j in combinations(range(len(P)),2):L[linekey(P[i],P[j])].update((i,j))
    L={k:sorted(v,key=lambda i:P[i][next(j for j,x in enumerate(k[0]) if x)]) for k,v in L.items() if len(v)>=3}
    incident=defaultdict(dict);rinc=0
    for k,I in L.items():
        c=next(j for j,x in enumerate(k[0]) if x);a,b=I[0],I[-1]
        for i in I[1:-1]:
            t=F(P[b][c]-P[i][c],P[b][c]-P[a][c]);assert 0<t<1
            assert all(t*x+(1-t)*y==z for x,y,z in zip(P[a],P[b],P[i]))
            incident[i][k]=(t*U[a]+(1-t)*U[b]-U[i],t*V[a]+(1-t)*V[b]-V[i]);rinc+=1
    eligible={}
    for i,B in incident.items():
        zero=[k for k,z in B.items() if z==(0,0)]
        if zero:
            # Conservative: one zero vector may be eligible; all other choices fail.
            good=set(zero) if len(zero)==1 else set()
        else:
            good=set()
            for k,(a,b) in B.items():
                values=[-b*x+a*y for j,(x,y) in B.items() if j!=k]
                if all(x>0 for x in values) or all(x<0 for x in values):good.add(k)
        assert len(good)<=2;eligible[i]=good
    C={k for k,I in L.items() if all(k in eligible[i] for i in I[1:-1])}
    mass=sum(len(L[k])-2 for k in C)
    assert mass<=2*len(P)
    assert set(known)<=C
    return dict(vertices=len(P),dimension=len(P[0]),richLines=len(L),rawInteriorIncidences=rinc,eligibleLines=len(C),eligibleInteriorMass=mass,explicitStrictLines=len(known))
def hash_lines(k,d):
    P=list(product(range(1,k+1),repeat=d));rad=k+1
    U0=[sum(p[j]*rad**j for j in range(d) if j!=0) for p in P]
    V0=[sum(p[j]*rad**j for j in range(d) if j!=1) for p in P]
    U=[x*x for x in U0];V=[x*x for x in V0];known=set();signs=0
    for H in (U0,V0):
        groups=defaultdict(list)
        for i,x in enumerate(H):groups[x].append(i)
        for c,I in groups.items():
            assert len(I)==k;key=linekey(P[I[0]],P[I[1]])
            assert key not in known;known.add(key)
            assert all(((H[i]-c)**2==0)==(i in I) for i in range(len(P)));signs+=len(P)
    z=run(P,U,V,known);z.update(kind='two squares',k=k,physicalStrictSigns=signs)
    assert len(known)==2*len(P)//k
    return z
R=random.Random(282321)
for k,d in ((3,2),(4,2),(8,2),(16,2),(3,3),(5,3),(3,4)):
    print(json.dumps(hash_lines(k,d),sort_keys=True),flush=True)
    P=list(product(range(1,k+1),repeat=d))
    print(json.dumps(dict(kind='random arbitrary features',k=k,**run(P,[R.randrange(-1000,1001) for _ in P],[R.randrange(-1000,1001) for _ in P])),sort_keys=True),flush=True)
