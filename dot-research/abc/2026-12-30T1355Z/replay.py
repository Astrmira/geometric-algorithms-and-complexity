#!/usr/bin/env python3
"""Independent Fraction replay of the two dyadic upper-bound mechanisms."""
from fractions import Fraction as F
from itertools import product
from collections import defaultdict

def sc(z,s): return (z[0]*s,z[1]*s)
def add(z,w): return (z[0]+w[0],z[1]+w[1])
def sub(z,w): return (z[0]-w[0],z[1]-w[1])
def rot(t,z):
    c=(1-t*t)/(1+t*t); s=2*t/(1+t*t)
    return (c*z[0]-s*z[1],s*z[0]+c*z[1])
def unrot(t,z):return rot(-t,z)
A=F(4); b=F(1)
def chart(t,z):
    x,y=unrot(t,z);return (x/A,y/b)
def back(t,z):return rot(t,(A*z[0],b*z[1]))
def norm2(t,z):
    x,y=chart(t,z);return x*x+y*y
def floor(x):return x.numerator//x.denominator
def dyad(x):
    h=F(1);j=0
    while h>x:h/=2;j-=1
    while 2*h<=x:h*=2;j+=1
    assert x/2<h<=x
    return j,h
def cell(z,j):
    h=F(2)**j;return (j,floor(z[0]/h),floor(z[1]/h))
def corners(c):
    j,x,y=c;h=F(2)**j
    return [(h*(x+i),h*(y+k)) for i,k in product((0,1),repeat=2)]
