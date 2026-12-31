#!/usr/bin/env python3
"""Exact finite interval checks for monotone heavy-coordinate redesign and endpoint forcing."""
from fractions import Fraction as F
from random import Random
from functools import lru_cache
from math import comb
r=Random(877340)
ordinary=uncovered=tailchecks=coverage=forced=gray=exactnodes=bandmoves=bandchecks=pitchecks=0

def contains(a,b,x):return a<x<b
def greedy(rows):
    remain=list(rows);sol=[]
    while remain:
        e=min(b for a,b,*_ in remain)
        group=[rr for rr in remain if rr[0]<e]
        x=(max(rr[0] for rr in group)+e)/2
        sol.append(x)
        remain=[rr for rr in remain if not contains(rr[0],rr[1],x)]
    return sol

for _ in range(420):
    sols=[(F(r.randrange(0,70),10),) for k in range(r.randrange(8,50))]
    intervals=[(a,F(r.randrange(int(a*10)+1,101),10)) for a, in sols]
    X=greedy(intervals) # scalar locations BEFORE actual thresholds.
    rows=[(a,b,F(r.randrange(1,101),100)) for a,b in intervals]
    U=[F(r.randrange(1,101),100)**6 for x in X]
    V=U[:];unc=[]
    for a,b,T in rows:
        inds=[j for j,x in enumerate(X) if contains(a,b,x)]
        assert inds
        if not any(U[j]<=T for j in inds):
            unc.append(T);uncovered+=1
            j=inds[0];V[j]=min(V[j],T/2)
    for e in [F(1,k) for k in (2,5,10,50,100,1000)]:
        assert sum(v<e for v in V)<=sum(u<e for u in U)+sum(t<2*e for t in unc)
        tailchecks+=1
    W=[v*F(r.randrange(26,50),100) for v in V]
    assert all(0<u<1 for u in W)
    for a,b,T in rows:
        assert any(contains(a,b,x) and u<=T for x,u in zip(X,W))
        coverage+=1
        # Every occupied disjoint unit subblock inside I forces a distinct
        # selected hit in it (other requests only, by excluding equality).
        k=int(b-a);K=0
        for j in range(k):
            q=a+j
            if any((aa,bb)!=(a,b) and q<=aa<bb<=q+1 for aa,bb in intervals):
                K+=1
        assert sum(contains(a,b,x) for x in X)>=K;forced+=1
    ordinary+=1

def allows(row,x,u):
    a,b,sg,t=row
    return contains(a,b,x) and (u<=t if sg=='+' else u>=t)
def exact(rows):
    endpoints=sorted({v for a,b,sg,t in rows for v in (a,b)})
    xs=[(a+b)/2 for a,b in zip(endpoints,endpoints[1:])]
    us=sorted({F(0),F(1)}|{t for a,b,sg,t in rows})
    masks={}
    for x in xs:
        for u in us:
            z=sum(1<<i for i,row in enumerate(rows) if allows(row,x,u))
            if z:masks[z]=(x,u)
    kept=[]
    for z in sorted(masks,key=lambda z:z.bit_count(),reverse=True):
        if not any(z&~w==0 for w in kept):kept.append(z)
    cand=[[m for m in kept if m>>i&1] for i in range(len(rows))]
    @lru_cache(None)
    def dp(mask):
        if not mask:return ()
        i=min((j for j in range(len(rows)) if mask>>j&1),key=lambda j:len(cand[j]))
        return min(((z,)+dp(mask&~z) for z in cand[i]),key=len)
    sol=dp((1<<len(rows))-1)
    return [masks[z] for z in sol],dp.cache_info().currsize

t0=F(1,10)
for k in range(120):
    rows=[]
    for _ in range(r.randrange(8,20)):
        a=F(r.randrange(0,70),10);b=F(r.randrange(int(a*10)+1,81),10)
        sg=r.choice(['+','-'])
        inward=F(r.choice([1,2,4,8,9,12,25,50,75,80]),100)
        t=inward if sg=='+' else 1-inward
        rows.append((a,b,sg,t))
    bank,nodes=exact(rows);exactnodes+=nodes
    result=[list(z) for z in bank]
    middle=[i for i,(x,u) in enumerate(bank) if t0<=u<=1-t0]
    for sg in ('+','-'):
        idx=[i for i,(x,u) in enumerate(bank) if (u<t0 if sg=='+' else u>1-t0)]
        U={i:t0*F(r.randrange(1,100),100)**6 for i in idx};V=U.copy()
        unc=[]
        for a,b,sign,t in rows:
            if sign!=sg:continue
            inward=t if sg=='+' else 1-t
            if inward>=t0:continue
            candidates=[i for i in idx if contains(a,b,bank[i][0])]
            assert candidates
            # Force same-band hits in occupied, disjoint smaller subblocks.
            K=0
            for j in range(int(b-a)):
                q=a+j
                if any(ss==sg and (tt if sg=='+' else 1-tt)<t0
                       and q<=aa<bb<=q+1 and (aa,bb)!=(a,b)
                       for aa,bb,ss,tt in rows):K+=1
            assert len(candidates)>=K;bandchecks+=1
            if not any(U[i]<=inward for i in candidates):
                unc.append(inward);i=candidates[0];V[i]=min(V[i],inward/2)
        for e in (t0/2,t0/5,t0/30):
            assert sum(v<e for v in V.values())<=sum(u<e for u in U.values())+sum(t<2*e for t in unc)
            tailchecks+=1
        for i,v in V.items():
            w=v*F(r.randrange(26,50),100)
            assert 0<w<t0
            result[i][1]=w if sg=='+' else 1-w;bandmoves+=1
    assert all(result[i]==list(bank[i]) for i in middle)
    assert len(result)==len(bank)
    assert all(0<u<1 for x,u in result)
    for row in rows:
        assert any(allows(row,*z) for z in result)
        coverage+=1
    gray+=1

# Exact PIT comparison for an atomic threshold law whose cumulative
# values are sixth powers of rational z_i. alpha=1/6, and
# integral_0^1 (1-p x^(1/6))^k dx = integral_0^1 6 y^5(1-p y)^k dy.
for _ in range(250):
    zs=sorted({F(1)}|{F(r.randrange(1,20),20) for j in range(r.randrange(1,12))})
    masses=[z**6-(zs[i-1]**6 if i else F(0)) for i,z in enumerate(zs)]
    assert sum(masses)==1
    p=F(r.randrange(1,7),8)
    for k in range(8):
        lhs=sum(m*(1-p*z)**k for m,z in zip(masses,zs))
        rhs=sum(F(6,6+j)*comb(k,j)*(-p)**j for j in range(k+1))
        assert lhs<=rhs
        pitchecks+=1
print("MATCH",ordinary,uncovered,tailchecks,coverage,forced,gray,exactnodes,bandmoves,bandchecks,pitchecks)
