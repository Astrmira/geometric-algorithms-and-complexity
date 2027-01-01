"""Exact shallow-swap width identity and cross-rank covering control."""
from fractions import Fraction as Q
from itertools import combinations
import json
seed=87271231
checks=banks=swaps=rank_budgets=full=cyclic=0
def rand(k):
    global seed
    seed=(1664525*seed+1013904223)&((1<<32)-1)
    return seed%k
def ck(x):
    global checks
    assert x,checks
    checks+=1
def U(n,k): return k*n-k*(k+1)//2
def f(n,m,T): return sum(max(0,min(m,T-i)) for i in range(1,n+1))
for n in range(3,12):
    for rep in range(16):
        sizes=[n,3+rand(9)]
        while True:
            L=[[(m-i,rand(100001)-50000) for i in range(m)] for m in sizes]
            ev=[]
            for h in range(2):
                for i,j in combinations(range(sizes[h]),2):
                    a,b=L[h][i],L[h][j]; ev.append((Q(b[1]-a[1],a[0]-b[0]),h,i,j))
            ev.sort()
            if len({x[0] for x in ev})==len(ev): break
        order=[list(range(m)) for m in sizes]; events=[]
        widths=[[0]*m for m in sizes]; counts=[[0]*m for m in sizes]
        for _,h,i,j in ev:
            a=order[h].index(i); b=order[h].index(j); ck(b==a+1)
            order[h][a],order[h][b]=order[h][b],order[h][a]
            events.append((h,i,j,a+1))
            for k in range(a+1,sizes[h]): widths[h][k]+=j-i; counts[h][k]+=1
            swaps+=1
        for h in range(2):
            for k in range(1,sizes[h]):
                ck(widths[h][k]==sum(j*(sizes[h]-j) for j in range(1,k+1)))
                ck(counts[h][k]<=U(sizes[h],k))
        for T in range(2,sum(sizes)+1):
            o=[list(range(m)) for m in sizes]
            def good():
                return {o[0][i]*sizes[1]+o[1][j] for i in range(sizes[0]) for j in range(sizes[1]) if i+j+2<=T}
            G=good(); union=G.copy(); eligible=0; ck(len(G)==f(*sizes,T))
            for h,i,j,r in events:
                o[h][r-1],o[h][r]=o[h][r],o[h][r-1]; H=good(); diff=H-G
                ck(len(diff)<=int(r<T)); eligible+=int(r<T); union|=H; G=H
            K=[min(m-1,T-1) for m in sizes]; upper=sum(U(m,k) for m,k in zip(sizes,K))
            ck(eligible<=upper); ck(len(union)<=f(*sizes,T)+eligible)
            if len(union)==sizes[0]*sizes[1]:
                ck(sizes[0]*sizes[1]-f(*sizes,T)<=upper); full+=1
            rank_budgets+=1
        banks+=1
# Cyclic scores y=-at+a² have crossing of a<b at depth b-a-1.
for n in range(3,81):
    C=[0]*n
    for a,b in combinations(range(n),2): C[b-a]+=1; cyclic+=1
    for k in range(1,n): ck(sum(C[:k+1])==U(n,k))
print(json.dumps(dict(checks=checks,banks=banks,swaps=swaps,rank_budgets=rank_budgets,
fully_covered=full,cyclic_pairs=cyclic),sort_keys=True))
