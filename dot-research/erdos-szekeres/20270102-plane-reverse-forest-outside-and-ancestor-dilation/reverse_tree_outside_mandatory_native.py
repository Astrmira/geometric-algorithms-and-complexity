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

from functools import lru_cache
def make(n):
    if n==1:return [(0,0,0)],[-1]
    ks=[];left=n-1
    while left:
        k=R.randrange(1,left+1);ks.append(k);left-=k
    T=[];parent=[];lo=hi=0
    for k in ks:
        P,F=make(k)
        a0=min(u[0]for u in P);c0=min(u[1]for u in P)
        if T:
            a1=max(u[0]for u in T)+R.randrange(1,8)
            c1=max(u[1]for u in T)+R.randrange(1,8)
        else:a1=c1=0
        a=a1-a0;c=c1-c0
        k0=len(T)
        T.extend((x+a,y+c,z-a-c)for x,y,z in P)
        parent.extend(k0+j if j>=0 else n-1 for j in F)
    d=R.choice([R.randrange(min(u[2]for u in T)-20,max(u[2]for u in T)+21),min(u[2]for u in T)-1,max(u[2]for u in T)+1]);D={u[2]for u in T}
    while d in D:d+=1
    a=max(max(u[0]for u in T),-d-min(u[1]for u in T))+R.randrange(1,8);c=-a-d
    T.append((a,c,d));parent.append(-1)
    assert all(len({u[r]for u in T})==n for r in range(3))
    return T,parent
def stock(T,F):
    n=len(T);ch=[[]for _ in T]
    for i,j in enumerate(F):
        if j>=0:ch[j].append(i)
    anc=[{i}for i in range(n)]
    for i,j in enumerate(F):
        while j>=0:
            anc[i].add(j);j=F[j]
    for i,j in combinations(range(n),2):assert Fcomp(T[i],T[j])==(i in anc[j]or j in anc[i])
    sub=[[T[j]for j in range(n)if i in anc[j]]for i in range(n)]
    L=[pair(P)for P in sub];root=F.index(-1)
    U=L[root];C={p:i for i,p in enumerate(sorted(U))};CL=[sum(1<<C[p]for p in S)for S in L];calls=0
    @lru_cache(None)
    def ok(i,ban):
        nonlocal calls
        calls+=1
        D=CL[i]&~ban
        while D:
            v=D&-D;D-=v
            if all(ok(j,ban|v)for j in ch[i]):return True
        return False
    assert U
    return ok,root,L,C,sub

from collections import Counter
res=Counter()
def run(T,F):
    n=len(T);ok,root,Lists,C,sub=stock(T,F);ch=[[]for _ in T]
    for i,j in enumerate(F):
        if j>=0:ch[j].append(i)
    mandatory=[]
    # root-relative bit masks, same color IDs throughout.
    allok=True;cond=True
    for i in range(n):
        if not ok(i,0):
            allok=False;mandatory.append(set());continue
        M={p for p in Lists[i]if not ok(i,1<<C[p])}
        assert all((a,b)in M for y,z in M for a in range(1,y+1)for b in range(1,z+1))
        mandatory.append(M)
        if M==Lists[i]:res['mandatory_full_subtrees']+=1
        contain=[j for j in ch[i]if min(u[2]for u in sub[j])<=T[i][2]<=max(u[2]for u in sub[j])]
        assert len(contain)<=1
        if contain:
            j=contain[0];leaves=sum(not ch[k]for k,u in enumerate(T)if u in sub[j])
            if len(Lists[j])<=len(sub[j])-leaves+1:cond=False
        else:res['outside_nodes']+=1
        M0=set().union(*(mandatory[j]for j in ch[i]))if ch[i]else set()
        if M0:
            for v in M0:
                if any(v!=p and v[0]<=p[0]and v[1]<=p[1]for p in M0):continue
                for j in ch[i]:
                    if v not in mandatory[j]:continue
                    d=T[i][2]
                    if d<min(u[2]for u in sub[j]):p=(v[0]+1,v[1])
                    elif d>max(u[2]for u in sub[j]):p=(v[0],v[1]+1)
                    else:continue
                    assert p in Lists[i] and p not in M0
                    res['maximal_shift_checks']+=1
        assert bool(Lists[i]-M0)
    if cond:assert allok;res['sufficient_trees']+=1
    if not allok:return False
    res['trees']+=1;res['roots']+=n
    res['mandatory_cells']+=sum(map(len,mandatory))
    # Deliberately capped exact extension regression, not proof.
    if mandatory[root]==Lists[root]:
        ds=sorted(set(u[2]for u in T));dd=[ds[0]-1,ds[-1]+1]+[a+1 for a,b in zip(ds,ds[1:])if a+1<b]
        for d in dd:
            a=max(max(u[0]for u in T),-d-min(u[1]for u in T))+1;x=(a,-a-d,d)
            assert pair(T+[x])!=Lists[root]
            res['full_mandatory_growth_controls']+=1
    return True
for t in range(1400):
    n=2+t%12;T,F=make(n)
    assert run(T,F)
print(json.dumps(dict(res),sort_keys=True))
print('PASS finite restricted-tree controls; full growth target remains a conjecture')
