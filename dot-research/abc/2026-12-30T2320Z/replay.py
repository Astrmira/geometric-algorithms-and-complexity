#!/usr/bin/env python3
"""Exact tropical-precision lift projection and parabolic union representation."""
from fractions import Fraction as F
from itertools import product
from random import Random
rng=Random(20261229)
B=8;DD=F(16);H=2**(28*(B+1));eps=F(1,2**(200*(B+1)))
eta=6*eps*DD*DD
assert H*(4*H)**4*eta < F(1,2)
def dot(a,b):return sum((x*y for x,y in zip(a,b)),F(0))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def smul(c,a):return tuple(c*x for x in a)
def neg(a):return smul(-1,a)
def basis(rows):
    # Keep original independent rows, with an independent exact RREF echelon test.
    ech=[];orig=[]
    for row in rows:
        v=list(row)
        for j,w in ech:
            if v[j]:v=[a-v[j]*b for a,b in zip(v,w)]
        pivot=next((j for j,a in enumerate(v) if a),None)
        if pivot is not None:
            v=[a/v[pivot] for a in v]
            ech.append((pivot,v));ech.sort(key=lambda t:t[0])
            orig.append(row)
    return orig
def solve(A,b):
    n=len(b);M=[list(row)+[v] for row,v in zip(A,b)]
    for j in range(n):
        k=next(k for k in range(j,n) if M[k][j])
        M[j],M[k]=M[k],M[j]
        M[j]=[v/M[j][j] for v in M[j]]
        for k in range(n):
            if k!=j:
                c=M[k][j];M[k]=[v-c*w for v,w in zip(M[k],M[j])]
    return [row[-1] for row in M]
from functools import cmp_to_key
def lift(p):x,y=p;return (x*x+y*y,x,y,F(1))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def diff(a,b):return tuple(x-y for x,y in zip(a,b))
def angsort(ids,points,center):
    def half(v):return 0 if v[1]>0 or (v[1]==0 and v[0]>=0) else 1
    def cmp(i,j):
        a=diff(points[i],center);b=diff(points[j],center)
        if half(a)!=half(b):return -1 if half(a)<half(b) else 1
        cr=cross(a,b)
        return -1 if cr>0 else 1 if cr<0 else 0
    return sorted(ids,key=cmp_to_key(cmp))
def circular_blocks(ids,truth):
    if not ids or not any(truth[i] for i in ids):return []
    if all(truth[i] for i in ids):return [ids]
    n=len(ids);start=next(j for j,i in enumerate(ids) if not truth[i])
    groups=[];open_block=False
    for k in range(1,n+1):
        i=ids[(start+k)%n]
        if truth[i]:
            if not open_block:groups.append([])
            groups[-1].append(i);open_block=True
        else:open_block=False
    return groups
def chord_func(ids,g,points):
    if len(g)==len(ids):return (F(0),F(0),F(0),F(-1))
    assert g
    n=len(ids)
    if n==2:
        p=points[g[0]];q=points[next(i for i in ids if i not in g)]
        N=diff(q,p);mid=smul(F(1,2),add(p,q));c=-dot(N,mid)
    else:
        j,k=ids.index(g[0]),ids.index(g[-1])
        p=smul(F(1,2),add(points[ids[(j-1)%n]],points[g[0]]))
        q=smul(F(1,2),add(points[g[-1]],points[ids[(k+1)%n]]))
        w=diff(q,p);N=(-w[1],w[0]);c=-dot(N,p)
        if dot(N,points[g[0]])+c>0:N=neg(N);c=-c
    assert all((dot(N,points[i])+c<0)==(i in g) and dot(N,points[i])+c!=0 for i in ids)
    return (F(0),N[0],N[1],c)
