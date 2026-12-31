from fractions import Fraction as F
from itertools import combinations, permutations
from collections import defaultdict
from math import comb
import random
rng=random.Random(39341)
def stats(E):
    d=defaultdict(F);c=defaultdict(F)
    for e,w in E.items():
        for v in e:d[v]+=w
        for u,v in combinations(sorted(e),2):c[u,v]+=w
    return d,c
# Exact rank-halving reweighting/ancestor preservation.
H=0;Ecount=0;Vcount=0;Ccount=0
for r in range(3,10):
    n=r+3
    s=max(2,r//2)
    if s==r:continue
    full=list(combinations(range(n),r))
    for trial in range(16):
        rng.shuffle(full)
        E={frozenset(e):F(rng.randint(1,20),17) for e in full[:min(len(full),12)]}
        d,c=stats(E);W=sum(E.values())
        E2=defaultdict(F)
        for e,w in E.items():
            for sub in combinations(sorted(e),s):
                E2[frozenset(sub)]+=F(r,s)*w/comb(r,s)
        d2,c2=stats(E2)
        assert sum(E2.values())==F(r,s)*W
        for v in range(n):
            assert d[v]==d2[v];Vcount+=1
        for u,v in combinations(range(n),2):
            assert c2[u,v]==F(s-1,r-1)*c[u,v];Ccount+=1
        for sub in E2:
            assert any(sub<=e for e in E);Ecount+=1
        H+=1
# Exact epoch schedule geometric cost and total amplification ledger.
Q=0
for r in range(2,10001):
    ranks=[];x=r
    while x>=2:ranks.append(x);x//=2
    assert sum(ranks)<=2*r and sum(t*t for t in ranks)<=2*r*r
    assert ranks[-1] in (2,3)
    assert sum((F(1,4**j*m) for j,m in enumerate(ranks)),F(0))<=F(4,r)
    assert F(1,4**len(ranks))<=F(4,r*r)
    Q+=1
# Exact factorial component decomposition. Compute all joint terms for
# small independently activated cell graphs, verify local defective weight
# classification/multiplicity and repeat-only exponential-series ledger.
A=0;B=0;R=0;BIG=0;ONE=0;L=0
for trial in range(75):
    left=range(4);right=range(4,8)
    bank=[(i,j) for i in left for j in right]
    G=tuple(e for e in bank if rng.randrange(3)==0)
    K=tuple(e for e in bank if rng.randrange(3)==0)
    r=2+trial%2
    if min(len(G),len(K))<r:continue
    p={v:F(rng.randint(1,5),13) for v in range(8)}
    lamG=sum((p[u]*p[v] for u,v in G),F(0))
    lamK=sum((p[u]*p[v] for u,v in K),F(0))
    shared=sum((p[u]*p[v] for u,v in set(G)&set(K)),F(0))/(lamG*lamK)
    maxdeg=max(sum(v in e for e in G)+sum(v in e for e in K) for v in range(8))
    repeat_only=defaultdict(F)
    total=F(0);fact=F(0)
    for g in permutations(G,r):
        for k in permutations(K,r):
            es=g+k;remaining=set(range(2*r));comps=[]
            while remaining:
                i=remaining.pop();comp={i};verts=set(es[i])
                while True:
                    extra={j for j in remaining if verts.intersection(es[j])}
                    if not extra:break
                    remaining-=extra;comp|=extra
                    for j in extra:verts.update(es[j])
                comps.append((comp,verts))
            seen=set();term=F(1);rep=0;big=0
            for idx,verts in comps:
                assert not seen&verts;seen.update(verts)
                if len(idx)==1:
                    assert len(verts)==2;ONE+=1
                elif len(verts)==2:
                    assert len(idx)==2 and len({i<r for i in idx})==2
                    i,j=sorted(idx);assert es[i]==es[j]
                    rep+=1;R+=1
                else:
                    assert len(idx)>=2
                    assert len(idx)<=2*maxdeg*len(verts)
                    assert F(len(verts),2)-1>=F(len(verts),6)
                    assert F(len(verts),2)-1>=F(len(idx),12*maxdeg)
                    big+=1;BIG+=1
                for v in verts:term*=p[v]
                for i in idx: term /= lamG if i<r else lamK
            direct=F(1)
            for v in set(v for e in es for v in e):direct*=p[v]
            direct/=lamG**r*lamK**r
            assert direct==term
            total+=direct
            if not big:repeat_only[rep]+=term
            A+=1
    for j,weight in repeat_only.items():
        assert j<=r
        assert weight<=comb(r,j)**2*__import__('math').factorial(j)*shared**j
        B+=1
    # Direct single expansion lower/upper vertex-disjoint contribution.
    disjoint=F(0);alls=F(0)
    for g in permutations(G,r):
        verts=set(v for e in g for v in e);term=F(1)
        for v in verts:term*=p[v]
        term/=lamG**r
        alls+=term
        if len(verts)==2*r:disjoint+=term
        L+=1
    assert 0<=disjoint<=1 and disjoint<=alls
# Improved load rank exponent ledger: n^a log(n)^b.
def mul(x,y):return(x[0]+y[0],x[1]+y[1])
def pw(x,k):return(x[0]*k,x[1]*k)
n=(F(1),F(0));log=(F(0),F(1));h0=(F(-6,5),F(0));M0=pw(h0,-1)
target=mul(M0,pw(log,F(-1,5)))
for b in [F(-1,20),F(0),F(1,20),F(1,10),F(3,20),F(1,5)]:
    h=mul(h0,pw(log,b));M=pw(h,-1);lam=mul(pw(n,6),pw(h,5))
    rank=pw(mul(lam,log),F(1,2))
    cost=mul(mul(M,lam),pw(rank,-1))
    assert cost==mul(mul(pw(n,3),pw(h,F(3,2))),pw(log,F(-1,2)))
    assert cost[0]==target[0] and cost[1]<=target[1]
    if b==F(1,5):assert cost==target
print("MATCH",H,Ecount,Vcount,Ccount,Q,A,B,R,BIG,ONE,L)
