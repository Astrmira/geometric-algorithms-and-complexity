#!/usr/bin/env python3
from itertools import combinations_with_replacement
from functools import lru_cache
from math import comb
from random import Random
import json
def ideals(p,q):return [tuple(reversed(x)) for x in combinations_with_replacement(range(p+1),q)]
def contains(A,D):return all(a>=d for a,d in zip(A,D))
def diff(A,D):
    if A==D or not contains(A,D):return None
    return min(d+1 for a,d in zip(A,D) if a>d),max(a for a,d in zip(A,D) if a>d)
def formula(A,D,occ):
    assert A in occ and D in occ and contains(A,D)
    if A==D:return 0,(A,)
    rows=[r for r in reversed(range(len(A))) if A[r]>D[r]]
    P=list(A);path=[A]
    for j,r in enumerate(rows[:-1]):
        P[r]=D[r];S=tuple(P);t=rows[j+1]
        assert all(S[k]>=S[k+1] for k in range(len(S)-1))
        if A[r]<=D[t]+1 and S in occ:path.append(S)
    path.append(D)
    edges=[diff(A,B) for A,B in zip(path,path[1:])]
    assert all(edges[i][1]<=edges[i+1][0] for i in range(len(edges)-1))
    return len(path)-1,tuple(path)
def oracle(A,D,occ):
    V=tuple(T for T in occ if contains(A,T) and contains(T,D))
    @lru_cache(None)
    def dp(S,last):
        if S==D:return 0
        ans=-10**6
        for T in V:
            z=diff(S,T)
            if z is not None and last<=z[0]:ans=max(ans,1+dp(T,z[1]))
        return ans
    return dp(A,0)
def main():
    stats={"full_pair_checks":0,"random_pair_checks":0,"bank_outer_caps":0,
           "bank_outer_cups":0,"bank_source_caps":0,"bank_sink_cups":0}
    for p in range(1,5):
        for q in range(1,5):
            V=ideals(p,q);O=set(V)
            for A in V:
                for D in V:
                    if contains(A,D):
                        assert formula(A,D,O)[0]==oracle(A,D,O)
                        stats["full_pair_checks"]+=1
    rng=Random(10972)
    for z in range(3600):
        p=rng.randrange(1,6);q=rng.randrange(1,6);V=ideals(p,q)
        A=rng.choice(V);D=rng.choice([d for d in V if contains(A,d)])
        P=rng.randrange(1,10);O={d for d in V if rng.randrange(10)<P};O|={A,D}
        assert formula(A,D,O)[0]==oracle(A,D,O)
        stats["random_pair_checks"]+=1
    def trans(D,p):return tuple(sum(row>=i for row in D) for i in range(1,p+1))
    for a in range(2,8):
        for b in range(2,8):
            small=ideals(a-1,b-1)
            S=set(ideals(a,b-1))-{(a,)+D[1:] for D in small}
            V=set(ideals(b,a-1))-{(b,)+tuple(w+1 for w in trans(D,a-1)[:-1]) for D in small}
            W={(a,)+tuple(x+1 for x in D) for D in small}
            O={w for w in W}|{s+(0,) for s in S}
            Wt={trans(w,a) for w in W};Ot=Wt|{v+(0,) for v in V}
            for D in small:
                d=D+(0,);dt=trans(D,a-1)+(0,)
                for w in W:
                    if contains(w,d):
                        assert formula(w,d,O)[0]<b
                        stats["bank_outer_caps"]+=1
                for w in Wt:
                    if contains(w,dt):
                        assert formula(w,dt,Ot)[0]<a
                        stats["bank_outer_cups"]+=1
                if D[0]==a-1:
                    for s in S:
                        if contains(s,D):
                            assert formula(s+(0,),d,O)[0]<b-1
                            stats["bank_source_caps"]+=1
                if D[-1]>0:
                    for v in V:
                        if contains(v,dt[:-1]):
                            assert formula(v+(0,),dt,Ot)[0]<a-1
                            stats["bank_sink_cups"]+=1
    # Non-nested paths: enumerate exact reachable transitions and full-length
    # paths with interval condition, including arbitrary gained cells.
    stats["nonnested_full_paths"]=0
    stats["nonnested_full_row_checks"]=0
    stats["nonnested_bound_checks"]=0
    for a in range(1,5):
        for b in range(1,5):
            P=ideals(a,b)
            E={A:[] for A in P}
            for A in P:
                for D in P:
                    R=[(u,j+1) for j,(h,d) in enumerate(zip(A,D))
                       for u in range(d+1,h+1)]
                    if R:E[A].append((D,min(u for u,j in R),max(u for u,j in R),R))
            # DP length with explicit depth rather than monotone size, so
            # arbitrary gaining transitions really are included.
            def go(A,last,depth,ok):
                for D,m,M,R in E[A]:
                    if m>=last:
                        assert depth<b
                        newok=ok and all(j==b-depth for u,j in R)
                        stats["nonnested_bound_checks"]+=1
                        if depth+1==b:
                            assert newok
                            stats["nonnested_full_paths"]+=1
                            stats["nonnested_full_row_checks"]+=len(R)
                        go(D,M,depth+1,newok)
            for A in P:go(A,0,0,True)
    print(json.dumps(stats,indent=2,sort_keys=True))
if __name__=="__main__":main()
