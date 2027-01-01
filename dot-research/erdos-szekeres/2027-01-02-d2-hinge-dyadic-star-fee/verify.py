#!/usr/bin/env python3
"""Exact star forest rounded-cost controls; standalone Python 3."""
from itertools import combinations, combinations_with_replacement
from functools import lru_cache
from random import Random
import json

def p2(k): return 1 << (k-1).bit_length()

def check_graph(L,R,n):
    m=len(L)
    G={(i,j) for i in range(m) for j in range(L[i],R[i]+1)}
    assert all(0<=L[i]<=R[i]<n for i in range(m))
    assert all(L[i]<=L[i+1] and R[i]<=R[i+1] for i in range(m-1))
    assert all(any((i,j) in G for i in range(m)) for j in range(n))

    # Oracle 1: enumerate every possible star, not merely interval stars.
    stars=[]
    for i in range(m):
        B=[j for j in range(n) if (i,j) in G]
        for k in range(1,len(B)+1):
            for S in combinations(B,k):
                stars.append(((1<<i)|sum(1<<(m+j) for j in S),p2(k),k))
    for j in range(n):
        A=[i for i in range(m) if (i,j) in G]
        for k in range(2,len(A)+1):
            for S in combinations(A,k):
                stars.append(((1<<(m+j))|sum(1<<i for i in S),p2(k),k))
    @lru_cache(None)
    def complete(M):
        if not M:return 0
        b=M&-M
        return min((c+complete(M^s) for s,c,k in stars if s&b and s&M==s),default=10**6)

    # Oracle 2: ordered prefix DP and actual star list.
    @lru_cache(None)
    def ordered(i,j):
        if i==m and j==n:return 0,()
        if i>=m or j>=n:return 10**6,()
        best=(10**6,())
        for k in range(1,n-j+1):
            if (i,j+k-1) not in G:break
            z,Q=ordered(i+1,j+k)
            if p2(k)+z<best[0]:best=(p2(k)+z,((i,j,k,0),)+Q)
        for k in range(2,m-i+1):
            if (i,j) not in G or (i+k-1,j) not in G:break
            z,Q=ordered(i+k,j+1)
            if p2(k)+z<best[0]:best=(p2(k)+z,((i,j,k,1),)+Q)
        return best
    C,Q=ordered(0,0)
    assert C==complete((1<<(m+n))-1)<10**6

    # Independent maximum matching and n−nu cost bracket.
    @lru_cache(None)
    def match(i,J):
        if i==m:return 0
        return max([match(i+1,J)]+[1+match(i+1,J^(1<<j)) for j in range(n)
                                  if J>>j&1 and (i,j) in G])
    nu=match(0,(1<<n)-1)
    assert max(m,n)<=m+n-nu<=C<2*(m+n-nu)
    B=p2(C)
    # Build dyadic star capacities; enlarge smallest until exact total.
    caps=[p2(k) for i,j,k,c in Q]
    while sum(caps)<B:
        i=min(range(len(caps)),key=lambda z:caps[z])
        assert (B-sum(caps))%caps[i]==0
        caps[i]*=2
    assert sum(caps)==B
    # Lay global center intervals in decreasing size order. Split each into
    # exactly k dyadic leaves; use integer intervals in [0,B).
    intervals=[{},{}]
    start=0
    for z in sorted(range(len(caps)),key=lambda z:-caps[z]):
        i,j,k,c=Q[z];cap=caps[z]
        assert start%cap==0
        leaves=[(start,start+cap)]
        while len(leaves)<k:
            r=max(range(len(leaves)),key=lambda a:leaves[a][1]-leaves[a][0])
            a,b=leaves.pop(r); assert b-a>=2
            leaves.extend([(a,(a+b)//2),((a+b)//2,b)])
        leaves.sort()
        intervals[c][i if c==0 else j]=(start,start+cap)
        for h,J in enumerate(leaves):
            intervals[1-c][j+h if c==0 else i+h]=J
        start+=cap
    assert start==B
    for c,d in enumerate((m,n)):
        II=sorted(intervals[c].values())
        assert len(II)==d and II[0][0]==0 and II[-1][1]==B
        assert all(II[h][1]==II[h+1][0] for h in range(d-1))
        assert all(b-a==p2(b-a) and a%(b-a)==0 for a,b in II)
    H=set()
    for i,(a,b) in intervals[0].items():
        for j,(c,d) in intervals[1].items():
            if max(a,c)<min(b,d):H.add((i,j))
    Hwant=set()
    for i,j,k,c in Q:
        if c==0:Hwant.update((i,j+h) for h in range(k))
        else:Hwant.update((i+h,j) for h in range(k))
    assert H==Hwant<=G
    return C,nu,len(Q),len(stars),complete.cache_info().currsize

def main():
    summary={"exhaustive":0,"random":0,"oracle_states":0,"stars":0,"full_codes":0,
             "rounded_cost_gap":0,"rounded_bit_gap":0}
    def trial(L,R,n,kind):
        C,nu,s,p,v=check_graph(L,R,n)
        summary[kind]+=1;summary["oracle_states"]+=v;summary["stars"]+=p
        summary["full_codes"]+=1
        b=len(L)+n-nu
        summary["rounded_cost_gap"]+=C>b
        summary["rounded_bit_gap"]+=p2(C)>p2(b)
    for m in range(1,6):
        for n in range(1,6):
            for L in combinations_with_replacement(range(n),m):
                if L[0]!=0:continue
                for R in combinations_with_replacement(range(n),m):
                    if R[-1]!=n-1 or any(l>r for l,r in zip(L,R)):continue
                    if any(L[i+1]>R[i]+1 for i in range(m-1)):continue
                    trial(L,R,n,"exhaustive")
    rng=Random(9213)
    for z in range(10000):
        m=rng.randrange(1,7);n=rng.randrange(1,7)
        L=sorted(rng.randrange(n) for _ in range(m));R=sorted(rng.randrange(n) for _ in range(m))
        L[0]=0;R[-1]=n-1;R=[max(a,b) for a,b in zip(L,R)]
        if any(L[i+1]>R[i]+1 for i in range(m-1)):continue
        trial(L,R,n,"random")
    # Disjoint 3/5 stars with one center in each color.
    L=[0,3,3,3,3,3];R=[2,3,3,3,3,3]
    C,nu,*_=check_graph(L,R,4)
    assert (C,nu)==(12,2)
    summary["disjoint_3_5"]={"C":C,"n_minus_nu":8,"T":1+(p2(C).bit_length()-1)}
    print(json.dumps(summary,sort_keys=True,indent=2))
if __name__=="__main__":main()
