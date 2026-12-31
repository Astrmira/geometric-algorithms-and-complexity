# Exact local birth detection, physical direction-grid coverage, conflict degree controls.
from fractions import Fraction as F
from collections import Counter,defaultdict
from itertools import product
from bisect import bisect_right
from random import Random
rng=Random(20261231)
checks=covered=edgeschecked=0
for b in [2,3,5]:
    for n in [3,7,15,30,60]:
        Bmax=b**10
        th=sorted(F(i,Bmax)+F(1,3*Bmax) for i in rng.sample(range(Bmax),n))
        V=[];birth=[]
        for i,t in enumerate(th):
            prev=th[i-1] if i else th[-1]-1
            nxt=th[i+1] if i<n-1 else th[0]+1
            gl,gr=t-prev,nxt-t;g=max(gl,gr)
            k=0;h=F(1)
            while g<=h/b:k+=1;h/=b
            birth.append(k);V.append(((prev+t)/2,(t+nxt)/2))
        grid=set()
        for k in range(max(birth)+2):
            B=b**k;h=F(1,B)
            bins=defaultdict(list)
            for i,t in enumerate(th):bins[int(t*B)].append(i)
            act=set();br=set()
            for center in {((i+r)%B) for i in bins for r in [-1,0,1]}:
                J={(center+r)%B for r in [-1,0,1]}
                block=[i for j in J for i in bins[j]]
                if len(block)>=3:act.add(center)
                for i in bins.get(center,[]):
                    p=th[i]
                    forward=[((th[j]-p)%1,j) for j in block if j!=i and (th[j]-p)%1<=h]
                    backward=[((p-th[j])%1,j) for j in block if j!=i and (p-th[j])%1<=h]
                    local=False
                    if forward and backward and len(block)>=3:
                        q,j=min(forward);r,l=min(backward)
                        if j!=l and h/b<max(q,r)<=h:
                            local=True
                            assert j==(i+1)%n and l==(i-1)%n
                    assert local==(birth[i]==k)
                    checks+=1
                    if local:br.add(center)
            for s in {(i+j)%B for i in br for j in act}:
                lo=F(s,B)-h/(2*b);hi=F(s+2,B)+h/(2*b)
                step=h/(8*b)
                while lo<=hi:
                    grid.add(lo%1);lo+=step
        lift=[v+d for d in [-2,-1,0,1,2] for v in sorted(grid)]
        for i in range(n):
            for j in range(i+2,n):
                if i==0 and j==n-1:continue
                lo=V[i][0]+V[j][0];hi=V[i][1]+V[j][1]
                ix=bisect_right(lift,lo)
                assert ix<len(lift) and lift[ix]<hi
                covered+=1
# For each residue, ordered center-pair events conflict only through local bins.
maxdeg=0
for B in range(1,81):
    J=[{(i+r)%B for r in [-1,0,1]} for i in range(B)]
    assert all(sum(bool(x&y) for y in J)<=5 for x in J)
    for s in range(B):
        events=[J[i]|J[(s-i)%B] for i in range(B) if not J[i]&J[(s-i)%B]]
        deg=[sum(bool(x&y) for y in events)-1 for x in events]
        if deg:maxdeg=max(maxdeg,max(deg))
        assert all(x<=20 for x in deg)
        edgeschecked+=len(deg)
print("Exact local birth checks:",checks)
print("Exact physical direction-grid pair coverage:",covered)
print("Conflict-degree checks:",edgeschecked,"maximum degree:",maxdeg)
