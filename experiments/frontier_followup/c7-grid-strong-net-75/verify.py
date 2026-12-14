"""Exact rational ball traces and independent-set enumeration."""
from pathlib import Path
from itertools import combinations
P=Path(__file__).resolve().parent
S=[tuple(map(int,l.split())) for l in (P.parent/'c7-int32-621/grid.txt').read_text().splitlines()][:135]
assert len(S)==len(set(S))==135
G=list(map(int,(P/'groups.txt').read_text().split()))
assert len(G)==135 and set(G)==set(range(5))
groups=[[i for i in range(135) if G[i]==g] for g in range(5)]
E=[set() for _ in groups]
def checked(name):
    seen=set()
    for l in (P/name).read_text().splitlines():
        a,b,c,x,y,z,d,n,h=map(int,l.split())
        T=(a,b,c)
        assert 0<=a<b<c<135 and d>0 and h==2*d*d and n>0
        assert T not in seen
        seen.add(T)
        for i,(u,v,w) in enumerate(S):
            t=2*((u*d-x)**2+(v*d-y)**2+(w*d-z)**2)
            assert t!=n and (t<n)==(i in T)
        yield T
for T in checked('centers.tsv'):
    a,b,c=T
    assert G[a]==G[b]==G[c]
    E[G[a]].add(T)
C=list(checked('cross.tsv'))
assert len(C)==19 and all(len({G[i] for i in t})==2 for t in C)
def verify(sites, edges, target):
    n=len(sites)
    idx={v:i for i,v in enumerate(sites)}
    b=[[0]*n for _ in range(n)]
    deg=[0]*n
    for edge in edges:
        I=[idx[v] for v in edge]
        for i in I:deg[i]+=1
        for i,j in combinations(I,2):
            k=sum(I)-i-j
            b[i][j]|=1<<k
            b[j][i]|=1<<k
    order=sorted(range(n),key=lambda i:-deg[i])
    nodes=0
    largest=[]
    def test(A,B,k):
        nonlocal nodes
        nodes+=1
        if k==0:
            largest.append(sum(1<<sites[i] for i in range(n) if A>>i&1));return
        if B.bit_count()<k:return
        v=next(i for i in order if B>>i&1)
        B^=1<<v
        allow=B
        for i in range(n):
            if A>>i&1: allow&=~b[v][i]
        test(A|1<<v,allow,k-1)
        test(A,B,k)
    test(0,(1<<n)-1,target+1)
    assert not largest
    upper_nodes=nodes
    test(0,(1<<n)-1,target)
    return upper_nodes, largest
assert sum(map(len,E))==1625
lower=(14,15,15,13,15)
F=[]
for v,e,s in zip(groups,E,lower):
    alpha=len(v)-s
    nodes,roster=verify(v,e,alpha)
    F.append(roster)
    print(len(v),len(e),'largest independent size',alpha,'maximizers',len(roster),'upper search nodes',nodes)
assert [len(a) for a in F]==[4,324,222,50,6]
forced=set()
for g,h in combinations(range(5),2):
    W=[sum(1<<i for i in t) for t in C if {G[i] for i in t}=={g,h}]
    if all(any((a|b)&w==w for w in W) for a in F[g] for b in F[h]):
        forced.add((g,h))
assert forced==set(combinations(range(5),2))-{(2,3)}
assert all(any(e in forced for e in combinations(t,2)) for t in combinations(range(5),3))
print('1625 internal + 19 cross exact triples; nine incompatible extremal pairs')
print('global independent size at most',sum(len(v)-s for v,s in zip(groups,lower))-3)
print('all-ball strong-net lower:',sum(lower)+3)
