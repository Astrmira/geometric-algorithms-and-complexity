"""Finite checks; no libraries beyond Python. Coordinates ranked from 1."""
from random import Random
from math import log2,ceil
from bisect import bisect_right
from itertools import permutations
R=Random(98003)
stats=[0]*8
# Exact two-priority frontier support/conflict rules, all samples.
def frontier(order,n,A):
    active=set()
    gaps={}
    out=set()
    for time in range(n+1):
        if time and order[time-1] in A:active.add(order[time-1])
        fr=[(0,n+1)]
        for p in sorted(active):
            if p[1]<fr[-1][1]:fr.append(p)
        fr.append((n+1,0))
        G=set(zip(fr,fr[1:]))
        for z in list(gaps):
            if z not in G:out.add((z,gaps.pop(z),time-1))
        for z in G:gaps.setdefault(z,time)
    out|={(z,v,n) for z,v in gaps.items()}
    assert len(out)<=1+2*len(A)
    return out
for n in (4,6,8):
    for _ in range(5):
        order=list(zip(range(1,n+1),R.sample(range(1,n+1),n)))
        R.shuffle(order)
        tables={frozenset(order[i] for i in range(n) if m>>i&1) for m in range(1<<n)}
        gaps={A:frontier(order,n,A) for A in tables}
        for rec in set.union(*gaps.values()):
            ((l,r),u,v)=rec
            C={p for p in order[:v] if p[0]<r[0] and p[1]<l[1]}
            S={l,r}&set(order)
            assert max([order.index(p)+1 for p in S]+[0])==u
            if v<n:S.add(order[v])
            assert not C&S and len(S)<=3
            for A,G in gaps.items():
                assert (rec in G)==(S<=A and not A&C)
                stats[0]+=1
# Vertical window gaps in DFS lifetimes.
def windows(A,order,n):
    S={0,n+1}; start={(0,n+1):0}; out=set()
    for t,i in enumerate(order,1):
        if i not in A:continue
        a=max(j for j in S if j<i);b=min(j for j in S if j>i)
        if i not in S:
            S.add(i);out.add((a,b,start.pop((a,b)),t-1));start[a,i]=start[i,b]=t
        else:
            S.remove(i)
            for l,r in [(a,i),(i,b)]:out.add((l,r,start.pop((l,r)),t-1))
            start[a,b]=t
    out|={(a,b,s,len(order)) for (a,b),s in start.items()}
    assert len(out)<=1+3*len(A)
    return out
for n in (4,7,8):
    U=set(range(1,n+1))
    for _ in range(3):
        order=list(U)*2;R.shuffle(order)
        life={i:(order.index(i)+1,2*n-1-order[::-1].index(i)) for i in U}
        samples={frozenset(i for i in U if m>>i&1) for m in range(2**n)}
        traces={A:windows(A,order,n) for A in samples}
        for rec in set.union(*traces.values()):
            a,b,s,e=rec;C={i for i,(l,r) in life.items() if a<i<b and r>=s and l<=e}
            S={a,b}&U
            if s:S.add(order[s-1])
            if e<2*n:S.add(order[e])
            assert not S&C and len(S)<=4
            for A,T in traces.items():
                assert (rec in T)==(S<=A and not C&A);stats[1]+=1
