from itertools import permutations, combinations, product
from collections import Counter
from functools import lru_cache
from random import Random
from bisect import bisect_right
import json
R=Random(202701021706)
C=Counter()

def rsk(p):
    T=[];new=[]
    for x in p:
        for i,row in enumerate(T):
            j=bisect_right(row,x)
            if j==len(row):row.append(x);new.append((i+1,j+1));break
            row[j],x=x,row[j]
        else:
            T.append([x]);new.append((len(T),1))
    return tuple(map(tuple,T)),new

def shape(T):return {(i+1,j+1)for i,row in enumerate(T)for j in range(len(row))}
def cells(T):return {v:(i+1,j+1)for i,row in enumerate(T)for j,v in enumerate(row)}
def trans(T):return tuple(tuple(r[j]for r in T if j<len(r))for j in range(len(T[0])))if T else ()
def std(p):
    a={v:i for i,v in enumerate(sorted(p))};return tuple(a[x]for x in p)

@lru_cache(maxsize=100000)
def shape0(p):return tuple(map(len,rsk(p)[0]))
def sub(a,k):return combinations(a,k)
def ranks(p,s,start):
    h=[0]*len(p)
    for i in (range(len(p)-1,-1,-1)if start else range(len(p))):
        rr=range(i+1,len(p))if start else range(i)
        h[i]=1+max((h[j]for j in rr if (p[j]-p[i])*s*(1 if start else -1)>0),default=0)
    return h

def heights(p):
    # Independent patience tails via first-row binary search.
    A=[];B=[]
    for x in p:
        for u,v in ((A,-x),(B,x)):
            j=bisect_right(u,v)
            if j==len(u):u.append(v)
            else:u[j]=v
    return len(A),len(B)

def seqbody(p):
    D=set()
    for t in p:
        a=heights([x for x in p if x<=t])[0]
        b=heights([x for x in p if x>=t])[1]
        D.update(product(range(1,a+1),range(1,b+1)))
    return D

def greene_crop(p,W):
    sh=shape0(std(p));k=sum(sh[:W])
    for q in sub(p,k):
        if heights(q)[0]<=W:return list(q)
    raise AssertionError

def rect_crop(p,W,H):
    q=greene_crop(p,W)
    for a in sub(q,W*H):
        if heights(a)==(W,H):return list(a)
    raise AssertionError

def detuple(p,q):
    a=sorted(p);m={v:i for i,v in enumerate(a)};return [m[v]for v in q]

def double_trim(A,Q):
    W,H=heights(A);high=min(Q)>max(A)
    if high:r=ranks(Q,-1,True);s=ranks(Q,1,False);a,b=W,H
    else:
        assert max(Q)<min(A)
        r=ranks(Q,1,True);s=ranks(Q,-1,False);a,b=H,W
    t=next((i for i in range(len(Q))if r[i]<=a and s[i]>b),len(Q))
    pre=[v for i,v in enumerate(Q[:t])if r[i]>a]
    post=[v for i,v in enumerate(Q[t:],t)if s[i]>b]
    assert set(pre+post)=={v for v,x,y in zip(Q,r,s)if x>a or y>b}
    return pre+list(A)+post