def snap(points,l,truth):
    W=[lift(p) for p in points];raw=[dot(l,w) for w in W]
    ranks=[]
    for j in range(5):
        tj=eta*(4*H)**j
        bb=basis(w for w,v in zip(W,raw) if abs(v)<=tj)
        ranks.append(len(bb));assert len(bb)<=3
        if j and ranks[-1]==ranks[-2]:
            j0=j-1;break
        prev=bb
    else:raise AssertionError("no rank stabilization")
    bb=prev
    if bb:
        gram=[[dot(u,v) for v in bb] for u in bb]
        coef=solve(gram,[dot(l,u) for u in bb])
        correction=tuple(sum((c*u[k] for c,u in zip(coef,bb)),F(0)) for k in range(4))
        l0=add(l,neg(correction))
    else:l0=l
    vals=[dot(l0,w) for w in W]
    assert l0[0]>F(1,2)
    assert max((abs(v-u) for v,u in zip(vals,raw)),default=0)<=H*eta*(4*H)**j0
    for i,v in enumerate(vals):
        if v:assert (v<0)==truth[i]
    ids=[i for i,v in enumerate(vals) if v==0]
    center=(-l0[1]/(2*l0[0]),-l0[2]/(2*l0[0]))
    if len(ids)>1:
        rad2=dot(center,center)-l0[3]/l0[0]
        assert rad2>0 and all(dot(diff(points[i],center),diff(points[i],center))==rad2 for i in ids)
        ids=angsort(ids,points,center)
    groups=circular_blocks(ids,truth)
    assert len(groups)<=2
    P=[chord_func(ids,g,points) for g in groups] if groups else [(F(0),F(0),F(0),F(1))]
    merged=[False]*len(points);checks=0
    least=min((abs(v) for v in vals if v),default=F(1))
    for p in P:
        m=max((abs(dot(p,w)) for w in W),default=0)
        de=least/(2*(m+1));disk=add(l0,smul(de,p));assert disk[0]>0
        for i,w in enumerate(W):
            z=dot(disk,w);assert z!=0
            merged[i]|=z<0;checks+=1
    assert merged==truth
    return len(bb),len(groups),len(ids),checks
points=sorted((F(x),F(y)) for x,y in product(range(-6,7),repeat=2))
# Each anisotropy is eps times a PSD rank-one form with rational direction.
# On the radius-5 circle, x²<10 selects two separated arcs.
cases=[]
for vx,vy in [(1,0),(0,1),(3,4),(4,-3),(1,1)]:
    v=(F(vx,5),F(vy,5))
    for c in [(F(0),F(0)),(F(1,2),F(-1,2)),(eps,F(0))]:
        for R2 in [F(25)+eps*F(2,5),F(25)+eps*F(7,5),F(49,2),F(25)]:
            cases.append((v,c,R2))
tot=[0,0,0];ranks={};groups={};max_tie=0
for j,(v,c,R2) in enumerate(cases):
    Qc=add(c,smul(eps*dot(v,c),v))
    l=(F(1),-2*Qc[0],-2*Qc[1],dot(c,Qc)-R2)
    for closed in [False,True]:
        truth=[]
        for p in points:
            q=diff(p,c)
            value=dot(q,q)+eps*dot(v,q)**2-R2
            assert value==dot(l,lift(p))+eps*dot(v,p)**2
            truth.append(value<=0 if closed else value<0)
        k,g,n,checks=snap(points,l,truth)
        ranks[k]=ranks.get(k,0)+1;groups[g]=groups.get(g,0)+1
        tot[0]+=1;tot[1]+=len(points);tot[2]+=checks;max_tie=max(max_tie,n)
# Degenerate tie spans of rank one and two (remove all other original-circle sites).
full=points
for tie_subset in [[(F(0),F(5))],[(F(0),F(5)),(F(5),F(0))]]:
    stock=[p for p in full if dot(p,p)!=25 or p in tie_subset]
    v=(F(3,5),F(4,5));c=(F(0),F(0));R2=25+eps
    l=(F(1),F(0),F(0),-R2)
    for closed in [False,True]:
        truth=[(dot(p,p)+eps*dot(v,p)**2<=R2 if closed else dot(p,p)+eps*dot(v,p)**2<R2) for p in stock]
        k,g,n,checks=snap(stock,l,truth);assert k==len(tie_subset)
        ranks[k]=ranks.get(k,0)+1;groups[g]=groups.get(g,0)+1
        tot[0]+=1;tot[1]+=len(stock);tot[2]+=checks;max_tie=max(max_tie,n)
assert groups.get(2,0)>0
print("actual near-circle rotated traces / ellipse signs / representing disk signs",tot)
print("stabilized ranks",ranks,"cyclic blocks",groups,"max tie",max_tie)