# Complete rank-box proof checks under deliberately tightened constants for
# nonvacuous small rosters. A=2 or 3, delta=1/(4K), L=16; cap inequalities
# remain, but the asymptotic small-trim cost uses the larger L in the proof.
def box(Y,J,K,h,A,L,den=4):
    m=len(Y);U=A+2*L+2; W=L*h
    ranges=range(m)
    rank=[[sum(J[r]==j and Y[r]<=Y[i] for r in range(i+1)) for j in range(K)] for i in ranges]
    E={i for i in ranges if any(h<=v*den*K and v<=U*h for v in rank[i])}
    F=set()
    for axis in (list(ranges),Y):
        for j in range(K):
            low=[i for i in ranges if J[i]==j and rank[i][j]*den*K<h]
            for b in range((m-1)//W):
                F.update(sorted([i for i in low if axis[i]//W==b],key=axis.__getitem__)[-A*h:])
    assert len(F)<=2*K*m*A/L
    for z in range(1,1<<K):
        valid=[j for j in range(K) if z>>j&1]
        for s in ranges:
            for t in range(max(0,m-s-2*h),min(m,m-s+2*h)):
                H=[i for i in range(s+1) if Y[i]<=t and J[i] in valid]
                if len(H)<h or any(sum(J[i]==j for i in H)>=A*h for j in valid):continue
                if 8*len(E.intersection(H))>=h or 8*len(F.intersection(H))>=h:continue
                B=[i for i in ranges if i//W==s//W and Y[i]//W==t//W and J[i] in valid and i not in E]
                assert all(rank[i][j]*den*K<h for i in B for j in valid)
                last=max([i for i in B if i<=s and Y[i]>t]+[-1])
                suffix=[i for i in B if last<i<=s]
                assert len(suffix)*4>=h and set(suffix)<=set(H)
                stats[2]+=1;stats[3]+=int(last>=0);stats[4]+=int(s>=W or t>=W)
    return E
for K in [2,3]:
    for mode in range(3):
        n=320
        Y=list(reversed(range(n)));J=R.choices(range(K),k=n)
        if mode:
            for i in range(0,n,8):
                if mode==1 or i<40:Y[i:i+8]=R.sample(Y[i:i+8],8)
        for h in [16]:box(Y,J,K,h,2,16)
# Actual constants, nonvacuous block crossing and suffix on a 600,000-label
# antichain with one adjacent swap. Use closed form ranks (O(1) per point).
K=2;h=64;A=16;L=128*A*K*K;W=L*h;m=600000
for s in [W+5000,W+20000,65000]:
    for width in (h,h+7,h*2):
        start=s-width+1;t=m-1-start
        def yy(i):return m-1-i+(1 if i==start else (-1 if i==start-1 else 0))
        # labels alternate colors; the sole inversion contributes one extra
        # predecessor of the opposite color, never a rank >=2.
        H=[i for i in range(start-2,s+1) if yy(i)<=t]
        assert len(H)==width and all(i//W==s//W and yy(i)//W==t//W for i in H)
        assert all(i%W<W-2*A*h and yy(i)%W<W-2*A*h for i in H)
        assert yy(start)>t and len(range(start+1,s+1))>=h/4
        stats[5]+=1
for K in (2,4,12):
    m=180;J=R.choices(range(K),k=m);Y=R.sample(range(m),m)
    L=128*16*K*K;U=16+2*L+2
    for i in range(m):
        rank=[sum(J[r]==j and Y[r]<=Y[i] for r in range(i+1)) for j in range(K)]
        total=sum(any(h/16/K<=v<=U*h for v in rank) for h in [2**a for a in range(-50,50)])
        assert total<=K*(2+log2(U*16*K));stats[6]+=1
for B in (2,3,6,10):
    for n in (100,600):
        parent=[-1]+[R.randrange(i) for i in range(1,n)]
        mass=[R.randrange(5) for _ in range(n)];kids=[[] for i in range(n)]
        for i in reversed(range(1,n)):
            mass[parent[i]]+=mass[i];kids[parent[i]].append(i)
        def cl(w):
            a=-1
            while w:w//=B;a+=1
            return a
        C=list(map(cl,mass))
        comp={};chain={};seen={}
        for i in range(n):
            if not mass[i]:continue
            p=parent[i]
            if i==0 or C[p]!=C[i]:
                comp[i]=chain[i]=i;seen[i]=set()
            else:
                comp[i]=comp[p]
                chain[i]=chain[p] if sum(C[z]==C[p] for z in kids[p])==1 else i
            seen[comp[i]].add(chain[i])
            assert len(seen[comp[i]])<=2*B
            q=i;blocks=set()
            while q>=0:
                blocks.add(comp[q]);q=parent[q]
            assert len(blocks)<=C[0]+1;stats[7]+=1
assert all(stats),stats
print("frontier and window identities, tightened box cases, nonempty missed prefixes, nonfirst boxes, actual constants, rank budgets, paths:",*stats)
