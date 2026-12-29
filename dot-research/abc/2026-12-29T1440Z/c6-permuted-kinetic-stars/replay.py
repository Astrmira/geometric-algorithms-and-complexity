#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
import random,json
rng=random.Random(72019)
C=Counter()
# Any fixed bank with geometric horizontal labels exposes every pair.
for m in [4,8,12]:
    xs=[16**i for i in range(1,m+1)]
    for a,b in combinations(xs,2):
        eta=F(a,b)
        def eq(z):return (1-z)**2-eta**2*(1-eta*z)**2-2*eta*(1-eta)
        lo,hi=F(1,2),F(1);assert eq(lo)>0>eq(hi)
        for _ in range(160):
            z=(lo+hi)/2;T=2*z/b
            f=lambda x:F(x*x)*(1-T*x/2)**2
            rr=lambda x:(b-a)*f(x)-(b-x)*f(a)-(x-a)*f(b)
            if all(rr(x)>0 for x in xs if x not in (a,b)):
                C['single_bank_pairs']+=1;C['single_bank_strict_residuals']+=m-2;break
            if eq(z)>0:lo=z
            else:hi=z
        else:raise AssertionError(('no rational exposure',a,b))
for m in [4,6,8,10,12]:
    vs=[4**k for k in range(m)]
    K=vs[-1]//vs[0];u=4*(1+K);H=u*u;v=4*u;M=v*v
    xs=[M**a for a in range(1,m+1)]
    parr=[(k,d) for k in range(m) for d in range(1,m)]
    Ts=[vs[k]*(1-F(u,v**d)) for k,d in parr]
    assert len(set(Ts))==len(Ts)
    C['distinct_grid_parameters']+=len(Ts)
    maps=[];perms=[];selectedGap=[];selectedBlock=[]
    for ii,(ki,di) in enumerate(parr):
        pi=list(range(m));rng.shuffle(pi);perms.append(pi)
        table={}
        for a,b in combinations(range(m),2):
            d=b-a;k=pi[b];T=vs[k]*(1-F(u,v**d))
            ff=lambda j:F(xs[j]**2)*(1-T/vs[pi[j]])**2
            ra,rb=ff(a),ff(b);assert rb==H*xs[a]*xs[b] and ra>0
            for c in range(m):
                if c in (a,b):continue
                R=(xs[b]-xs[a])*ff(c)-(xs[b]-xs[c])*ra-(xs[c]-xs[a])*rb
                assert R>0,(m,ii,a,b,c)
                C['permuted_grid_strict_residuals']+=1
            jj=k*(m-1)+d-1;assert Ts[jj]==T and jj not in table
            table[jj]={a,b}
            C['permuted_grid_edges']+=1
        maps.append(table)
        selectedGap.append(set(range(di)))
        selectedBlock.append({a for a in range(m) if pi[a]>ki})
        C['independent_permuted_banks']+=1
    assert sum(map(len,selectedGap))*2==len(parr)*m
    assert sum(map(len,selectedBlock))*2==len(parr)*(m-1)
    for i,j in combinations(range(len(parr)),2):
        if j in maps[i] and i in maps[j]:
            assert not (maps[i][j]<=selectedGap[i] and maps[j][i]<=selectedGap[j])
            assert not (maps[i][j]<=selectedBlock[i] and maps[j][i]<=selectedBlock[j])
            C['actual_reciprocal_candidates']+=1
        C['reciprocal_leaf_pairs']+=1
    # More general star plus arbitrary G_i-proper-color background edges.
    q=3
    colors=[[rng.randrange(q) for _ in range(m)] for _ in parr]
    sel=[];E=[]
    for i,(ki,di) in enumerate(parr):
        Pi=perms[i];hi={a for a in range(m) if Pi[a]>ki}
        col=max(range(q),key=lambda c:sum(colors[i][a]==c for a in hi))
        S={a for a in hi if colors[i][a]==col}
        assert len(S)*q>=m-ki-1
        sel.append(S)
        e=[]
        for kj,dj in parr:
            special=Pi.index(kj)
            es=[]
            for a,b in combinations(range(m),2):
                if (special in (a,b) or colors[i][a]!=colors[i][b]) and rng.random()<0.19:
                    es.append({a,b})
            e.append(es)
        E.append(e)
    assert sum(map(len,sel))*2*q>=len(parr)*(m-1)
    for i,j in combinations(range(len(parr)),2):
        assert not (any(e<=sel[i] for e in E[i][j]) and any(e<=sel[j] for e in E[j][i]))
        C['star_background_pairs']+=1
print(json.dumps(C,indent=2))
