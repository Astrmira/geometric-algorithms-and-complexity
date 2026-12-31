#!/usr/bin/env python3
"""Exact interval/private-hit motif and common-capacity bookkeeping controls."""
from fractions import Fraction as F
from random import Random

r=Random(707532)
hchecks=categorychecks=stocks=packchecks=modified=coverchecks=probchecks=0

def intersects(a,b,c,d):return max(a,c)<min(b,d)
def contains(a,b,c,d):return a<=c and d<=b
def bad(a,b,z):
    return intersects(a,b,z+2,z+3) and not contains(a,b,z,z+1) and not contains(a,b,z+4,z+5)
def hit(a,b,x):return a<x<b

# Check the finite-category geometry, including equal boundary coordinates.
grid=[F(i,3) for i in range(-15,31)]
for a in grid:
    for b in grid:
        if a>=b:continue
        H=bad(a,b,F(0))
        if H:
            assert 0<=a<b<=5
            hchecks+=1
        T=contains(F(2),F(3),a,b)
        gm=contains(F(0),F(1),a,b)
        gp=contains(F(4),F(5),a,b)
        if T:assert H
        if gm or gp:assert not H
        categorychecks+=1

# Exact unmarked transversal and independent disjoint-interval packing DP.
def greedy(rows):
    remain=list(rows)
    sol=[]
    while remain:
        e=min(b for a,b,col in remain)
        group=[r0 for r0 in remain if r0[0]<e]
        x=(max(a for a,b,c in group)+e)/2
        assert all(hit(a,b,x) for a,b,c in group)
        sol.append(x)
        remain=[r0 for r0 in remain if not hit(r0[0],r0[1],x)]
    return sol

def packing(rows):
    rows=sorted(rows,key=lambda z:z[1])
    f=[1]*len(rows)
    for j,(a,b,c) in enumerate(rows):
        f[j]=1+max([f[i] for i in range(j) if rows[i][1]<=a] or [0])
    return max(f or [0])

for case in range(500):
    active=[F(5*i) for i in range(r.randrange(1,5))]
    rows=[]
    target={}
    for j,z in enumerate(active):
        # Distinct compatible alternatives for the central request;
        # universal color 0 serves everything.
        a=z+F(r.randrange(21,24),10);b=z+F(r.randrange(26,30),10)
        row=(a,b,j+1);rows.append(row);target[z]=row
        for lo in (z,z+4):
            aa=lo+F(r.randrange(1,4),10);bb=lo+F(r.randrange(6,10),10)
            rows.append((aa,bb,100+r.randrange(8)))
    # Add arbitrary long and short intervals, subject only to the absence
    # of any extra bad interval in each successful motif segment.
    end=active[-1]+5
    for _ in range(60):
        a=F(r.randrange(0,int(end*10)),10)
        b=F(r.randrange(int(a*10)+1,int(end*10)+1),10)
        if any(bad(a,b,z) for z in active):continue
        rows.append((a,b,100+r.randrange(15)))
    sol=greedy(rows);assert len(sol)==packing(rows);packchecks+=1
    colors=[0]*len(sol)
    guardindices=[]
    for j,z in enumerate(active):
        a,b,c=target[z]
        q=next(i for i,x in enumerate(sol) if hit(a,b,x))
        assert colors[q]==0
        colors[q]=c;modified+=1
        for lo in (z,z+4):
            i=next(i for i,x in enumerate(sol) if lo<x<lo+1)
            guardindices.append(i)
    assert all(colors[i]==0 for i in guardindices)
    # True exact color coverage after all target modifications.
    for a,b,c in rows:
        assert any(hit(a,b,x) and (color==0 or color==c)
                   for x,color in zip(sol,colors))
        coverchecks+=1
    stocks+=1

# Exact expected-capacity normalization arithmetic for arbitrary positive
# motif probabilities and bounded scalar pushforward densities.
for _ in range(1000):
    B=r.randrange(10,1000);n=B//5
    p=F(r.randrange(1,100),101)
    rho=F(r.randrange(1,200),71)
    alpha=p/(10*rho)*F(r.randrange(1,10),10)
    q=alpha*rho/(F(n,B)*p)
    assert 0<q<=1
    assert F(n,B)*p*q==alpha*rho
    probchecks+=1
print("MATCH",hchecks,categorychecks,stocks,packchecks,modified,coverchecks,probchecks)
