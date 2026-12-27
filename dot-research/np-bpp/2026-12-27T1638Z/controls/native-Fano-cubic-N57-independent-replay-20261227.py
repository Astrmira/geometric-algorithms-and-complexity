#!/usr/bin/env python3
"""Reconstruct the fixed physical N57 cubic inventory and replay exact checks.
No search, random seeds, or external dependency. Run with standard Python.
"""
from collections import Counter

MOTHER = [
    (1,2,3),(4,8,12),(5,10,15),(6,11,13),(7,9,14),
    (1,4,5),(2,8,10),(3,13,14),(6,9,15),(7,11,12),
    (1,6,7),(2,12,14),(3,9,10),(4,11,15),(5,8,13),
]
FANO = [(1,2,3),(1,4,5),(1,6,7),(2,4,6),(2,5,7),(3,4,7),(3,5,6)]
TILTS = [6,6,5,2,3,4]
# zero-based row index, slot index, row index, slot index:
SWITCHES = [
    (0,0,15,0),(2,1,18,0),(1,2,16,1),
    (5,0,22,0),(6,2,25,0),(9,2,23,1),
    (4,1,29,0),(0,1,32,0),(11,1,30,1),
    (10,0,36,0),(12,2,39,0),(1,0,37,1),
    (8,1,43,0),(0,2,48,0),(5,1,44,1),
    (6,0,50,1),(7,0,55,0),(3,2,51,2),
]

def parity(n):
    return n.bit_count() % 2

def rank(eq):
    piv = {}
    independent = []
    for i,x in enumerate(eq):
        while x:
            k=x.bit_length()-1
            if k in piv:
                x ^= piv[k]
            else:
                piv[k] = x
                independent.append(i)
                break
    return len(piv), independent

def kernel(eq,n):
    rows=list(eq)
    piv=[]
    at=0
    for k in range(n):
        r=next((i for i in range(at,len(rows)) if rows[i]>>k&1),None)
        if r is None:
            continue
        rows[at],rows[r]=rows[r],rows[at]
        for j in range(len(rows)):
            if j!=at and rows[j]>>k&1:
                rows[j]^=rows[at]
        piv.append(k)
        at+=1
    out=[]
    for f in range(n):
        if f in piv:
            continue
        v=1<<f
        for i,k in enumerate(piv):
            if rows[i]>>f&1:
                v|=1<<k
        out.append(v)
    return out

def inc_connected(rows,removed=()):
    adj=[[] for _ in range(2*len(rows))]
    for r,row in enumerate(rows):
        for j,u in enumerate(row):
            if (r,j) not in removed:
                v=len(rows)+r
                adj[u].append(v)
                adj[v].append(u)
    seen={0}
    queue=[0]
    for v in queue:
        for u in adj[v]:
            if u not in seen:
                seen.add(u);queue.append(u)
    return len(seen)

rows=[[f-1 for f in row] for row in MOTHER]
for t in range(6):
    rows.extend([[15+7*t+f-1 for f in row] for row in FANO])
for r,i,s,j in SWITCHES:
    rows[r][i],rows[s][j]=rows[s][j],rows[r][i]

normals=list(range(1,16))
for L in TILTS:
    normals.extend([f+8*parity(f&L) for f in range(1,8)])

N=57
assert len(rows)==N
assert all(len(set(row))==3 for row in rows)
assert len(set(tuple(sorted(row)) for row in rows))==N
assert Counter(x for row in rows for x in row)==Counter({i:3 for i in range(N)})
assert inc_connected(rows)==114
assert rank(sum(1<<(f-1) for f in row) for row in MOTHER)[0]==11
r,piv=rank(sum(1<<v for v in row) for row in rows)
assert r==53
assert all(normals[u]^normals[v]^normals[w]==0 for u,v,w in rows)
assert rank(normals)[0]==4
weights=[]
for a in range(16):
    y=[1^parity(f&a) for f in normals]
    assert all(sum(y[v] for v in row)%2==1 for row in rows)
    weights.append(sum(y))
assert weights==[57,25,25,25,25,25,25,25,25,25,29,29,29,29,33,25]
assert min(weights[:8])==min(weights[8:])==25
# c_f = signed multiplicity / 2 on p=1 branch, f mask in {1,...,7}.
coef=[0]*8
for f in normals:
    coef[f&7]+= -1 if f&8 else 1
assert coef==[-1,2,-2,-2,-2,-2,-2,2]
pair_delta={}
for i in range(3):
    for j in range(i+1,3):
        k=3-i-j
        vals=[]
        for z in (0,1):
            base=8+(z<<k)
            vals.append(weights[base+(1<<i)+(1<<j)]-weights[base+(1<<i)]-
                        weights[base+(1<<j)]+weights[base])
        assert sorted(vals)==[-8,0]
        pair_delta[(i,j)]=vals
# Additional ports for the analytic growing chain.
AT=[sum(1<<r for r,row in enumerate(rows) if v in row) for v in range(N)]
left=kernel(AT,N)
left_ports={r:sum((z>>r&1)<<j for j,z in enumerate(left))
            for r in (1,6,14)}
assert len(left)==4
assert all(rows[r][1]==7 for r in (1,6,14))
assert all(left_ports.values())
assert inc_connected(rows,{(1,1),(6,1)})==114
print("N",N,"proper/distinct/degree3 connected",inc_connected(rows))
print("GF2 rank",r if False else rank(sum(1<<v for v in row) for row in rows)[0],"dim",4)
print("independent row indices",piv)
print("all actual odd weights",weights)
print("p=1 twice Fourier coefficients",coef)
print("pair second differences",pair_delta)
print("p-material left port readouts",left_ports,"connected after two port removals")
