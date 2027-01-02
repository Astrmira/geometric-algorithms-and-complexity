# Exact combinatorial d-order tree profiles; each abstract sibling-block order
# represents the role incidence of an actual separated reverse-tree stock.
from functools import lru_cache
from itertools import product,combinations
from collections import Counter
@lru_cache(None)
def comps(n):
    if not n:return [()]
    return [(i,)+t for i in range(1,n+1)for t in comps(n-i)]
@lru_cache(None)
def trees(n):
    if n==1:return [(-1,)]
    out=[]
    for cc in comps(n-1):
        for LL in product(*(trees(k)for k in cc)):
            P=[];off=0
            for L in LL:
                P.extend(x+off if x>=0 else n-1 for x in L);off+=len(L)
            for g in range(n):
                def mp(x):return g if x==n-1 else x+(x>=g)
                Q=[mp(x)for x in P];Q.insert(g,-1);out.append(tuple(Q))
    assert len(set(out))==len(out)
    return out
def info(F):
    n=len(F);C=[[]for _ in F];root=F.index(-1)
    for i,j in enumerate(F):
        if j>=0:C[j].append(i)
    S=[None]*n;P=[None]*n;D=[None]*n;order=[]
    def rec(i):
        for j in C[i]:rec(j)
        S[i]=[u for j in C[i]for u in S[j]]+[i]
        order.append(i)
    rec(root)
    anc=[{i}for i in F]
    for i,j in enumerate(F):
        while j>=0:anc[i].add(j);j=F[j]
    def height(K,sgn):
        H={};Z=set(K);g=0
        for k in order:
            if k not in Z:continue
            v=1+max((h for j,h in H.items()if k in anc[j]and sgn*k>sgn*j),default=0)
            H[k]=v;g=max(g,v)
        return g
    for i in range(n):
        D[i]=set()
        for t in range(n):
            h=height([x for x in S[i]if x<=t],-1)
            k=height([x for x in S[i]if x>=t],1)
            D[i].update(product(range(1,h+1),range(1,k+1)))
    return C,root,D,S,anc
def growth(F,g):
    n=len(F);P=[x+(x>=g)if x>=0 else g for x in F];P.insert(g,-1);return tuple(P)
def solve(F):
    C,root,D,S,anc=info(F);U=D[root]
    pp=sorted(U);I={p:i for i,p in enumerate(pp)};B=[sum(1<<I[p]for p in T)for T in D]
    @lru_cache(None)
    def ok(i,ban):
        Q=B[i]&~ban
        while Q:
            x=Q&-Q;Q-=x
            if all(ok(j,ban|x)for j in C[i]):return True
        return False
    good=ok(root,0)
    full=good and all(not ok(root,1<<i)for i in range(len(pp)))
    return good,full,len(U)
res=Counter()
for n in range(1,8):
    A=trees(n);f=0;g=0
    for F in A:
        good,full,m=solve(F)
        if not good:
            print('UNCOLOURABLE',n,F,flush=True);raise SystemExit
        if full:
            f+=1
            for d in range(n+1):
                E=growth(F,d);C,root,D,S,anc=info(E)
                if len(D[root])<=m:
                    print('FULL GROWTH FAIL',n,F,d,m,flush=True);raise SystemExit
                g+=1
    res['trees']+=len(A);res['mandatory_full']+=f;res['growth']+=g
    print(n,len(A),f,g,dict(res),flush=True)
print('PASS all patterns through n=7; no unbounded theorem inferred')
