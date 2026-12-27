#!/usr/bin/env python3
"""Independent finite exact raw cubic control of the PM dual-defect identity.
No growing-girth claim; no solver lower bound or target-free acquisition.
"""
from random import Random
from collections import Counter
rng=Random(20261227)

def stock(n):
    p=n//3;S=set(range(p))
    while True:
        a=[v for v in S for _ in range(3)];b=[v for v in range(p,n) for _ in range(3)];rng.shuffle(a);rng.shuffle(b)
        rows=[(a[i],b[2*i],b[2*i+1]) for i in range(n)]
        if all(len(set(r))==3 for r in rows) and len({tuple(sorted(r)) for r in rows})==n:return rows,S

def matching(rows):
    n=len(rows);mr={};order=list(range(n));rng.shuffle(order)
    def dfs(i,seen):
        vv=list(rows[i]);rng.shuffle(vv)
        for v in vv:
            if v in seen:continue
            seen.add(v)
            if v not in mr or dfs(mr[v],seen):mr[v]=i;return True
        return False
    assert all(dfs(i,set()) for i in order)
    return {i:v for v,i in mr.items()}

def check(rows,S):
    n=len(rows);M=matching(rows);D={i for i,v in M.items() if v in S};assert len(D)==n//3
    d=Counter();dual=Counter();adj=[[] for _ in rows]
    for i,c in enumerate(rows):
        if i in D:dual.update(c)
        else:d.update(c)
        a,b=[v for v in c if v!=M[i]];adj[a].append(b);adj[b].append(a)
    assert all(len(a)==2 for a in adj)
    T=set(range(n))-S;k=sum(not any(w in S for w in adj[v]) for v in T)
    assert k==sum(d[v]==1 for v in T)==sum(d[v]==3 for v in T)
    assert sum(dual[v]%2!=1 for v in range(n))==2*k
    # Recover every actual low cycle, including two parallel edges.
    seen=set();short=long=empty=0;cycles=0
    for v in range(n):
        if v in seen:continue
        seq=[v];prev=v;u=adj[v][0]
        while u!=v:
            seq.append(u);nxt=adj[u][0] if adj[u][0]!=prev else adj[u][1];prev,u=u,nxt
        seen.update(seq);cycles+=1
        pos=[i for i,x in enumerate(seq) if x in S];l=len(seq)
        if not pos:empty+=l;continue
        for a,b in zip(pos,pos[1:]+[pos[0]+l]):
            z=b-a-1;assert z>=1;short+=z==1;long+=max(z-2,0)
    assert short==long+empty==k
    return k,cycles
sumk=sumc=0;counts=Counter()
for n in (9,18,30):
 for _ in range(24):
    rows,S=stock(n);assert set(Counter(v for r in rows for v in r).values())=={3}
    for __ in range(4):
        k,c=check(rows,S);sumk+=k;sumc+=c;counts[n]+=1
print('actual stocks',sum(counts.values())//4,'PM checks',sum(counts.values()),'cycle count',sumc,'sum nonmax/short-gap counts',sumk)
