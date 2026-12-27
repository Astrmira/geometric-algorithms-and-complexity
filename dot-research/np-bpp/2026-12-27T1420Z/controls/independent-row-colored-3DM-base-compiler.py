#!/usr/bin/env python3
"""Independent finite actual row-colored exact-one 3DM base compiler control.
No general high-girth/rank or NP speed claim; exact finite controls only.
"""
from itertools import product,combinations
from collections import Counter,deque

def compile(m,stock):
    R=[[] for _ in range(3*m)];colors=[c for c in range(3) for _ in range(m)];parent=list(range(3*m))
    def find(a):
        while parent[a]!=a:a=parent[a]
        return a
    def union(a,b):parent[find(a)]=find(b)
    for a,b,c in stock:union(a,m+b);union(a,2*m+c)
    # source components have a triple; no isolated elements in this control.
    nv=0;owner=[find(i) for i in range(3*m)]
    def newrow(col,scope,comp):R.append(list(scope));colors.append(col);owner.append(comp)
    for a,b,c in stock:
        xA,xB,xC,z,w,v,t=range(nv,nv+7);nv+=7;comp=find(a)
        R[a].append(xA);R[m+b].append(xB);R[2*m+c].append(xC)
        for col,scope in [(1,(xA,z)),(2,(xA,w)),(0,(xB,z)),(2,(xB,v)),(0,(xC,w)),(1,(xC,v)),(0,(v,t)),(1,(w,t)),(2,(z,t))]:newrow(col,scope,comp)
    slots=[[] for _ in range(3)]
    for i,r in enumerate(R):slots[colors[i]].extend([i]*(3-len(r)))
    d=3*m+2*len(stock);assert all(len(s)==d for s in slots)
    def filler(rows):
        nonlocal nv
        pa,pb,pc,u=range(nv,nv+4);nv+=4
        for i,p in zip(rows,(pa,pb,pc)):R[i].append(p)
        for col,scope in [(0,(u,pb,pc)),(1,(u,pa,pc)),(2,(u,pa,pb))]:newrow(col,scope,owner[rows[0]])
    comps=sorted(set(owner))
    def pop(col,comp):
        i=next(i for i,r in enumerate(slots[col]) if owner[r]==comp);return slots[col].pop(i)
    for a,b in zip(comps,comps[1:]):filler((pop(0,a),pop(1,b),pop(2,a)))
    while slots[0]:filler(tuple(s.pop() for s in slots))
    assert len(R)==nv==12*m+15*len(stock)
    assert all(len(set(r))==3 for r in R) and len({tuple(sorted(r)) for r in R})==len(R)
    occ=[[] for _ in range(nv)]
    for i,r in enumerate(R):
        for v in r:occ[v].append(i)
    assert all(sorted(colors[i] for i in x)==[0,1,2] for x in occ)
    seen={0};q=deque([0])
    while q:
        v=q.popleft()
        for i in occ[v]:
            for u in R[i]:
                if u not in seen:seen.add(u);q.append(u)
    assert len(seen)==nv
    return R

def exact(R):
    N=len(R);nodes=0
    def dfs(w):
        nonlocal nodes;nodes+=1;w=list(w)
        while True:
            change=False
            for r in R:
                ones=sum(w[v]==1 for v in r);unk=[v for v in r if w[v]==-1]
                if ones>1 or (not ones and not unk):return None
                if ones==1:
                    for v in unk:w[v]=0;change=True
                elif len(unk)==1:w[unk[0]]=1;change=True
            if not change:break
        if all(v>=0 for v in w):return w
        r=min((r for r in R if not any(w[v]==1 for v in r)),key=lambda r:sum(w[v]==-1 for v in r))
        for v in r:
            if w[v]!=-1:continue
            s=w[:];s[v]=1;out=dfs(s)
            if out is not None:return out
        return None
    w=dfs([-1]*N)
    if w is not None:assert all(sum(w[v] for v in r)==1 for r in R) and sum(w)==N//3
    return w is not None,nodes
for m,stock,yes in [(2,[(0,0,0),(1,1,1)],True),(2,[(0,0,0),(0,1,1),(1,0,1)],False),(3,[(0,0,0),(1,1,1),(2,2,2),(0,1,2),(1,2,0)],True)]:
    raw=any(all(len({t[c] for t in T})==m for c in range(3)) for T in combinations(stock,m));assert raw==yes
    R=compile(m,stock);out,nodes=exact(R);assert out==yes
    print('source part',m,'triples',len(stock),'native N',len(R),'exact',out,'nodes',nodes)
