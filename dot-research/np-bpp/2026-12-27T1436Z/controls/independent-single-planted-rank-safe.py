#!/usr/bin/env python3
"""Independent finite actual single-planted type-preserving rank-safe incidence repair replay.
Tests rank-aware donor choice, physical color preservation/no new short cycles. No generic solver bound.
"""
from random import Random
from collections import deque
rng=Random(20261229)

def short_cycles(adj,g):
    out=set()
    for s in range(len(adj)):
        def dfs(u,path):
            for v in adj[u]:
                if v==s:
                    if len(path)>=4 and path[1]<path[-1]:out.add(tuple(path))
                elif v>s and v not in path and len(path)<2*g-1:
                    dfs(v,path+[v])
        dfs(s,[s])
    return out

def edges(c):return {tuple(sorted((a,b))) for a,b in zip(c,c[1:]+c[:1])}

def ball(adj,starts,r):
    q=deque((s,0) for s in starts);seen=set(starts)
    while q:
        u,d=q.popleft()
        if d==r:continue
        for v in adj[u]:
            if v not in seen:seen.add(v);q.append((v,d+1))
    return seen

def kernel(adj,n):
    piv={}
    for u in range(n):
        v=sum(1<<(j-n) for j in adj[u])
        while v:
            p=v.bit_length()-1
            if p in piv:v^=piv[p]
            else:piv[p]=v;break
    free=[i for i in range(n) if i not in piv];basis=[]
    for f in free:
        x=1<<f
        for p,row in sorted(piv.items()):
            if (row&x).bit_count()%2:x|=1<<p
        assert all(sum((x>>(j-n))&1 for j in adj[u])%2==0 for u in range(n))
        basis.append(x)
    return basis

def check(n,g):
    m=n//3;adj=[set() for _ in range(2*n)]
    while True:
        selected=[i for i in range(n,n+m) for _ in range(3)];outside=[i for i in range(n+m,2*n) for _ in range(3)];rng.shuffle(selected);rng.shuffle(outside)
        if all(outside[2*i]!=outside[2*i+1] for i in range(n)):break
    for u in range(n):
        for v in (selected[u],outside[2*u],outside[2*u+1]):adj[u].add(v);adj[v].add(u)
    def inv():
        assert all(len(nei)==3 for nei in adj)
        assert all(sum(v<n+m for v in adj[u])==1 for u in range(n))
        assert all(v in adj[u] for v in range(2*n) for u in adj[v])
        assert len(ball(adj,(0,),2*n))==2*n
    inv();cs=short_cycles(adj,g);initial=len(cs);swaps=0;basis=kernel(adj,n);d0=len(basis);peak=d0;safe=0
    while cs:
        c=min(cs);bad=edges(c);r,s=min(bad);assert r<n<=s
        col=int(s>=n+m);far=ball(adj,(r,s),2*g);unclean=set().union(*(edges(cc) for cc in cs))
        choices=[(u,v) for v in (range(n,n+m) if col==0 else range(n+m,2*n)) for u in adj[v] if u not in far and v not in far and (u,v) not in unclean]
        assert choices, 'finite test needs a stock with enough clean distant edges'
        old_d=len(basis)
        if old_d>1:
            prot=((1<<n)-1)^((1<<m)-1)
            y=next(x for x in basis if x not in (0,prot))
            choices=[(u,v) for (u,v) in choices if ((y>>(v-n))^(y>>(s-n)))&1]
            assert choices, 'finite control could not find opposite-bit far donor'
            safe+=1
        u,v=rng.choice(choices)
        adj[r].remove(s);adj[s].remove(r);adj[u].remove(v);adj[v].remove(u)
        adj[r].add(v);adj[v].add(r);adj[u].add(s);adj[s].add(u)
        inv();new=short_cycles(adj,g);assert new < cs, 'new short cycle or failed removal';cs=new;swaps+=1
        basis=kernel(adj,n);d=len(basis);peak=max(peak,d);assert d<=max(old_d,2) and (old_d<=1 or d<=old_d)
    assert all(len(a)==3 for a in adj)
    # Blind raw exact solver: enumerate GF2 kernel complements, no color metadata used here.
    wins=[]
    for mask in range(1<<len(basis)):
        z=0
        for i,x in enumerate(basis):
            if (mask>>i)&1:z^=x
        selected=((1<<n)-1)^z
        if selected.bit_count()!=n//3:continue
        if all(sum((selected>>(j-n))&1 for j in adj[u])==1 for u in range(n)):
            wins.append(selected)
    assert len(wins)==1 and wins[0]==(1<<m)-1
    win=wins[0]
    print('rows',n,'Berge threshold',g,'initial short cycles',initial,'swaps',swaps,'rank-safe swaps',safe,'initial/final/max nullity',d0,len(basis),peak,'blind exact-one weight',win.bit_count(),'unique exact cover',len(wins))
for n,g in ((300,3),(600,3),(1200,4)):check(n,g)
