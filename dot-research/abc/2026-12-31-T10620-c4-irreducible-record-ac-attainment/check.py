#!/usr/bin/env python3
"""Exact finite irreducible-poset, colored optimum and narrow-width controls."""
from fractions import Fraction as F
from itertools import product
from functools import lru_cache
from random import Random
r=Random(793083)
stocks=chains=pruned=optchecks=nodes=assigned=coverage=narrowchecks=pairchecks=pitchecks=0

def cont(a,b,c,d):return a<=c<d<=b
def inter(a,b,c,d):return max(a,c)<min(b,d)
def threshold(row):
    a,b,sg,t=row;return t if sg=='+' else 1-t
def dom(x,y):
    a,b,sg,t=x;c,d,ss,u=y
    return sg==ss and cont(c,d,a,b) and threshold(x)<=threshold(y) and ((a,b)!=(c,d) or threshold(x)<threshold(y))
def allows(row,x,u):
    a,b,sg,t=row
    return a<x<b and (u<=t if sg=='+' else u>=t)
def exact(rows):
    ep=sorted({v for a,b,sg,t in rows for v in (a,b)})
    xs=[(a+b)/2 for a,b in zip(ep,ep[1:])]
    us=sorted({F(0),F(1)}|{t for a,b,sg,t in rows})
    masks={}
    for x in xs:
        for u in us:
            z=sum(1<<i for i,row in enumerate(rows) if allows(row,x,u))
            if z:masks[z]=x,u
    kept=[]
    for z in sorted(masks,key=lambda z:z.bit_count(),reverse=True):
        if not any(z&~q==0 for q in kept):kept.append(z)
    cand=[[m for m in kept if m>>i&1] for i in range(len(rows))]
    @lru_cache(None)
    def dp(mask):
        if not mask:return ()
        i=min((j for j in range(len(rows)) if mask>>j&1),key=lambda j:len(cand[j]))
        return min(((m,)+dp(mask&~m) for m in cand[i]),key=len)
    sol=dp((1<<len(rows))-1)
    return [masks[m] for m in sol],dp.cache_info().currsize

for case in range(420):
    N=r.randrange(5,19)
    endpoints=list(range(2*N))
    r.shuffle(endpoints)
    rows=[]
    for i in range(N):
        a,b=map(F,sorted(endpoints[2*i:2*i+2]))
        sg=r.choice(['+','-']) if case%3 else '+'
        # Opposite sign thresholds cannot tie exactly (odd vs even).
        t=F(2*r.randrange(1,10)+(1 if sg=='+' else 0),21)
        rows.append((a,b,sg,t))
    irr=[row for row in rows if not any(dom(q,row) for q in rows)]
    pruned+=len(rows)-len(irr)
    # Every nonminimal has a concrete dominance chain to a minimal.
    for row in rows:
        q=row
        for step in range(N):
            nxt=next((v for v in rows if dom(v,q)),None)
            if nxt is None:break
            q=nxt
        assert q in irr and row[2]==q[2]
        assert cont(row[0],row[1],q[0],q[1]) and threshold(q)<=threshold(row)
        chains+=1
    full,n=exact(rows);reduced,m=exact(irr)
    nodes+=n+m
    assert len(full)==len(reduced);optchecks+=1
    buckets=[[] for _ in full]
    for q in irr:
        j=next(i for i,(x,u) in enumerate(full) if allows(q,x,u))
        buckets[j].append(q);assigned+=1
    assert all(buckets)
    widths=[];output=[]
    for (x,u),rr in zip(full,buckets):
        lo=max([q[3] for q in rr if q[2]=='-'] or [F(0)])
        hi=min([q[3] for q in rr if q[2]=='+'] or [F(1)])
        assert lo<=u<=hi and lo<hi
        width=hi-lo;widths.append(width)
        z=lo+width*F(r.randrange(25,76),100)
        assert 0<z<1 and all(allows(q,x,z) for q in rr)
        output.append((x,z))
    assert len(output)==len(full)
    for row in rows:
        assert any(allows(row,x,u) for x,u in output)
        coverage+=1
    for L,e in product((F(2),F(5),F(20)),(F(1,5),F(1,10),F(1,21))):
        longs=sum(q[1]-q[0]>L for q in irr)
        lows=sum(q[1]-q[0]<=L and threshold(q)<e for q in rows)
        pairs=sum(a[2]=='+' and b[2]=='-' and
                  a[1]-a[0]<=L and b[1]-b[0]<=L and
                  inter(a[0],a[1],b[0],b[1]) and abs(a[3]-b[3])<e
                  for a in rows for b in rows)
        assert sum(w<e for w in widths)<=longs+lows+pairs
        narrowchecks+=1;pairchecks+=pairs
    stocks+=1

# Exact PIT domination for arbitrary atomic CDFs by integrating a
# decreasing polynomial of Z=H(T) against uniform.
for _ in range(240):
    masses0=[r.randrange(1,30) for k in range(r.randrange(2,14))]
    n=sum(masses0);masses=[F(x,n) for x in masses0]
    H=[];z=F(0)
    for m in masses:
        z+=m;H.append(z)
    for k in range(1,20):
        assert sum(m*(1-z)**k for m,z in zip(masses,H))<=F(1,k+1)
        pitchecks+=1

print("MATCH",stocks,chains,pruned,optchecks,nodes,assigned,coverage,narrowchecks,pairchecks,pitchecks)
