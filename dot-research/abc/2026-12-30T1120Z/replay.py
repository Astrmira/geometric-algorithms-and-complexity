#!/usr/bin/env python3
"""Exact margin greedy transfer for an arbitrary rotated Loewner chain of ellipses."""
from fractions import Fraction as F
from itertools import product
def md(S,p):
    a,b,c=S; x,y=p;D=a*c-b*b
    assert a>0 and D>0
    return (c*x*x-2*b*x*y+a*y*y)/D
def add(x,y):return (x[0]+y[0],x[1]+y[1])
def sub(x,y):return (x[0]-y[0],x[1]-y[1])
def scalar(t,x):return (t*x[0],t*x[1])
def psd(S):a,b,c=S;return a>=0 and c>=0 and a*c>=b*b
def diff(S,T):return tuple(a-b for a,b in zip(S,T))
# actual rotated ellipses: rank-one covariance increments produce a strict nested chain.
stock=[(F(1),F(0),F(1))]
for u,v in [(2,1),(1,3),(-3,1),(1,-2),(4,1),(-1,5)]:
    a,b,c=stock[-1];stock.append((a+u*u,b+u*v,c+v*v))
for i,S in enumerate(stock):
    assert psd(S)
    if i:assert psd(diff(S,stock[i-1]))
assert len(set(b for a,b,c in stock))>2
delta=F(2,5);r=1-delta;eta=delta/4
# Point stock plus real translated ellipses.
P=list(product((F(i,2) for i in range(-16,17)),repeat=2))
E=[(s,(F(x),F(y))) for s in range(len(stock)) for x in (-3,0,3) for y in (-3,0,3)]
# Actual deep-incidence sets.
deep=[{i for i,p in enumerate(P) if md(stock[j],sub(p,c))<=r*r} for j,c in E]
actual=[{i for i,p in enumerate(P) if md(stock[j],sub(p,c))<=1} for j,c in E]
# For each input ellipse, use actual finite greedy eta-balls in its own metric
# to cover all deep points. These are authentic small stock subsets.
cells=[];CellByP=[set() for p in P];pchecks=0
for k,T in enumerate(deep):
    j,c=E[k];S=stock[j]
    todo=set(T)
    while todo:
        q=min(todo)
        L={i for i in T if md(S,sub(P[i],P[q]))<=eta*eta}
        C=len(cells);cells.append((k,j,L))
        for i in L:CellByP[i].add(C)
        todo-=L
        assert q in L
        # Every pair distance through the cell center is at most 2eta; verify directly.
        for x in L:
            for y in L:assert md(S,sub(P[x],P[y]))<=4*eta*eta;pchecks+=1
# Primal greedy for robust queries with at least K points. Use a largest actual
# cell per query (in general proof ≥deep/Cδ); sort by nested shape index.
K=30
opts=[max((i for i,(a,_,_) in enumerate(cells) if a==k),key=lambda i:len(cells[i][2])) for k,T in enumerate(deep) if len(T)>=K]
opts.sort(key=lambda i:cells[i][1]);chosen=set();removed=set()
p_transfer=0
for C in opts:
    if C in removed:continue
    k,j,L=cells[C];q=min(L);chosen.add(q)
    for D in opts:
        if D in removed:continue
        l,h,M=cells[D]
        if L & M:
            assert h>=j
            assert q in actual[l]
            removed.add(D);p_transfer+=1
assert all(chosen & actual[cells[C][0]] for C in opts)
# Dual greedy: any deeply covered point p with at least K2 parent labels.
K2=3
targets=[i for i,T in enumerate(CellByP) if len({cells[c][0] for c in T})>=K2]
selected=set();fixed=set();d_transfer=0
for p in targets:
    if p in fixed:continue
    T=CellByP[p]
    C=max(T,key=lambda i:cells[i][1]);parent,shape,L=cells[C];selected.add(parent)
    for q in targets:
        if q in fixed:continue
        if T & CellByP[q]:
            assert q in actual[parent]
            fixed.add(q);d_transfer+=1
assert all(any(q in actual[k] for k in selected) for q in targets)
print("actual_nested_rotated_ellipse_shapes",len(stock),"translated_input_ellipses",len(E),"stock_points",len(P),"tiny_cells",len(cells))
print("actual_cell_pair_distance_checks",pchecks)
print("primal_robust_queries",len(opts),"selected_points",len(chosen),"exact_transfer_checks",p_transfer)
print("dual_robust_points",len(targets),"selected_original_ellipses",len(selected),"exact_transfer_checks",d_transfer)
print("All exact rotated inclusion-chain robust geometry controls passed.")
