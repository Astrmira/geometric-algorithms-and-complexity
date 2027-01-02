from itertools import permutations,product,combinations
from bisect import bisect_right
from random import Random
from collections import Counter
import json
R=Random(202701021850);C=Counter()

def tableau(p):
    T=[]
    for x in p:
        for row in T:
            j=bisect_right(row,x)
            if j==len(row):row.append(x);break
            row[j],x=x,row[j]
        else:T.append([x])
    return T
def shape(p):return tuple(map(len,tableau(p)))
def cells(p):return {(i+1,j+1)for i,z in enumerate(tableau(p))for j in range(len(z))}
def hs(p):
    s=shape(p);return len(s),s[0]if s else 0
def ranks(p,s,st):
    r={}
    for i in(range(len(p)-1,-1,-1)if st else range(len(p))):
        r[p[i]]=1+max((r[p[j]]for j in(range(i+1,len(p))if st else range(i))if(p[j]-p[i])*s*(1 if st else -1)>0),default=0)
    return r
def model(A,B):
    f=ranks(A,1,False)|ranks(B,1,False);q=ranks(A,1,True)|ranks(B,1,True)
    e=ranks(A,-1,False)|ranks(B,-1,False);p=ranks(A,-1,True)|ranks(B,-1,True)
    I={(a,b)for a in A for b in B if f[a]<f[b]or q[a]>q[b]}
    J={(a,b)for a in A for b in B if e[a]>e[b]or p[a]<p[b]}
    G={(a,b)for a in A for b in B if(a,b)not in I and(a,b)not in J}
    return I,J,G,(e,p,f,q)
def maxmatch(A,B,G):
    M={}
    def go(a,V):
        for b in B:
            if (a,b)not in G or b in V:continue
            V.add(b)
            if b not in M or go(M[b],V):M[b]=a;return True
        return False
    for a in A:go(a,set())
    # Konig alternating reachable sets; produce independent set complement cover.
    T=set(A)-set(M.values());S=set()
    while True:
        k=len(T)+len(S)
        for a,b in G:
            if a in T and M.get(b)!=a:S.add(b)
        for b in S:
            if b in M:T.add(M[b])
        if len(T)+len(S)==k:break
    assert all(b in S or a not in T for a,b in G)
    assert len(A)-len(T)+len(S)==len(M)
    return M,[a for a in A if a in T],[b for b in B if b not in S]
def gaps(A,B,I,J):
    q=[[]for _ in range(len(A)+1)];g=0
    for b in B:
        ell=max((i+1 for i,a in enumerate(A)if(a,b)not in J),default=0)
        u=min((i for i,a in enumerate(A)if(a,b)not in I),default=len(A))
        g=max(g,ell);assert g<=u
        q[g].append(b)
    P=[]
    for i,B0 in enumerate(q):
        P.extend(B0)
        if i<len(A):P.append(A[i])
    d={v:i for i,v in enumerate(P)}
    assert all((a,b)in(I if d[a]<d[b]else J)for a in A for b in B)
    return P
def check_shuffle(A,B,P):
    assert list(x for x in A if x in P)==[x for x in P if x in A]
    assert list(x for x in B if x in P)==[x for x in P if x in B]
    S=sorted(A+B)
    for i,l in enumerate(S):
        for h in S[i:]:
            X=[x for x in A if l<=x<=h];Y=[x for x in B if l<=x<=h];Z=[x for x in P if l<=x<=h]
            assert all(a<=max(b,c)for a,b,c in zip(hs(Z),hs(X),hs(Y)))
            C['scalar_interval_checks']+=2
