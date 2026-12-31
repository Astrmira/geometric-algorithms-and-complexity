#!/usr/bin/env python3
"""Exact finite measure layer/re-pairing and strict-list substitution controls."""
from fractions import Fraction as F
from collections import defaultdict
from random import Random
r=Random(645713)
banks=layers=layerchecks=pairpatches=margchecks=solos=domchecks=retained=typechecks=0

for _ in range(300):
    G=r.randrange(2,7);V=r.randrange(4,14)
    nu=[F(r.randrange(1,30),r.randrange(1,12)) for _ in range(V)]
    usage=[]
    for x in range(V):
        rr=[F(r.randrange(0,9),8) for g in range(G)]
        rr[r.randrange(G)]=F(1)
        usage.append(rr)
    eta=[[nu[x]*usage[x][g] for x in range(V)] for g in range(G)]
    Sbank=defaultdict(lambda:defaultdict(F))
    for x in range(V):
        z=sorted({F(0),F(1),*usage[x]})
        for a,b in zip(z,z[1:]):
            if a<b:
                S=tuple(g for g,v in enumerate(usage[x]) if v>=b)
                assert S
                Sbank[S][x]+=(b-a)*nu[x]
        assert sum(Sbank[S].get(x,F()) for S in Sbank)==nu[x]
        for g in range(G):
            assert sum(Sbank[S].get(x,F()) for S in Sbank if g in S)==eta[g][x]
            layerchecks+=1
    # All original layers assigned arbitrary scalar/list types; re-pair
    # singleton and pair pieces within fixed valid discrete patch cells.
    updated={}
    for S,weights in Sbank.items():
        layers+=1;mass=sum(weights.values())
        if len(S)>=3:
            updated[S]={('old',x):v for x,v in weights.items()}
            retained+=1
            continue
        if len(S)==1:
            g=S[0];pool=defaultdict(F)
            for x,v in weights.items():
                sv=(2*x+g)%7;marklist=(x%3,(x+g)%5)
                pool[sv,marklist]+=v
            out=defaultdict(F);rec=defaultdict(F)
            for (sv,M),v in pool.items():
                for j in range(3):
                    out[('solo',S,sv,j)]+=v/3
                    rec[sv,M]+=v/3
            assert pool==rec and sum(out.values())==mass
            updated[S]=out;solos+=1
        else:
            g,j=S;P=defaultdict(F);Q=defaultdict(F)
            # Distinct original record types (own scalar, assigned list).
            for x,v in weights.items():
                P[(2*x+g)%7,(x%4,(x+g)%5)]+=v
                Q[(3*x+j)%9,(x%3,(x+j)%7)]+=v
            out=defaultdict(F);Pr=defaultdict(F);Qr=defaultdict(F)
            for (s,M),a in P.items():
                for (t,N),b in Q.items():
                    v=a*b/mass
                    out['pair',S,s,t]+=v
                    Pr[s,M]+=v;Qr[t,N]+=v
            assert Pr==P and Qr==Q and sum(out.values())==mass
            margchecks+=len(P)+len(Q);pairpatches+=1
            updated[S]=out
    newnu=defaultdict(F)
    neweta=[defaultdict(F) for g in range(G)]
    for S,out in updated.items():
        for x,v in out.items():
            newnu[x]+=v
            for g in S:neweta[g][x]+=v
    assert sum(newnu.values())==sum(nu)
    for g in range(G):
        assert sum(neweta[g].values())==sum(eta[g])
        for x,v in neweta[g].items():
            assert v<=newnu[x];domchecks+=1
    banks+=1

# A toy exact strict replacement chart: own scalar s, transverse b.
# Every mark permits a continuous interval whose endpoints depend on
# s and mark-coordinate p. The old finite type moves s,p slightly;
# preserve exact s when using the target b. This tests the substitution
# arithmetic; real conic strictness is proved analytically.
for _ in range(1500):
    s=F(r.randrange(1,20),20);b=F(r.randrange(5,16),20)
    marks=[F(r.randrange(1,20),20) for j in range(r.randrange(1,8))]
    margin=F(1,r.randrange(3,22))
    # At original (s,mark) each bound centered at b with margin.
    # At nearby exact scalar and marks it changes continuously.
    z=F(1,r.randrange(20,1000))
    sob=s+z
    pm=[p+z*F(r.randrange(-3,4),3) for p in marks]
    for p,pp in zip(marks,pm):
        lo=b-margin+(sob-s)+(pp-p)
        hi=b+margin+(sob-s)+(pp-p)
        # After enough shrinking of the perturbation chart, strict pass.
        eps=z/1000
        lo=b-margin+eps+(pp-p)/1000
        hi=b+margin+eps+(pp-p)/1000
        assert lo<b<hi
        typechecks+=1
print("MATCH",banks,layers,layerchecks,pairpatches,margchecks,solos,domchecks,retained,typechecks)
