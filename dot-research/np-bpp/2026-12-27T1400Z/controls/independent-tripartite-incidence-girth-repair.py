#!/usr/bin/env python3
"""Independent finite actual tripartite incidence repair replay.
Tests physical color preservation/no new short cycles, not asymptotic dual gap.
"""
from random import Random
from collections import deque
rng=Random(20261227)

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

def check(n,g):
    m=n//3;adj=[set() for _ in range(2*n)]
    for col in range(3):
        r=list(range(n));rng.shuffle(r)
        for j,u in enumerate(r):
            v=n+col*m+j//3;adj[u].add(v);adj[v].add(u)
    def inv():
        assert all(len(nei)==3 for nei in adj)
        assert all(sorted((v-n)//m for v in adj[u])==[0,1,2] for u in range(n))
        assert all(v in adj[u] for v in range(2*n) for u in adj[v])
    inv();cs=short_cycles(adj,g);initial=len(cs);swaps=0
    while cs:
        c=min(cs);bad=edges(c);r,s=min(bad);assert r<n<=s
        col=(s-n)//m;far=ball(adj,(r,s),2*g);unclean=set().union(*(edges(cc) for cc in cs))
        choices=[(u,v) for v in range(n+col*m,n+(col+1)*m) for u in adj[v] if u not in far and v not in far and (u,v) not in unclean]
        assert choices, 'finite test needs a stock with enough clean distant edges'
        u,v=rng.choice(choices)
        adj[r].remove(s);adj[s].remove(r);adj[u].remove(v);adj[v].remove(u)
        adj[r].add(v);adj[v].add(r);adj[u].add(s);adj[s].add(u)
        inv();new=short_cycles(adj,g);assert new < cs, 'new short cycle or failed removal';cs=new;swaps+=1
    assert all(len(a)==3 for a in adj)
    print('rows',n,'Berge threshold',g,'initial short cycles',initial,'swaps',swaps,'three exact color covers true')
for n,g in ((600,3),(1200,4),(2400,4)):check(n,g)
