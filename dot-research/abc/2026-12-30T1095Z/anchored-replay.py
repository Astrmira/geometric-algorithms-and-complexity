#!/usr/bin/env python3
"""Exact finite checks for centered-line hierarchy and anchored-empty decomposition."""
from itertools import combinations
from bisect import bisect_left
from fractions import Fraction as F
import random
INF=10**9
# Sample in an anchored slab, distance positive from entry side.
P=[(i+1,(7*i%13)+1) for i in range(12)]
assert len({x for x,y in P})==len({y for x,y in P})==len(P)
def rect_inventory(mask):
    # Return (far, low,high, unique defining indices)
    S=sorted((x,y,i) for i,(x,y) in enumerate(P) if mask>>i&1)
    records=[];Y=[]
    for x,y,i in S:
        j=bisect_left(Y,(y,-1))
        L=Y[j-1] if j else (-INF,-1)
        H=Y[j] if j<len(Y) else (INF,-1)
        records.append((x,L[0],H[0],sum(1<<k for k in (i,L[1],H[1]) if k>=0)))
        Y.insert(j,(y,i))
    Z=[(-INF,-1)]+Y+[(INF,-1)]
    for (l,i),(h,j) in zip(Z,Z[1:]):
        records.append((INF,l,h,sum(1<<k for k in (i,j) if k>=0)))
    assert len(records)==2*mask.bit_count()+1
    return records
allinv={}
for mask in range(1<<len(P)):
    for x,l,h,d in rect_inventory(mask):
        K=sum(1<<i for i,(X,Y) in enumerate(P) if X<x and l<Y<h)
        assert not d&K and d.bit_count()<=3
        key=x,l,h,d
        if key in allinv:assert allinv[key]==K
        allinv[key]=K
checks=0
for mask in range(1<<len(P)):
    expected=set(rect_inventory(mask))
    observed={M for M,K in allinv.items() if M[3]&mask==M[3] and not K&mask}
    assert expected==observed
    checks+=len(allinv)
print("anchored_samples",1<<len(P),"candidate_rectangles",len(allinv),"exact_defining_killing_checks",checks)
# Median-center-line hierarchy. Points strictly off center lines.
rng=random.Random(3)
lines=[F(i) for i in range(1,16)]
P0=[(F(rng.randrange(-200,200),3),F(rng.randrange(-400,400),11)+F(1,1000)) for j in range(200)]
def half_query(Q,lines,lo=-INF,hi=INF):
    x1,y1,x2,y2=Q
    assert lo<=y1<=y2<=hi
    q=lines[len(lines)//2]
    if y1<=q<=y2:
        left=(x1,y1,x2,q);right=(x1,q,x2,y2)
        return left,right,lo,q,hi
    elif y2<q:return half_query(Q,lines[:len(lines)//2],lo,q)
    else:return half_query(Q,lines[len(lines)//2+1:],q,hi)
def count(Q):
    l,b,r,t=Q;return sum(l<=x<=r and b<=y<=t for x,y in P0)
for i in range(1000):
    c=rng.choice(lines);x=F(rng.randrange(-200,200),4)
    a=F(rng.randrange(1,300),10);b=F(rng.randrange(1,300),10)
    Q=x-a,c-b,x+a,c+b
    L,R,lo,q,hi=half_query(Q,lines)
    assert L[3]==q==R[1]
    assert L[1]>=lo and R[3]<=hi
    assert count(L)+count(R)==count(Q)
    assert max(count(L),count(R))*2>=count(Q)
print("center_lines",len(lines),"actual_rectangle_split_controls",1000)
print("All exact anchored hierarchy and empty-cell event controls passed.")