def actual(A,B,P):
    X=[(1000+100*i,-1000-100*i-x,x)for i,x in enumerate(A)]
    Y=[(100*i,-100*i-x-10000,x+10000)for i,x in enumerate(B)]
    Q=X+Y;D={x:p for x,p in zip(A+B,Q)}
    assert all(sum(p)==0 for p in Q)
    assert all(len(set(p[i]for p in Q))==len(Q)for i in range(3))
    for S in (X,Y):assert all(a[0]<b[0]and a[1]>b[1]for a,b in combinations(S,2))
    assert all(a[0]>b[0]and a[1]>b[1]and a[2]<b[2]for a in X for b in Y)
    V=[D[x]for x in P];idx={v:i for i,v in enumerate(V)}
    for a,b in combinations(V,2):
        if(a[0]-b[0])*(a[1]-b[1])<0:assert a[0]<b[0]
    def L(Q,r):
        T=sorted(Q,key=lambda p:p[r]);return hs([p[(r+1)%3]for p in T])[1]
    S=sorted(p[2]for p in Q)
    for i,l in enumerate(S):
        for h in S[i:]:
            U=[p for p in Q if l<=p[2]<=h];W=[p[2]for p in V if l<=p[2]<=h]
            a,b=hs(W);assert a<=L(U,1)and b<=L(U,2)
            C['actual_interval_checks']+=2
A=(0,3,2,1,6,5,4);B=(8,10,13,12,7,9,11)
assert shape(A)==(3,2,2)and shape(B)==(3,3,1)
assert {shape(A[:i]+(7,)+A[i:])for i in range(8)}=={(3,2,2,1),(4,2,2)}
assert {shape(B[:i]+(6,)+B[i:])for i in range(8)}=={(4,3,1),(3,3,1,1)}
P=(8,0,10,3,2,13,12,7);assert shape(P)==(3,3,2)
check_shuffle(A,B,P);actual(A,B,P);C['full_side_gap_checks']+=16
A=(2,1,4,6,3,5,0);B=(10,12,9,7,11,13,8)
assert shape(A)==(3,3,1)and shape(B)==(3,2,2)
I,J,G,_=model(A,B)
M=[(0,0),(1,2),(2,1),(3,5),(4,4),(5,6),(6,3)]
assert {i for i,j in M}==set(range(7))=={j for i,j in M}
assert all((A[i],B[j])in G for i,j in M)
Q,U,V=maxmatch(A,B,G);assert len(Q)==7
P=(2,1,4,10,3,0,9,7);assert shape(P)==(3,3,2)
check_shuffle(A,B,P);actual(A,B,P);C['perfect_conflict_pairs']+=len(M)
for k in range(1000):
    n=R.randrange(1,11);m=R.randrange(1,11)
    A=list(range(n));B=list(range(n,n+m));R.shuffle(A);R.shuffle(B);A=tuple(A);B=tuple(B)
    I,J,G,RR=model(A,B)
    M,U,V=maxmatch(A,B,G);P=gaps(U,V,I,J)
    assert len(P)==n+m-len(M)
    check_shuffle(A,B,P);C['matching_shuffles']+=1;C['matching_roots']+=len(P)
    e,p,f,q=RR
    W=[hs(A[i:])[0]for i in range(n+1)];H=[hs(A[:i])[1]for i in range(n+1)]
    Q=[b for b in B if any(p[b]>w and f[b]>h for w,h in zip(W,H))]
    bins=[[]for _ in H];g=0
    for b in Q:
        l=min(i for i,w in enumerate(W)if p[b]>w);u=max(i for i,h in enumerate(H)if f[b]>h)
        g=max(g,l);assert g<=u;bins[g].append(b)
    S=[]
    for i,T in enumerate(bins):
        S+=T
        if i<n:S.append(A[i])
    check_shuffle(A,B,S);C['all_gap_shuffles']+=1

def check_path(p):
    n=len(p)
    for i in range(n+1):
        q=p[:i]+(-1,)+p[i:];old=(1,1)
        final=cells(q)-cells(p);assert len(final)==1;w,h=next(iter(final))
        for v in range(n):
            A=tuple(x for x in p if x<=v);B=tuple(x for x in q if x<=v)
            D=cells(B)-cells(A);assert len(D)==1 and cells(A)<=cells(B)
            x,y=next(iter(D));assert x>=old[0]and y>=old[1]and x<=w and y<=h
            old=x,y
            assert all(a<=max(b,c)for a,b,c in zip(hs(B),hs(A),(w,h)))
            C['extreme_prefix_checks']+=1
        C['extreme_insertion_paths']+=1
for n in range(1,8):
    for p in permutations(range(n)):check_path(p)
for _ in range(220):
    p=list(range(R.randrange(8,14)));R.shuffle(p);check_path(tuple(p))
print('PASS')
print(json.dumps(dict(sorted(C.items())),sort_keys=True))
