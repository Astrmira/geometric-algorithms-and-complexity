#!/usr/bin/env python3
"""Exact finite colored interval controls for the shielded private-hit motif."""
from fractions import Fraction as F
from random import Random
from functools import lru_cache
r=Random(716241)
regularstocks=exactstocks=exactnodes=motifs=guardmoves=targetmoves=coverage=categories=probchecks=0

def zone(z,i):return z+2*i,z+2*i+1
def inter(a,b,c,d):return max(a,c)<min(b,d)
def cont(a,b,c,d):return a<=c and d<=b
def contains(a,b,x):return a<x<b
def serves(sign,th,u):return u<=th if sign=='+' else u>=th
signs=['-','+','-','+','-','+',None,'-','+','-','+','-','+']
plusguards=(1,8);minusguards=(4,11)
mods=plusguards+minusguards

def isbad(row,z):
    a,b,sg,t=row
    for i in mods:
        if sg==signs[i]:continue
        if inter(a,b,*zone(z,i)) and not cont(a,b,*zone(z,i-1)) and not cont(a,b,*zone(z,i+1)):
            return True
    if inter(a,b,*zone(z,6)):
        L,R=plusguards if sg=='+' else minusguards
        if not cont(a,b,*zone(z,L)) and not cont(a,b,*zone(z,R)):
            return True
    return False

def allows(row,x,u):
    a,b,sg,t=row;return contains(a,b,x) and serves(sg,t,u)

def make_stock(nsegments,extras):
    starts=[F(25*j) for j in range(nsegments)]
    rows=[];forced={}
    for z in starts:
        for i in range(13):
            a,b=zone(z,i)
            l=a+F(r.randrange(1,4),10);h=a+F(r.randrange(6,10),10)
            if i==6:
                sg=r.choice(['+','-']);t=F(r.randrange(2,9),10)
            else:
                sg=signs[i]
                t=F(r.randrange(1,4),10) if sg=='+' else F(r.randrange(7,10),10)
            row=(l,h,sg,t)
            rows.append(row);forced[z,i]=row
            if i!=6:assert not isbad(row,z)
            else:assert isbad(row,z)
    end=starts[-1]+25
    for j in range(extras):
        a=F(r.randrange(0,int(end*10)),10);b=F(r.randrange(int(a*10)+1,int(end*10)+1),10)
        row=(a,b,r.choice(['+','-']),F(r.randrange(1,10),10))
        if any(isbad(row,z) for z in starts):continue
        rows.append(row)
    return starts,rows,forced

def exact_cover(rows):
    endpoints=sorted({t for a,b,sg,u in rows for t in (a,b)})
    xs=[(a+b)/2 for a,b in zip(endpoints,endpoints[1:])]
    us=sorted({F(0),F(1)}|{u for a,b,sg,u in rows})
    masks={}
    for x in xs:
        for u in us:
            mask=sum(1<<i for i,row in enumerate(rows) if allows(row,x,u))
            if mask:masks[mask]=x,u
    # A mask subset of a larger available mask can be omitted.
    bank=sorted(masks,key=lambda z:z.bit_count(),reverse=True)
    kept=[]
    for m in bank:
        if not any(m&~x==0 for x in kept):kept.append(m)
    candidates=[[m for m in kept if m>>i&1] for i in range(len(rows))]
    @lru_cache(None)
    def dp(mask):
        if not mask:return ()
        # Fewest candidates pivot; remaining mask state exact.
        i=min((i for i in range(len(rows)) if mask>>i&1),key=lambda i:len(candidates[i]))
        return min(((m,)+dp(mask&~m) for m in candidates[i]),key=len)
    best=dp((1<<len(rows))-1)
    return [masks[m] for m in best],dp.cache_info().currsize

def modify(starts,rows,forced,bank):
    global motifs,guardmoves,targetmoves,coverage
    original=[list(x) for x in bank]
    assert all(any(allows(row,*x) for x in original) for row in rows)
    result=[x[:] for x in original]
    shieldids=[]
    targetids=[]
    for z in starts:
        ids={}
        for i in range(13):
            ids[i]=next(j for j,x in enumerate(original) if allows(forced[z,i],*x))
            assert contains(*zone(z,i),original[ids[i]][0])
        assert len(set(ids.values()))==13
        for i in mods:
            u=original[ids[i]][1]
            uL=original[ids[i-1]][1];uR=original[ids[i+1]][1]
            if signs[i]=='+':
                assert u<=F(3,10)<F(7,10)<=min(uL,uR)
                result[ids[i]][1]=F(0)
            else:
                assert max(uL,uR)<=F(3,10)<F(7,10)<=u
                result[ids[i]][1]=F(1)
            shieldids.extend([ids[i-1],ids[i+1]])
            guardmoves+=1
        row=forced[z,6];sg,t=row[2:]
        result[ids[6]][1]=t/2 if sg=='+' else (1+t)/2
        assert allows(row,*result[ids[6]])
        targetids.append(ids[6]);targetmoves+=1;motifs+=1
    assert all(result[i]==original[i] for i in shieldids)
    assert len(result)==len(bank)
    for row in rows:
        assert any(allows(row,*x) for x in result)
        coverage+=1

# Exact optimum in smaller stocks; finite endpoint/cost threshold bank
# includes every achievable interval/shape incidence and is exhaustive.
for k in range(90):
    starts,rows,forced=make_stock(1,18)
    bank,nodes=exact_cover(rows)
    exactnodes+=nodes;exactstocks+=1
    modify(starts,rows,forced,bank)

# Multiple simultaneous motifs, arbitrary long intervals and arbitrary
# valid covers (one per pair plus random overlapping optional hits).
for k in range(350):
    starts,rows,forced=make_stock(r.randrange(1,5),60)
    bank=[]
    for a,b,sg,t in rows:
        u=t*F(r.randrange(0,11),10) if sg=='+' else t+(1-t)*F(r.randrange(0,11),10)
        bank.append(((a+b)/2,u))
    for _ in range(8):
        bank.append((F(r.randrange(1,int((starts[-1]+25)*10)),10),F(r.randrange(11),10)))
    # Shuffle so selected real serving hit need not belong to the forced
    # request's individually constructed hit.
    r.shuffle(bank)
    modify(starts,rows,forced,bank)
    regularstocks+=1

# Check that every excluded category really lies in segment, and that
# required full zone intervals are admissible except the target category.
grid=[F(i,2) for i in range(-6,57)]
for a in grid:
    for b in grid:
        if a>=b:continue
        for sg in '+-':
            if isbad((a,b,sg,F(1,2)),F(0)):
                assert 0<=a<b<=25
            categories+=1

# Exact bounded-density motif probability normalization arithmetic.
for _ in range(1000):
    B=r.randrange(50,1000);N=r.randrange(1,100);n=B//25
    p=F(1,N)+F(N-1,N)*F(r.randrange(11),10);rho=F(r.randrange(1,100),7)
    alpha=F(1,50*N)/rho*F(r.randrange(1,10),10)
    q=alpha*rho/(F(n,B)*p)
    assert 0<q<=1 and F(n,B)*p*q==alpha*rho
    probchecks+=1
print("MATCH",regularstocks,exactstocks,exactnodes,motifs,guardmoves,targetmoves,coverage,categories,probchecks)
