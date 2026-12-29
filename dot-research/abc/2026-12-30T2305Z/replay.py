#!/usr/bin/env python3
"""Exact tropical-precision lift projection and parabolic union representation."""
from fractions import Fraction as F
from itertools import product
from random import Random
rng=Random(20261229)
B=8;DD=F(16);H=2**(22*(B+1));L=F(2**(100*(B+1)));r=1/L**2
eta=r*DD*DD
assert H*(4*H)**4*eta < F(1,2**(5*B+6))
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
def lift(p):x,y=p;return (x,y,y*y,F(1))
def snap(points,l,truth):
    W=[lift(p) for p in points]
    raw=[dot(l,w) for w in W]
    ranks=[]
    for j in range(5):
        tj=eta*(4*H)**j
        bb=basis(w for w,v in zip(W,raw) if abs(v)<=tj)
        ranks.append(len(bb))
        assert len(bb)<=3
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
    assert l0[2]>F(1,2) and l0[0]!=0
    assert max((abs(v-u) for v,u in zip(vals,raw)),default=0)<=H*eta*(4*H)**j0
    tied=sorted((points[i][1],i) for i,v in enumerate(vals) if v==0)
    assert len(set(y for y,i in tied))==len(tied)
    for i,v in enumerate(vals):
        if v:assert (v<0)==truth[i]
    # Tied actual membership is at most two intervals in y order.
    groups=[]
    for j,(y,i) in enumerate(tied):
        if truth[i]:
            if not groups or groups[-1][-1]!=j-1:groups.append([j])
            else:groups[-1].append(j)
    assert len(groups)<=2
    polys=[]
    if not groups:polys=[(F(0),F(0),F(0),F(1))]
    else:
        for g in groups:
            j,k=g[0],g[-1]
            lo=(tied[j-1][0]+tied[j][0])/2 if j else tied[j][0]-1
            hi=(tied[k][0]+tied[k+1][0])/2 if k+1<len(tied) else tied[k][0]+1
            polys.append((F(0),-lo-hi,F(1),lo*hi))
    merged=[False]*len(points);checks=0
    least=min((abs(v) for v in vals if v),default=F(1))
    for P in polys:
        magn=max((abs(dot(P,w)) for w in W),default=F(1))
        eps=least/(2*(magn+1))
        plane=add(l0,smul(eps,P))
        for i,w in enumerate(W):
            z=dot(plane,w)
            assert z!=0
            merged[i]|=z<0;checks+=1
    assert merged==truth
    return len(bb),len(groups),len(tied),checks
base=[(y*y,y) for y in map(lambda j:F(j,2),range(-6,7))]
points=sorted(set(base+[(x+dx,y) for x,y in base for dx in [F(-1,2),F(1,2)]]))
assert all(max(abs(p[0]),abs(p[1]))<=DD for p in points)
cases=[]
# Carefully designed actual ellipse selecting two tie intervals on the same parabola x=y²:
# K=1/2+5r/2, h=a+4r, v=0 gives tie residual r(y⁴−5y²+4)+O(r²).
cases.append((F(1,2)+F(5,2)*r,4*r,F(0)))
# Miscellaneous roots/tie ranks and near-parabola offsets.
for K,hs,v in product([F(1,2),F(3,4),F(1),F(1,2)+r],[F(0),F(1,4),-F(1,4),r,-r],[F(0),F(1,4),r]):
    cases.append((K,hs,v))
counts=[0,0,0];ranks={};groups={};max_tie=0
for i,(K,off,v) in enumerate(cases):
    a=K*L*L;b=K*L;h=a+off
    assert (b/a)**2==r
    l=(-2*r*h,-2*v,F(1),r*h*h+v*v-b*b)
    for closed in [False,True]:
        truth=[]
        for x,y in points:
            value=(x-h)**2/a**2+(y-v)**2/b**2-1
            # physical value matches expanded polynomial after multiplication by b².
            assert value*b*b==dot(l,lift((x,y)))+r*x*x
            truth.append(value<=0 if closed else value<0)
        k,g,num,checks=snap(points,l,truth)
        if i==0:assert g==2 and num>=5
        ranks[k]=ranks.get(k,0)+1;groups[g]=groups.get(g,0)+1
        counts[0]+=1;counts[1]+=len(points);counts[2]+=checks
        max_tie=max(max_tie,num)
print("actual high-aspect traces / physical ellipse signs / lifted halfspace signs",counts)
print("stabilized row ranks",ranks,"tie selected interval counts",groups,"max tie points",max_tie)
