from itertools import combinations,product
from random import Random
from collections import Counter
import json
R=Random(202701020645)
def L(P,r,s,t,W=None):
    if W is None:W=[1]*len(P)
    H={}
    for i in sorted(range(len(P)),key=lambda i:P[i][r]):
        if s is not None and 2*P[i][r]<s:continue
        if t is not None and 2*P[i][(r+1)%3]>t:continue
        H[i]=W[i]+max((h for j,h in H.items()if P[j][(r+1)%3]<P[i][(r+1)%3]),default=0)
    return max(H.values(),default=0)
def reps(b):
    B=sorted(set(b));assert B
    return [2*B[0]-1,2*B[-1]+1]+[2*x for x in B]+[x+y for x,y in zip(B,B[1:])]
def N(P,x):
    a,c,d=x;b=[z[2]for z in P]+[-a-z[1]for z in P]+[-c-z[0]for z in P]+[d]
    out=set()
    for h in reps(b):
        ac=min(2*a,-2*c-h);cc=-ac-h
        y=L(P,1,cc,h);z=L(P,2,h,ac)
        out.update(product(range(1,y+1),range(1,z+1)))
    return out
def pair(P,W=None):
    out=set()
    for h in reps([p[2]for p in P]):
        y=L(P,1,None,h,None if W is None else W[0]);z=L(P,2,h,None,None if W is None else W[1])
        out.update(product(range(1,y+1),range(1,z+1)))
    return out
def arcs(P,r):
    n=len(P);a=sorted(range(n),key=lambda i:P[i][r]);b=sorted(range(n),key=lambda i:P[i][(r+1)%3]);B=[0]*n
    for j,i in enumerate(b):B[i]=j
    M=[[0]*n for _ in range(n+1)]
    for i in range(n):
        H=[0]*n
        for x in a[i:]:
            j=B[x];H[j]=1+max(H[:j],default=0)
        v=0
        for j in range(n):v=max(v,H[j]);M[i][j]=v
    E=[]
    for i in range(n):
        for j in range(n):
            m=M[i][j]-M[i+1][j]-(M[i][j-1]-M[i+1][j-1]if j else 0)
            assert m in (0,1)
            if m:E.append((a[i],b[j]))
    return E
def volume(P,E):
    V=0
    for e in product(*E):
        lo=[P[e[(r-1)%3][1]][r]for r in range(3)];hi=[P[e[r][0]][r]for r in range(3)]
        V+=all(a<=b for a,b in zip(lo,hi))and sum(lo)<=0<=sum(hi)
    return V
def Fcomp(u,v):return (u[0]-v[0])*(u[1]-v[1])<0
def weighted_chain(P,res):
    W=[[R.randrange(0,4)for _ in P]for _ in range(2)]
    h=[0]*len(P);k=[0]*len(P)
    for i in range(len(P)-1,-1,-1):
        h[i]=W[0][i]+max((h[j]for j in range(i+1,len(P))if P[j][2]<P[i][2]),default=0)
        k[i]=W[1][i]+max((k[j]for j in range(i+1,len(P))if P[j][2]>P[i][2]),default=0)
    D=pair(P,W);A=set()
    for i in range(len(P)):
        B=set(product(range(h[i]-W[0][i]+1,h[i]+1),range(k[i]-W[1][i]+1,k[i]+1)))
        assert not A&B and B<=D
        A|=B
    assert len(A)==sum(a*b for a,b in zip(*W))
    res['weighted_chains']+=1;res['weighted_cells']+=len(A)
def check(branches,x,res):
    P=[u for B in branches for u in B]+[x];n=len(P)
    assert all(len(set(z[r] for z in P))==n for r in range(3))
    assert all(sum(z)==0 for z in P)
    lists=[];Ms=[];pref=[]
    for B in branches:
        assert all(u[0]<v[0] and u[1]>v[1]for u,v in zip(B,B[1:]))
        assert all(u[0]<x[0]and u[1]>x[1]for u in B)
        ls=[N(B,u)for u in B];m=set();p=[]
        for i,A in enumerate(ls):
            assert len(A)>=i+1 and (i==0 or ls[i-1]<=A)
            if len(A)==i+1:
                p=B[:i+1];assert pair(p)==A;m=A
                res['tight_prefixes']+=1
        lists.append(ls);Ms.append(m);pref.append(p)
        weighted_chain(B,res)
    for i,j in combinations(range(len(branches)),2):
        assert all(u[0]<v[0] and u[1]<v[1] and u[2]>v[2] for u in branches[i]for v in branches[j])
    M=set().union(*Ms)if Ms else set()
    Nx=N(P,x);p=None
    if not M:
        p=(1,1);res['empty_case']+=1
    else:
        maxima=[v for v in M if not any(v!=z and v[0]<=z[0]and v[1]<=z[1]for z in M)]
        for v,j in product(sorted(maxima),range(len(Ms))):
            if v not in Ms[j]:continue
            B=pref[j];lo=min(u[2]for u in B);hi=max(u[2]for u in B)
            if x[2]<lo:p=(v[0]+1,v[1])
            elif x[2]>hi:p=(v[0],v[1]+1)
            else:continue
            assert p in pair(B+[x]) and p in Nx and p not in M
            res['shift_case']+=1;break
        if p is None:
            J=[j for j,B in enumerate(pref)if B and min(u[2]for u in B)<x[2]<max(u[2]for u in B)]
            assert len(J)==1 and M==Ms[J[0]]
            Q=pair(pref[J[0]]+[x]);assert len(Q)>=len(M)+1
            p=min(Q-M);res['inside_case']+=1
    assert p in Nx and p not in M
    A={x:p}
    for B,ls in zip(branches,lists):
        used={p}
        for u,D in zip(B,ls):
            avail=D-used;assert avail
            z=min(avail);A[u]=z;used.add(z)
    assert len(A)==n
    for u,z in A.items():assert z in N(P,u)
    for u,v in combinations(P,2):
        if A[u]==A[v]:assert not Fcomp(u,v)
    E=[arcs(P,r)for r in range(3)];V=volume(P,E)
    assert V>=n
    res['stocks']+=1;res['roots']+=n;res['volume']+=V;res['branches']+=len(branches);res['all_roles_nonloop']+=all(any(i!=j for i,j in e)for e in E)
    return P,E,V