def check_perm(p):
    T,new=rsk(p);G=shape(T)
    q=list(p);A=ranks(q,-1,False);B=ranks(q,1,False)
    I=ranks(q,-1,True);J=ranks(q,1,True)
    assert set(new)==G and len(G)==len(p)
    assert G<=seqbody(p)
    for i,(a,b)in enumerate(new):
        assert a<=A[i] and b<=B[i]
        assert (a,b)in seqbody(q[:i+1])
        C['prefix_colors']+=1
    T2,N2=rsk(q[::-1]);assert trans(T)==T2
    assert {(b,a)for a,b in N2}==G
    for i,(b,a)in enumerate(N2[::-1]):
        assert a<=I[i] and b<=J[i]
        C['reverse_rank_assignments']+=1
    T3,_=rsk([-x for x in q]);assert shape(T3)=={(b,a)for a,b in G}
    M=cells(T);N=cells(T3)
    for i,v in enumerate(q):
        a,b=M[v];assert a<=I[i] and b<=B[i]
        b,a=N[-v];assert a<=A[i] and b<=J[i]
        C['mixed_rank_assignments']+=2
    # Independent exhaustive optimal Greene subsets on these small inputs.
    for W,row in enumerate(T,1):
        c=greene_crop(q,W);assert len(c)==sum(map(len,T[:W])) and heights(c)[0]<=W
        C['greene_crops']+=1
        for H in range(1,len(row)+1):
            s=rect_crop(q,W,H);assert len(s)==W*H and seqbody(s)==set(product(range(1,W+1),range(1,H+1)))
            C['rectangular_crops']+=1
    mw,mh=heights(q)
    for W,H in product(range(1,mw+1),range(1,mh+1)):
        old=[-100-(i//H)*H+i%H for i in range(W*H)]
        # W decreasing blocks, each of H increasing values, all below q.
        assert heights(old)==(W,H)
        for s in (q,[-200+v for v in q]):
            S=double_trim(old,s)
            assert len(S)-len(old)>=sum(a>W or b>H for a,b in shape(rsk(s)[0]))
            assert all(a<=b for a,b in zip(heights(S), map(max,zip(heights(old),heights(s)))))
            C['double_trims']+=1
    C['permutations']+=1
    C['non_tight_permutations']+=len(seqbody(p))>len(p)

def L(P,r):
    s=sorted(P,key=lambda u:u[r]);return heights([u[(r+1)%3]for u in s])[1]
def physical_pair(P):
    D=set()
    for _,_,t in P:
        W=L([u for u in P if u[2]<=t],1)
        H=L([u for u in P if u[2]>=t],2)
        D.update(product(range(1,W+1),range(1,H+1)))
    return D
def verify(P,v):
    # Distinct actual roots and every true F comparison.
    D={u[2]:u for u in P};assert len(D)==len(P)
    assert len(v)==len(set(v))and set(v)<=set(D)
    for i,x in enumerate(v):
        for y in v[i+1:]:
            a,c,_=D[x];b,e,_=D[y]
            if (a-b)*(c-e)<0:assert a<b
    s=sorted(D)
    for i,x in enumerate(s):
        for y in s[i:]:
            Q=[D[z]for z in s if x<=z<=y];U=[z for z in v if x<=z<=y]
            W,H=heights(U)
            assert W<=L(Q,1)and H<=L(Q,2)
            C['physical_interval_checks']+=2

def make_stock(words,center):
    # Inputs are abstract permutations; separate entire child blocks in a,c.
    P=[];B=[]
    for word in words:
        m=len(word);Q=[(100*i,-100*i-d,d)for i,d in enumerate(word)]
        if P:
            a=max(u[0]for u in P)+5-min(u[0]for u in Q)
            c=max(u[1]for u in P)+5-min(u[1]for u in Q)
        else:a=c=0
        Q=[(x+a,y+c,d-a-c)for x,y,d in Q];B.append(Q);P+=Q
    d=sorted(u[2]for u in P)
    if center==0:t=min(d)-1
    elif center==1:t=max(d)+1
    else:
        t=R.randrange(min(d),max(d)+1)
        while t in d:t+=1
    a=max(max(u[0]for u in P),-t-min(u[1]for u in P))+1
    x=(a,-a-t,t)
    P.append(x);assert all(len(set(u[r]for u in P))==len(P)for r in range(3))
    assert all(sum(u)==0 for u in P)
    return P,B,x

def parent_test(words,center):
    P,B,x=make_stock(words,center);B.sort(key=lambda Q:min(u[2]for u in Q))
    seq=[[u[2]for u in Q]for Q in B];G=[shape(rsk(p)[0])for p in seq]
    M=set().union(*G);D=physical_pair(P);S0=physical_pair(P[:-1])
    assert M<=S0<=D
    # All actual chain-child nested lists and true root-ancestor comparisons.
    lists=[]
    for Q,p in zip(B,seq):
        l=[];_,new=rsk(p)
        for j,c in enumerate(new):
            l.append(physical_pair(Q[:j+1]));assert c in l[-1]
        assert len(set(new))==len(new)
        lists.append(l)
    assert all((u[0]-v[0])*(u[1]-v[1])>0 for A,B0 in combinations(B,2)for u in A for v in B0)
    assert all(u[0]<x[0]and u[1]>x[1]for u in P[:-1])
    def exists_omit(c):
        for y in D-{c}:
            if all(all(len(U-{c,y})>=i+1 for i,U in enumerate(l))for l in lists):return True
        return False
    mandatory=not any(exists_omit(c)for c in D)
    maxima=sorted(c for c in M if not any(a>=c[0]and b>=c[1]and(a,b)!=c for a,b in M))
    assign={c:next(j for j,g in enumerate(G)if c in g)for c in maxima}
    inv=[(a,b)for a,b in combinations(maxima,2)if assign[a]>assign[b]]
    V=None
    if not inv:
        W0=0;V=[]
        for j,p in enumerate(seq):
            q=[c[0]for c in maxima if assign[c]==j]
            if not q:continue
            W=max(q);assert W>W0
            T=greene_crop(p,W)
            w=heights(V)[0]
            k=ranks(T,-1,True)
            V0=[z for z,r in zip(T,k)if r>w]+V
            assert len(V0)-len(V)>=sum(a>W0 and a<=W for a,b in G[j])
            V=V0;assert heights(V)[0]<=W
            W0=W
        assert len(V)>=len(M)
        verify(P[:-1],V)
        V.append(x[2]);verify(P,V)
        assert len(V)>len(M)and seqbody(V)<=D
        C['ordered_supplier_merges']+=1
    elif mandatory:
        assert len(inv)==1 and len(D)==len(M)+1
        b,a=inv[0];assert a[0]==b[0]+1 and b[1]==a[1]+1
        A=assign[a];B0=assign[b]
        if len(maxima)>2:
            O={assign[c]for c in maxima if c not in (a,b)};assert len(O)==1
            j=O.pop();assert j in(A,B0)
            k=B0 if j==A else A;c=b if k==B0 else a
        else:j=B0;k=A;c=a
        V=rect_crop(seq[k],*c);R0=set(product(range(1,c[0]+1),range(1,c[1]+1)))
        assert R0|G[j]==M
        V=double_trim(V,seq[j]);assert len(V)>=len(M)
        verify(P[:-1],V)
        V.append(x[2]);verify(P,V)
        C['one_cross_mandatory_merges']+=1
    if mandatory:
        assert V is not None and len(V)==len(D) and shape(rsk(V)[0])==D
        C['mandatory_full_parents']+=1
    Q=D-M;assert Q
    y=min(Q)
    assert y in D
    C['actual_stocks']+=1;C['physical_roots']+=len(P)
    C['non_tight_children']+=sum(len(seqbody(p))>len(p)for p in seq)
    C['legal_parent_colors']+=1

for n in range(1,8):
    for p in permutations(range(n)):check_perm(p)
for _ in range(400):
    n=R.randrange(8,11);p=list(range(n));R.shuffle(p);check_perm(p)
for _ in range(540):
    words=[]
    for i in range(R.randrange(1,5)):
        p=list(range(R.randrange(1,8)));R.shuffle(p);words.append(p)
    parent_test(words,R.randrange(3))
# Deliberate inversion of the two unit-difference Pareto rectangles.
# Prefix blocks of descending values with increasing within-block order.
for w,h in product(range(1,4),repeat=2):
    def rect(W,H):return tuple((W-i-1)*H+j for i in range(W)for j in range(H))
    for c in range(3):
        parent_test([rect(w,h+1),rect(w+1,h)],c)
print('PASS')
print(json.dumps(dict(sorted(C.items())),sort_keys=True))