def contains(c,d):
    j,x,y=c; k,u,v=d
    return k<=j and (u//(2**(j-k)),v//(2**(j-k)))==(x,y)

delta=F(1,3)
# Three rational representative rotations, each with actual angles
# within 2/1024 radians (strictly less than δ/(16K)).
reps=[F(0),F(1,16),F(1,8)]
scales=[F(1,8),F(1,2),F(2),F(8)]
E=[]
for i,t0 in enumerate(reps):
    for k,s in enumerate(scales):
        for z in range(3):
            t=t0+F(z-1,1024)
            center=(F(z-1,8),F((i+k)%3-1,16))
            E.append((t0,t,s,center))
P=sorted(set((F(i,128)+x,F(j,128)+y)
             for i,j in product(range(-5,6),repeat=2)
             for x,y in [(F(0),F(0)),(F(1,2),F(1,4)),(F(-2),F(0))]))
P+= [(F(i,4),F(j,4)) for i,j in product(range(-8,9),range(-2,3))]
P=sorted(set(P))
# Primal finite exact replay with independently chosen terminal threshold 2 or 3.
cache={}
for t0 in reps:
    pts=[chart(t0,p) for p in P]
    j0=-1
    while len(set(cell(p,j0) for p in pts))!=len(pts):j0-=1
    levels={}
    for j in range(j0,9):
        counts=defaultdict(set)
        for k,p in enumerate(pts):counts[cell(p,j)].add(k)
        levels[j]=counts
    cache[t0]=(pts,j0,levels)
pr_rob=pr_cells=pr_corners=pr_checks=terminal_count=0
for t0,t,s,c in E:
    pts,j0,levels=cache[t0]
    j,h=dyad(delta*s/32)
    assert h>=delta*s/64
    robust={i for i,p in enumerate(P) if norm2(t,sub(p,c))<=((1-delta)*s)**2}
    robcells={cell(pts[i],j) for i in robust}
    pr_rob+=len(robust);pr_cells+=len(robcells)
    for C in robcells:
        for q in corners(C):
            assert norm2(t,sub(back(t0,q),c))<s*s;pr_corners+=1
    for H in (2,3):
        minimal=[]
        for level in range(j0+1,9):
            for D,ids in levels[level].items():
                if len(ids)<H:continue
                _,u,v=D
                if all(len(levels[level-1].get((level-1,2*u+dx,2*v+dy),set()))<H
                       for dx,dy in product((0,1),repeat=2)):
                    minimal.append(D)
        # independent antichain and terminal mass control
        seen=set()
        for D in minimal:
            ids=levels[D[0]][D]
            assert not seen&ids
            seen|=ids
        assert H*len(minimal)<=len(P)
        terminal_count+=len(minimal)
        for D in robcells:
            ids={i for i,p in enumerate(pts) if cell(p,j)==D}
            if len(ids)>=H:
                assert any(contains(D,F0) for F0 in minimal)
                pr_checks+=1
print("PRIMAL stock",len(P),"ellipses",len(E),"scales",len(scales),"robust incidences",pr_rob,
      "occupied robust cells",pr_cells,"strict corners",pr_corners,
      "minimal-heavy descendants",pr_checks,"terminal cells traversed",terminal_count)

# Dual independently uses fixed reference angle zero and arbitrary levels.
U=F(3) # |θ|≤1/2, K=4 gives U=3.
P2=[chart(F(0),p) for p in P]
hlevels=[dyad(delta*s/(8*U))[0] for _,_,s,_ in E]
top=max(hlevels)+1
low=min(hlevels)-1
while len(set(cell(p,low) for p in P2))!=len(P2):low-=1
def dfskey(z):
    _,u,v=cell(z,top)
    bits=[]
    for j in range(top-1,low-1,-1):
        _,i,k=cell(z,j);bits.append(2*(i%2)+(k%2))
    return (u,v,*bits)
order=sorted(range(len(P)), key=lambda i:dfskey(P2[i]))
labels=[set() for _ in P];robusts=[set() for _ in P]
du_rob=du_checks=du_cells=du_runs=du_ordinary=0
for ei,((t0,t,s,c),j) in enumerate(zip(E,hlevels)):
    by=defaultdict(list)
    for i,p in enumerate(P2):by[cell(p,j)].append(i)
    assigned=[]
    for C,ids in by.items():
        valid=True
        for q in corners(C):
            vv=norm2(t,sub(back(F(0),q),c));du_checks+=1
            if vv>=s*s:valid=False
        if valid:
            assigned.append(C)
            for i in ids: labels[i].add(ei)
        for i in ids:
            d=norm2(t,sub(P[i],c))
            if d<=((1-delta)*s)**2:
                assert valid;robusts[i].add(ei);du_rob+=1
            if valid:
                assert d<s*s;du_ordinary+=1
    du_cells+=len(assigned)
    runs=sum(ei in labels[i] and (k==0 or ei not in labels[order[k-1]])
             for k,i in enumerate(order))
    du_runs+=runs
    assert runs<=len(assigned)
    for C in assigned:
        positions=[k for k,i in enumerate(order) if cell(P2[i],j)==C]
        assert positions==list(range(positions[0],positions[-1]+1))
print("DUAL robust incidences",du_rob,"ordinary canonical checks",du_ordinary,
      "strict corner evaluations",du_checks,"occupied assigned cells",du_cells,
      "ordered runs",du_runs,"levels",min(hlevels),max(hlevels))
S=[labels[i] for i in order]
V=[len(x^y) for x,y in zip(S,S[1:])]
assert sum(V)<=2*du_runs<=2*du_cells
blocks=heavyblocks=certs=0
for R in (2,3,4,6,8,12):
    H=F(len(E),R);start=0;acc=0;spans=[]
    for j,v in enumerate(V):
        if acc+v>H/2:
            spans.append((start,j));start=j+1;acc=0
        else:acc+=v
    spans.append((start,len(S)-1))
    assert len(spans)-1<=2*sum(V)/H
    blocks+=len(spans)
    for a,z in spans:
        assert sum(V[a:z])<=H/2
        if any(len(robusts[order[j]])>=H for j in range(a,z+1)):
            heavyblocks+=1
            C=set.intersection(*S[a:z+1])
            assert len(C)>=H/2
            for j in range(a,z+1):
                assert C<=S[j];certs+=1
print("Greedy interval blocks",blocks,"heavy canonical intersections",heavyblocks,
      "query containment certificates",certs,"total adjacent label changes",sum(V))
print("All exact free-scale rotated-ellipse upper-bound controls passed.")
