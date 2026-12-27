"""Fixed n=1200 core, two pseudorandom Hamiltonian permutations, one seed.
Verify raw target-free maxclosure request escape on NAV's carrier construction.
This finite run does NOT certify the asymptotic Hamiltonian expansion event.
"""
from collections import defaultdict,Counter,deque
from random import Random
import sys
sys.setrecursionlimit(100000)
n=1200;rng=Random(20261227)
arcs=[];adj=[set() for _ in range(n)]
for _ in range(2):
    p=list(range(n));rng.shuffle(p)
    for u,v in zip(p,p[1:]+p[:1]):
        arcs.append((u,v));adj[u].add(v);adj[v].add(u)
available=set(range(n));W=[]
for v in range(n):
    if v not in available:continue
    W.append(v);near={v};front={v}
    for _ in range(4):
        front=set.union(set(),*(adj[u] for u in front))-near;near|=front
    available-=near
W=W[:len(W)//3*3];ws=set(W)
rows=[];ab=[]
for j,(u,v) in enumerate(arcs):
    z,a,b=n+3*j,n+3*j+1,n+3*j+2;ab.extend([a,b])
    rows.append(((u,0),(v,1),(z,1)))
    for aa in (0,1):
        for bb in (0,1):rows.append(((z,0),(a,aa),(b,bb)))
for i in range(0,len(W),3):rows.append(tuple((v,1) for v in W[i:i+3]))
it=iter(ab)
for v in range(n):
    if v not in ws:rows.append(((v,1),(next(it),0),(next(it),0)))
left=list(it)
assert len(left)%3==0
for i in range(0,len(left),3):rows.append(tuple((v,0) for v in left[i:i+3]))
N=7*n;M=len(rows)
assert M*3==N*5 and all(len(set(v for v,s in r))==3 for r in rows)
assert len({tuple(sorted(r)) for r in rows})==M and Counter(v for r in rows for v,s in r)=={v:5 for v in range(N)}
# Solver below receives only raw R and reference all-zero word.
def solve(R,N):
    M=len(R)
    truth=[[v for v,s in row if s==0] for row in R]
    d=Counter(t[0] for t in truth if len(t)==1)
    inc=defaultdict(list)
    for r,t in enumerate(truth):
        for v in t:inc[v].append(r)
    # Mechanical full true matching (augmenting DFS), then fill all oldgood rows.
    owner={}
    def augment(v,seen):
        for r in inc[v]:
            if r in seen:continue
            seen.add(r)
            if r not in owner or augment(owner[r],seen):owner[r]=v;return True
        return False
    assert all(augment(v,set()) for v in range(N)) and len(owner)==N
    for r,t in enumerate(truth):
        if t and r not in owner:owner[r]=min(t)
    old=defaultdict(list)
    for r,v in owner.items():old[v].append(r)
    assert len(old)==N and len(owner)==sum(bool(t) for t in truth)
    req={}
    for r,row in enumerate(R):
        if len(truth[r])==1 and d[truth[r][0]]==2:
            candidates=[v for v,s in row if s==1 and d[v]==2]
            assert len(candidates)==1
            req[r]=candidates[0]
        elif not truth[r]:
            req[r]=min(v for v,s in row if s==1)
    rr=sorted(req);rid={r:i for i,r in enumerate(rr)}
    incoming=defaultdict(list);outgoing=defaultdict(list)
    for r,g in req.items():
        outgoing[g].append(rid[r])
        if r in owner:incoming[owner[r]].append(rid[r])
    # All-opposite positive hinge: -I + max(0,I+Q-k).
    coeff=[0]*len(rr);imp=[]
    for g in range(N):
        I=incoming[g];Q=outgoing[g];k=len(old[g])
        for j in I:coeff[j]-=1
        if not I and not Q:continue
        b=len(coeff);coeff.append(-k)
        for j in I+Q:
            x=len(coeff);coeff.append(1);imp.extend([(x,b),(x,j)])
    # Exact weighted maximum closure, standard Dinic.
    s=len(coeff);t=s+1;G=[[] for _ in range(t+1)]
    def add(a,b,c):
        G[a].append([b,c,len(G[b])]);G[b].append([a,0,len(G[a])-1])
    bound=1+sum(abs(w) for w in coeff)
    for i,w in enumerate(coeff):
        if w>0:add(s,i,w)
        elif w<0:add(i,t,-w)
    for a,b in imp:add(a,b,bound)
    flow=0
    while True:
        lev=[-1]*len(G);lev[s]=0;q=deque([s])
        while q:
            a=q.popleft()
            for b,c,_ in G[a]:
                if c and lev[b]<0:lev[b]=lev[a]+1;q.append(b)
        if lev[t]<0:break
        used=[0]*len(G)
        def dfs(a,f):
            if a==t:return f
            while used[a]<len(G[a]):
                e=G[a][used[a]];b,c,rev=e
                if c and lev[b]==lev[a]+1:
                    z=dfs(b,min(f,c))
                    if z:e[1]-=z;G[b][rev][1]+=z;return z
                used[a]+=1
            return 0
        while (z:=dfs(s,bound)):flow+=z
    S={s};q=deque([s])
    while q:
        a=q.popleft()
        for b,c,_ in G[a]:
            if c and b not in S:S.add(b);q.append(b)
    assert all(a not in S or b in S for a,b in imp)
    gain=sum(max(0,w) for w in coeff)-flow
    active={r for r in rr if rid[r] in S}
    providers={r:(req[r],1) if r in active else (v,0) for r,v in owner.items()}
    providers.update({r:(req[r],1) for r in active})
    counts=defaultdict(Counter)
    for r,(v,sgn) in providers.items():
        assert (v,sgn) in R[r]
        counts[v][sgn]+=1
    score=sum(max(c.values()) for c in counts.values());assert score-len(owner)==gain
    word=[int(counts[v][1]>counts[v][0]) for v in range(N)]
    bad=sum(not any(word[v]==sgn for v,sgn in r) for r in R)
    assert bad<=M-score and score==M and bad==0
    return M-len(owner),len(req),len(active),gain,bad,sum(word),len(coeff),len(imp)
print('N,M',N,M,'baseline bad, requests, active, certified gain, final bad, word flips, cut nodes, implications:',solve(rows,N))
