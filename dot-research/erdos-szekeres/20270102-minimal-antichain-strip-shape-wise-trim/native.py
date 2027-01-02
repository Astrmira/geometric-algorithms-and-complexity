from itertools import permutations, product, combinations
from random import Random
from bisect import bisect_right
from collections import Counter
from functools import lru_cache
import json
R=Random(202701021745);C=Counter()

def shape(p):
    T=[]
    for x in p:
        for row in T:
            j=bisect_right(row,x)
            if j==len(row):row.append(x);break
            row[j],x=x,row[j]
        else:T.append([x])
    return tuple(map(len,T))
def transpose(s):return tuple(sum(x>=j for x in s)for j in range(1,s[0]+1))if s else ()
def contains(s,t):return all(i<len(s)and s[i]>=x for i,x in enumerate(t))
def union(a,b):return tuple(max(a[i]if i<len(a)else 0,b[i]if i<len(b)else 0)for i in range(max(len(a),len(b))))
def hs(p):
    s=shape(p);return (len(s),s[0]if s else 0)
def rank(p,s,st):
    H=[0]*len(p)
    for i in(range(len(p)-1,-1,-1)if st else range(len(p))):
        t=range(i+1,len(p))if st else range(i)
        H[i]=1+max((H[j]for j in t if s*(p[j]-p[i])*(1 if st else -1)>0),default=0)
    return H
def check_rank(p):
    s=shape(p)
    for sg,st in product((1,-1),(True,False)):
        h=rank(p,sg,st)
        for w in range(max(h)+1):
            q=tuple(x for x,r in zip(p,h)if r>w);a=shape(q)
            want=tuple(z-w for z in s if z>w)if sg==1 else s[w:]
            assert contains(a,want)and contains(s,a)
            C['rank_layer_controls']+=1
    C['permutations']+=1

# Direct exhaustive chain-cover oracle for arbitrary finite posets; no min-cost solver.
def poset_check(n,rel):
    # natural labels are a linear extension; rel contains all strict comparable pairs.
    U=(1<<n)-1
    chains=[0]
    for x in range(1,U+1):
        v=[i for i in range(n)if x>>i&1]
        if all((i,j)in rel for i,j in combinations(v,2)):chains.append(x)
    by=[[]for _ in range(n)]
    for x in chains[1:]:
        for i in range(n):
            if x>>i&1:by[i].append(x)
    @lru_cache(None)
    def cover(x):
        if not x:return 0
        i=(x&-x).bit_length()-1
        return 1+min(cover(x^a)for a in by[i]if a&x==a)
    def greene(mask):
        a=[0]*(n+1);x=mask
        while True:
            k=cover(x);a[k]=max(a[k],x.bit_count())
            if not x:break
            x=(x-1)&mask
        for k in range(1,n+1):a[k]=max(a[k],a[k-1])
        return tuple(a[k]-a[k-1]for k in range(1,n+1))
    p=greene(U)
    minima=sum(1<<i for i in range(n)if not any((j,i)in rel for j in range(i)))
    x=minima
    while True:
        q=greene(U^x)
        assert all(0<=a-b<=1 for a,b in zip(p,q))
        C['poset_minimal_antichains']+=1;C['poset_row_checks']+=n
        if not x:break
        x=(x-1)&minima
    C['posets']+=1

for n in range(1,8):
    for p in permutations(range(n)):check_rank(p)
for _ in range(300):
    p=list(range(R.randrange(8,16)));R.shuffle(p);check_rank(tuple(p))
# All possible strict forward-relation subsets for n<=4, closed transitively;
# deduplicate so these enumerate actual distinct partial orders.
for n in range(1,5):
    e=list(combinations(range(n),2));seen=set()
    for mask in range(1<<len(e)):
        rel={v for i,v in enumerate(e)if mask>>i&1}
        for j in range(n):
            rel|={(i,k)for i in range(j)for k in range(j+1,n)if(i,j)in rel and(j,k)in rel}
        t=frozenset(rel)
        if t in seen:continue
        seen.add(t);poset_check(n,t)
for _ in range(420):
    n=R.randrange(5,10);p=R.random();rel={(i,j)for i,j in combinations(range(n),2)if R.random()<p}
    for j in range(n):
        rel|={(i,k)for i in range(j)for k in range(j+1,n)if(i,j)in rel and(j,k)in rel}
    poset_check(n,frozenset(rel))

def row_merge(A,B):
    sa=shape(A);sb=shape(B);w=len(sa)
    if not all(y<=x for x,y in zip(sa,sb)):return None
    high=min(B)>max(A)
    if not high:assert max(B)<min(A)
    h=rank(B,-1,high);T=tuple(x for x,r in zip(B,h)if r>w)
    D=T+A if high else A+T
    out=shape(D)
    assert out==tuple(sorted(sa+shape(T),reverse=True))
    assert contains(out,union(sa,sb))
    return D

def physical_verify(A,B,D):
    roots=sorted(A+B)
    for i,l in enumerate(roots):
        for h in roots[i:]:
            X=[x for x in A if l<=x<=h];Y=[x for x in B if l<=x<=h];Z=[x for x in D if l<=x<=h]
            assert all(a<=max(b,c)for a,b,c in zip(hs(Z),hs(X),hs(Y)))
            C['physical_interval_heights']+=2
    C['nontrivial_merges']+=len(D)>max(len(A),len(B))
    C['shape_merges']+=1

def merge_control(A,B):
    for X,Y in ((A,B),(B,A)):
        for sg in (1,-1):
            U=tuple(sg*x for x in X);V=tuple(sg*x for x in Y)
            D=row_merge(U,V)
            if D is not None:physical_verify(U,V,D)
for n in range(1,6):
    for m in range(1,6):
        if n+m>8:continue
        for A in permutations(range(n)):
            for B in permutations(range(n,n+m)):
                merge_control(A,B)
for _ in range(220):
    n=R.randrange(4,12);m=R.randrange(4,12)
    A=list(range(n));B=list(range(n,n+m));R.shuffle(A);R.shuffle(B)
    merge_control(tuple(A),tuple(B))
assert shape((2,5,3,1,4))==(3,1,1)and shape((2,5,1,4))==(2,2)
print('PASS')
print(json.dumps(dict(sorted(C.items())),sort_keys=True))
