#!/usr/bin/env python3
"""Exact Fourier-Motzkin verification of fixed-ratio trace chambers."""
from fractions import Fraction as F
from itertools import combinations,product
from random import Random
rng=Random(20261229)
def det(M):
    M=[list(map(F,row)) for row in M];n=len(M);d=F(1)
    for j in range(n):
        piv=next((k for k in range(j,n) if M[k][j]),None)
        if piv is None:return F(0)
        if piv!=j:M[j],M[piv]=M[piv],M[j];d=-d
        q=M[j][j];d*=q
        for k in range(j+1,n):
            a=M[k][j]/q
            for h in range(j+1,n):M[k][h]-=a*M[j][h]
            M[k][j]=0
    return d
def critical(P):
    C=set()
    for ids in combinations(P,4):
        A=det([(x,y,1,x*x) for x,y in ids])
        B=det([(x,y,1,y*y) for x,y in ids])
        if A and -B/A>0:C.add(-B/A)
    return sorted(C)
def feasible(P,r,mask):
    # All rows strict a·(C,D,E)+b > 0.
    eq=[]
    for i,(x,y) in enumerate(P):
        s=-1 if mask>>i&1 else 1
        eq.append((s*x,s*y,F(s),s*(r*x*x+y*y)))
    for j in range(3):
        pos=[row for row in eq if row[0]>0]
        neg=[row for row in eq if row[0]<0]
        eq0=[row[1:] for row in eq if row[0]==0]
        for p,n in product(pos,neg):
            eq0.append(tuple(p[0]*y-n[0]*x for x,y in zip(p[1:],n[1:])))
        # Positive scaling normalization of rows, eliminate duplicates.
        out=set()
        for row in eq0:
            if all(a==0 for a in row[:-1]):
                if row[-1]<=0:return False
                continue
            z=next(abs(a) for a in row if a)
            out.add(tuple(a/z for a in row))
        eq=list(out)
    return all(row[0]>0 for row in eq)
def palette(P,r):return {mask for mask in range(1<<len(P)) if feasible(P,r,mask)}
stocks=[]
stocks.append([(F(x),F(y)) for x,y in [(0,0),(1,0),(2,0),(0,1),(1,2),(2,3)]])
stocks.append([(F(x),F(y)) for x,y in [(-2,-1),(-1,3),(0,0),(1,-2),(2,1),(3,3)]])
while len(stocks)<8:
    P=sorted(set((F(rng.randint(-6,6),rng.randint(1,3)),F(rng.randint(-6,6),rng.randint(1,3))) for j in range(8)))
    if len(P)>=6:stocks.append(P[:6])
checks=0;cells=0;critcount=0;extreme=0
for P in stocks:
    roots=critical(P);critcount+=len(roots)
    H=2**(24*8+5)
    assert all(1/F(H)<=r<=H for r in roots)
    assert all(v-u>=F(1,H*H) and (v-u)/v>=F(1,H**3) for u,v in zip(roots,roots[1:]))
    if not roots:
        rs=[(F(1,5),F(5))]
    else:
        rs=[(roots[0]/2,roots[0]/5)]
        rs += [(a+(b-a)/3,a+2*(b-a)/3) for a,b in zip(roots,roots[1:])]
        rs += [(roots[-1]+1,roots[-1]*5+2)]
    T0=T1=None;n=0
    for i,(r,s) in enumerate(rs):
        a=palette(P,r);b=palette(P,s)
        assert a==b
        if i==0:T0=a
        if i==len(rs)-1:T1=a
        checks+=2*(1<<len(P));cells+=1
    lo=palette(P,F(1,2**200));hi=palette(P,F(2**200))
    assert lo==T0 and hi==T1
    checks+=2*(1<<len(P));extreme+=2
    for r in roots:
        p=palette(P,r)
        # All strict sign patterns at a critical parameter persist in both adjacent open cells.
        idx=roots.index(r)
        left=palette(P,rs[idx][0]);right=palette(P,rs[idx+1][0])
        assert p<=left and p<=right
        checks+=3*(1<<len(P))
    print("stock",len(P),"critical ratios",len(roots),"open cells",len(rs),"tail trace counts",len(lo),len(hi))
print("TOTAL critical ratios",critcount,"open-cell palette equalities",cells,"extreme tail equalities",extreme,"exact strict subset feasibility checks",checks)