# Exact column control without the critical-pair bijection: enumerate every
# plane threshold-cell type using doubled d values or candidate a,c pairs.
def canonical(P,W,y,z):
    ds=sorted(set(u[2]for u in P));I=[]
    for t in ds:
        if L(P,1,None,2*t,W[1])>=y and L(P,2,2*t,None,W[2])>=z:I.append(t)
    if not I:return None
    alo=[];clo=[]
    for d0 in I:
        a=min(u[0]for u in P if L(P,2,2*d0,2*u[0],W[2])>=z)
        c=max(u[1]for u in P if L(P,1,2*u[1],2*d0,W[1])>=y)
        alo.append(a);clo.append(c)
    br=set(2*t for t in I)
    br.update(x+y for x,y in zip(I,I[1:]))
    # In a gap A,C are constant, and their sign crossing d=-A-C is
    # a possible better canonical cut, even if not a root d score.
    for a,c in product(alo,clo):
        if 2*I[0]<=-2*(a+c)<=2*I[-1]:br.add(-2*(a+c))
    cuts=[]
    for d in br:
        a=min(2*u[0]for u in P if L(P,2,d,2*u[0],W[2])>=z)
        c=max(2*u[1]for u in P if L(P,1,2*u[1],d,W[1])>=y)
        aa=max(a,-d-c);cc=-aa-d
        cuts.append((aa,cc,d))
    am=min(a for a,c,d in cuts);cm=max(c for a,c,d in cuts)
    Q=[(a,c,d)for a,c,d in cuts if a==am and c==cm]
    assert Q
    return Q[0]
def separated(groups):
    P=[];m=-1
    for B in groups:
        a=(max(u[0]for u in P)+10 if P else 0)-min(u[0]for u in B)
        c=(max(u[1]for u in P)+10 if P else 0)-min(u[1]for u in B)
        P.extend((x+a,y+c,z-a-c)for x,y,z in B)
    out=[];i=0
    for B in groups:
        out.append(P[i:i+len(B)]);i+=len(B)
    return out
def random_stock(n):
    P=[]
    while len(P)<n:
        a,c=R.randrange(-100,101),R.randrange(-100,101);d=-a-c
        if any(a==x or c==y or d==z for x,y,z in P):continue
        P.append((a,c,d))
    return P
def table(P,W):
    D=pair(P,[W[1],W[2]]);H={};cuts={}
    for y,z in D:
        cut=canonical(P,W,y,z);assert cut is not None
        H[y,z]=L(P,0,cut[0],cut[1],W[0]);cuts[y,z]=cut
    return H,cuts
res=Counter()
for t in range(600):
    B=separated([random_stock(1+t%4)for j in range(2+t%2)])
    V=[[[R.randrange(1,4)for u in b]for r in range(3)]for b in B]
    P=[u for b in B for u in b];W=[[w for v in V for w in v[r]]for r in range(3)]
    H,C=table(P,W);Hs=[table(b,v)[0]for b,v in zip(B,V)]
    assert all(h>=sum(X.get(p,0)for X in Hs)for p,h in H.items())
    assert all(set(X)<=set(H)for X in Hs)
    res['weighted_splits']+=1;res['weighted_columns']+=len(H);res['weighted_full_volume']+=sum(H.values());res['weighted_child_volume']+=sum(sum(X.values())for X in Hs)
    # Unit ancestor equation, arbitrary scores within or outside existing d range.
    A=[]
    for j in range(1+t%3):
        Q=P+A;d=R.randrange(min(u[2]for u in Q)-5,max(u[2]for u in Q)+6)
        while d in {u[2]for u in Q}:d+=1
        a=max(max(u[0]for u in Q),-d-min(u[1]for u in Q))+1
        A.append((a,-a-d,d))
    Q=P+A;ONE=[[1]*len(Q)for _ in range(3)];H,C=table(Q,ONE)
    Hs=[table(b,[[1]*len(b)for _ in range(3)])[0]for b in B]
    E=0;Z=0
    for p,h in H.items():
        a,c,d=C[p];K=[L(b,0,a,c)for b in B]
        assert h==max(1,sum(K))
        assert all(k>=X.get(p,0)for k,X in zip(K,Hs))
        E+=sum(k-X.get(p,0)for k,X in zip(K,Hs));Z+=sum(K)==0
    assert sum(H.values())-sum(sum(X.values())for X in Hs)==E+Z
    assert sum(H.values())==volume(Q,[arcs(Q,r)for r in range(3)])
    res['ancestor_stocks']+=1;res['ancestor_columns']+=len(H);res['ancestor_only_columns']+=Z;res['extra_branch_height']+=E
print(json.dumps(dict(res),sort_keys=True))
print('PASS exact complete-role split and ancestor-column decomposition controls')
