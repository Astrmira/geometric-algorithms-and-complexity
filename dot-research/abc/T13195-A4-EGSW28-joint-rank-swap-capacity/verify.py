"""Exact independent EGSW rank-profile portal and adjacent-swap control."""
from fractions import Fraction as Q
from itertools import combinations
import json
E=[[0,2,[0,1,2,3,25,26,27]],[0,14,[0,13,14,15,22,23,24]],[0,21,[0,4,5,6,19,20,21]],[1,4,[1,4,5,6,25,26,27]],[1,12,[1,10,11,12,13,14,15]],[2,4,[2,4,5,6,25,26,27]],[2,12,[2,10,11,12,13,14,15]],[2,22,[1,2,3,7,8,9,22]],[2,23,[1,2,3,7,8,9,23]],[2,24,[1,2,3,7,8,9,24]],[3,4,[3,4,5,6,25,26,27]],[3,12,[3,10,11,12,13,14,15]],[4,9,[0,4,8,9,25,26,27]],[4,14,[4,10,11,12,13,14,15]],[5,7,[0,4,5,7,25,26,27]],[5,8,[0,5,6,8,25,26,27]],[5,9,[0,5,6,9,25,26,27]],[5,14,[5,10,11,12,13,14,15]],[6,7,[0,4,6,7,25,26,27]],[6,14,[6,10,11,12,13,14,15]],[7,12,[7,10,11,12,13,14,15]],[7,16,[1,2,3,7,8,9,16]],[7,17,[1,2,3,7,8,9,17]],[7,18,[1,2,3,7,8,9,18]],[7,19,[1,2,3,7,8,9,19]],[7,20,[1,2,3,7,8,9,20]],[7,21,[1,2,3,7,8,9,21]],[8,12,[8,10,11,12,13,14,15]],[9,12,[9,10,11,12,13,14,15]],[10,17,[10,16,17,18,19,20,21]],[10,27,[0,10,12,22,23,24,27]],[11,17,[11,16,17,18,19,20,21]],[11,25,[0,10,11,22,23,24,25]],[11,26,[0,10,11,22,23,24,26]],[11,27,[0,11,12,22,23,24,27]],[12,17,[12,16,17,18,19,20,21]],[12,26,[0,12,22,23,24,25,26]],[13,17,[13,16,17,18,19,20,21]],[13,27,[13,22,23,24,25,26,27]],[14,17,[14,16,17,18,19,20,21]],[14,27,[14,22,23,24,25,26,27]],[15,17,[15,16,17,18,19,20,21]],[15,27,[15,22,23,24,25,26,27]],[16,22,[0,4,5,6,16,22,24]],[17,22,[0,4,5,6,17,22,23]],[17,24,[0,4,5,6,17,23,24]],[18,22,[0,4,5,6,18,22,24]],[18,23,[0,4,5,6,16,18,23]],[19,23,[4,5,6,19,22,23,24]],[20,23,[4,5,6,20,22,23,24]],[21,23,[4,5,6,21,22,23,24]],[21,25,[16,17,18,19,20,21,25]],[21,26,[16,17,18,19,20,21,26]],[21,27,[16,17,18,19,20,21,27]]]
seed=7102991
checks=stocks=swaps=rank_thresholds=covered=added=triples=sides=0
def rand(k):
    global seed
    seed=(1664525*seed+1013904223)&((1<<32)-1); return seed%k
def ck(x):
    global checks
    assert x,checks
    checks+=1
J=[[] for _ in range(28)]
for i,j,T in E:
    for h in (i,j): J[h].append(sum(1<<k for k in T if k!=h))
for r in J:
    for R in combinations(r,3):
        triples+=1
        for m in range(3):
            a,b,c=R[(m+1)%3],R[m],R[(m+2)%3]
            ck(((a&c)&~b)!=0 or (b&~(a|c))!=0); sides+=1
for m in range(3,10):
    for rep in range(25):
        sizes=[m,3+rand(7)]
        while True:
            L=[]
            for n in sizes:
                S=set(); r=[]
                while len(r)<n:
                    a,b=rand(91)-45,rand(171)-85
                    if a in S: continue
                    S.add(a); r.append((a,b))
                L.append(r)
            ev=[]
            for s in range(2):
                for i,j in combinations(range(sizes[s]),2):
                    a,b=L[s][i],L[s][j]; t=Q(b[1]-a[1],a[0]-b[0])
                    if -10<t<10: ev.append((t,s,i,j))
            ev.sort()
            if len({x[0] for x in ev})==len(ev) and all(len({a*t+b for a,b in r})==len(r) for r in L for t in (-10,10)): break
        bounds=[Q(-10)]+[x[0] for x in ev]+[Q(10)]; orders=[]
        for a,b in zip(bounds,bounds[1:]):
            t=(a+b)/2
            orders.append([[i for _,i in sorted((a*t+b,i) for i,(a,b) in enumerate(r))] for r in L])
        for k,(_,s,i,j) in enumerate(ev):
            a,b=orders[k][s],orders[k+1][s]; u,v=a.index(i),a.index(j)
            ck(abs(u-v)==1); c=a[:]; c[u],c[v]=c[v],c[u]; ck(c==b)
            ck(orders[k][1-s]==orders[k+1][1-s]); swaps+=1
        for T in range(2,sum(sizes)+1):
            def good(O): return {O[0][i]*sizes[1]+O[1][j] for i in range(sizes[0])
                                  for j in range(sizes[1]) if i+j+2<=T}
            init=good(orders[0]); U=init.copy(); prev=init
            initial=sum(max(0,min(sizes[1],T-i-1)) for i in range(sizes[0])); ck(len(init)==initial)
            for o in orders[1:]:
                S=good(o); new=S-prev; ck(len(new)<=1); added+=len(new); U|=S; prev=S
            ck(len(U)<=initial+len(ev))
            if len(U)==sizes[0]*sizes[1]:
                ck(len(ev)>=sizes[0]*sizes[1]-initial); covered+=1
            rank_thresholds+=1
        stocks+=1
for m in range(1,301):
    T=m-1; need=54*m*m-27*T*(T-1); budget=28*m*(m-1)
    ck((need<=budget)==(m>=109))
print(json.dumps(dict(checks=checks,port_triples=triples,middle_orders=sides,synthetic_stocks=stocks,
actual_swaps=swaps,rank_thresholds=rank_thresholds,added_pairs=added,
fully_covered_thresholds=covered),sort_keys=True))
