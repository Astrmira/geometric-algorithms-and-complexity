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
    for u,z in A.items():assert z in N(P,P[u])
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


def ranks_seq(S,P,sign,start):
    H=[0]*len(S)
    jj=range(len(S)-1,-1,-1)if start else range(len(S))
    for i in jj:
        K=range(i+1,len(S))if start else range(i)
        H[i]=1+max((H[j]for j in K if sign*(P[S[j]][2]-P[S[i]][2])*(1 if start else -1)>0),default=0)
    return H
def axes(W,H):return { (i,1)for i in range(1,W+1)}|{(1,i)for i in range(1,H+1)}
def size(S,P):return (max(ranks_seq(S,P,-1,False),default=0),max(ranks_seq(S,P,1,False),default=0))
def trim(P,A,B,sgn):
    W,H=size(A,P);h=W if sgn==-1 else H
    high=min(P[i][2]for i in B)>max(P[i][2]for i in A)
    if not high:assert max(P[i][2]for i in B)<min(P[i][2]for i in A)
    after=(high and sgn==1)or(not high and sgn==-1)
    start=not after
    rank=ranks_seq(B,P,sgn,start);keep=[i for i,z in zip(B,rank)if z>h]
    return A+keep if after else keep+A
def height_virtual(P,S,sgn):return max(ranks_seq(S,P,sgn,False),default=0)
def verify_profile(P,T,S,res):
    assert len(set(S))==len(S) and set(S)<=set(T)
    idx={i:j for j,i in enumerate(S)}
    for i,j in combinations(S,2):
        if Fcomp(P[i],P[j]):assert (P[i][0]<P[j][0])==(idx[i]<idx[j])
    d=sorted(P[i][2]for i in T)
    for l,r in ((l,r)for l in d for r in d if l<=r):
        A=[i for i in S if l<=P[i][2]<=r];B=[P[i]for i in T if l<=P[i][2]<=r]
        assert height_virtual(P,A,-1)<=L(B,1,None,None)
        assert height_virtual(P,A,1)<=L(B,2,None,None)
        res['interval_profiles']+=2
def virt_pair(P,A):
    D=set()
    for i in A:
        d=P[i][2];u=height_virtual(P,[j for j in A if P[j][2]<=d],-1);v=height_virtual(P,[j for j in A if P[j][2]>=d],1)
        D.update(product(range(1,u+1),range(1,v+1)))
    assert len(D)>=len(A)
    return D
def build_simple(k,sgn):
    d=list(range(k));d.sort(reverse=sgn==-1)
    P=[(100*i,-100*i-z,z)for i,z in enumerate(d)]
    return P,list(range(1,k))+[-1]
def embed(children):
    T=[];F=[];n=1+sum(len(P)for P,p in children)
    for P,p in children:
        am=min(u[0]for u in P);cm=min(u[1]for u in P)
        a1=max(u[0]for u in T)+5 if T else 0;c1=max(u[1]for u in T)+5 if T else 0
        a=a1-am;c=c1-cm;k=len(T)
        T.extend((u+a,v+c,d-a-c)for u,v,d in P);F.extend(k+j if j>=0 else n-1 for j in p)
    d=R.randrange(min(u[2]for u in T)-10,max(u[2]for u in T)+11)
    while d in {u[2]for u in T}:d+=1
    a=max(max(u[0]for u in T),-d-min(u[1]for u in T))+1
    T.append((a,-a-d,d));F.append(-1)
    return T,F
def safe_tree(n):
    if n==1:return [(0,0,0)],[-1]
    n0=R.randrange(1,n);left=n-1-n0
    B=[safe_tree(n0)]
    while left:
        k=R.randrange(1,left+1);B.append(build_simple(k,R.choice([-1,1])));left-=k
    R.shuffle(B)
    return embed(B)
def color_safe(P,F,res):
    n=len(P);C=[[]for _ in P];root=F.index(-1)
    for i,j in enumerate(F):
        if j>=0:C[j].append(i)
    def solve(i):
        if not C[i]:
            return [i],{i:(1,1)},[i]
        B=[solve(j)for j in C[i]]
        B.sort(key=lambda R:min(P[u][2]for u in R[2]))
        def mono(T):
            S=sorted(T,key=lambda i:P[i][0]);return all(Fcomp(P[x],P[y])for x,y in combinations(S,2)) and (all(P[x][2]<P[y][2]for x,y in zip(S,S[1:]))or all(P[x][2]>P[y][2]for x,y in zip(S,S[1:])))
        K=[j for j,(_,_,T)in enumerate(B)if not mono(T)];assert len(K)<=1
        j=K[0]if K else 0
        S,A,T=B[j];S=list(S);A=dict(A);T=list(T)
        for k in list(range(j-1,-1,-1))+list(range(j+1,len(B))):
            _,U,G=B[k];Q=sorted(G,key=lambda i:P[i][0]);sgn=1 if P[Q[-1]][2]>P[Q[0]][2] else -1
            old= len(S);W,H=size(S,P);g0=W if sgn==-1 else H
            S=trim(P,S,Q,sgn);assert len(S)-old==max(0,len(Q)-g0)
            A.update(U);T+=G;verify_profile(P,T,S,res)
            W,H=size(S,P);assert len(set(A.values())|axes(W,H))<=len(S)
        U=set(A.values());m=len(S);W,H=size(S,P);oldaxes=axes(W,H)
        S=S+[i];T=T+[i];verify_profile(P,T,S,res)
        W,H=size(S,P);Anew=axes(W,H);assert len(Anew-oldaxes)<=1
        D=pair([P[j]for j in T]);D0=virt_pair(P,S);assert D0<=D
        if len(U|Anew)<=m:p=min(D-U);res['available_general_colors']+=1
        else:
            assert len(U|Anew)==m+1 and len((Anew-oldaxes)-U)==1
            p=min((Anew-oldaxes)-U);res['forced_new_axis_colors']+=1
        assert p not in U and p in D;A[i]=p;U.add(p)
        assert len(U|Anew)<=len(S)
        for u,v in combinations(T,2):
            if A[u]==A[v]:assert not Fcomp(P[u],P[v])
        for u,z in A.items():
            # Full subtree membership can be checked directly by actual
            # root replacement in the full stock.
            assert z in N(P,P[u])
        res['tree_nodes']+=1
        return S,A,T
    S,A,T=solve(root);assert len(A)==n
    assert volume(P,[arcs(P,r)for r in range(3)])>=n
    res['tree_stocks']+=1;res['tree_roots']+=n
def ferrers(h):
    # d ascending block sizes h_j decreasing; in F order reverse blocks, each increasing.
    Z=[];c=0
    for k in h:Z.append(list(range(c,c+k)));c+=k
    return [z for h0 in Z[::-1]for z in h0]
def block(h):
    dd=ferrers(h);k=len(dd);P=[(100*i,-100*i-d,d)for i,d in enumerate(dd)]
    assert pair(P)=={(j+1,z)for j,H in enumerate(h)for z in range(1,H+1)}
    return P,list(range(1,k))+[-1]
def merge_profiles(profiles,descending,res):
    children=[block(h)for h in profiles]
    # embed uses increasing a,c, hence decreasing d. reverse child
    # arrangement according to desired width-order d direction.
    raw=children if descending else children[::-1]
    P,F=embed(raw);root=len(P)-1
    ids=[];start=0
    for B,q in raw:
        ids.append(list(range(start,start+len(B))));start+=len(B)
    if not descending:ids=ids[::-1]
    S=[];T=[];M=set();A={}
    for B,h in zip(ids,profiles):
        V=virt_pair(P,B);assert len(V)==len(B)
        # Legal each F chain: nested prefix lists -> greedy.
        local=set()
        for k,i in enumerate(B):
            D=pair([P[j]for j in B[:k+1]]);z=min(D-local);local.add(z);A[i]=z
        assert local<=V
        if not S:S=B[:];T=B[:];M=set(V);continue
        W,H=size(S,P);assert V-M=={(y,z)for y,z in V if y>W}
        old=len(S);S=trim(P,S,B,-1)
        assert len(S)-old==len(V-M)
        T+=B;M|=V;verify_profile(P,T,S,res);assert len(S)==len(M)
    S.append(root);T.append(root);verify_profile(P,T,S,res)
    D=pair(P);U=set(A.values());assert len(D)>=len(S)>len(U)
    z=min(D-U);A[root]=z
    for i,j in combinations(range(len(P)),2):
        if A[i]==A[j]:assert not Fcomp(P[i],P[j])
    for i,z in A.items():assert z in N(P,P[i])
    assert volume(P,[arcs(P,r)for r in range(3)])>=len(P)
    res['profile_stocks']+=1;res['profile_roots']+=len(P)

from itertools import permutations
def double_trim(P,A,B):
    W,H=size(A,P);high=min(P[i][2]for i in B)>max(P[i][2]for i in A)
    if not high:assert max(P[i][2]for i in B)<min(P[i][2]for i in A)
    if high:
        r=ranks_seq(B,P,-1,True);s=ranks_seq(B,P,1,False);a,b=W,H
    else:
        r=ranks_seq(B,P,1,True);s=ranks_seq(B,P,-1,False);a,b=H,W
    t=next((j for j in range(len(B))if r[j]<=a and s[j]>b),len(B))
    return [i for j,i in enumerate(B[:t])if r[j]>a]+A+[i for j,i in enumerate(B[t:],t)if s[j]>b]
def seqr(P,s,b):
    H=[0]*len(P)
    for i in (range(len(P)-1,-1,-1)if b else range(len(P))):
        H[i]=1+max((H[j]for j in(range(i+1,len(P))if b else range(i))if s*(P[j]-P[i])*(1 if b else -1)>0),default=0)
    return H
def seqbody(P):
    D=set()
    for t in P:
        W=max(seqr([x for x in P if x<=t],-1,False));H=max(seqr([x for x in P if x>=t],1,False))
        D.update(product(range(1,W+1),range(1,H+1)))
    return D

def crop(P,S,W,H):
    p=ranks_seq(S,P,-1,True);q=ranks_seq(S,P,1,True)
    T=[i for i,a,b in zip(S,p,q)if a<=W and b<=H]
    R={ (y,z)for y,z in virt_pair(P,S)if y<=W and z<=H}
    assert len(T)==len(R)
    if T:assert virt_pair(P,T)==R
    else:assert not R
    return T
def maxima(M):
    return sorted(p for p in M if not any(p!=q and p[0]<=q[0]and p[1]<=q[1]for q in M))
def nested_match(seq,dual):
    # graph left actual prefix cells -> full mixed slots.
    A=seqr(seq,-1,not dual);B=seqr(seq,1,dual);R=list(zip(A,B))
    domains=[seqbody(seq[:i+1])for i in range(len(seq))]
    owner={};col=[];M={}
    def add(p,seen):
        for j,(y,z)in enumerate(R):
            if j in seen or p[0]>y or p[1]>z:continue
            seen.add(j)
            if j not in owner or add(owner[j],seen):
                owner[j]=p;M[p]=j;return True
        return False
    for D in domains:
        done=False
        for p in sorted(D-set(col)):
            if add(p,set()):
                col.append(p);done=True;break
        assert done
    while True:
        used=set(col);change=None
        for k,(y,z)in enumerate(col):
            for a,b in product(range(1,y+1),range(1,z+1)):
                if (a,b)not in used:change=(k,(a,b));break
            if change:break
        if not change:break
        k,p=change;q=col[k];j=M.pop(q);M[p]=j;owner[j]=p;col[k]=p
    assert len(set(col))==len(seq)==len(set(M.values()))
    for p,D in zip(col,domains):
        assert p in D and p[0]<=R[M[p]][0]and p[1]<=R[M[p]][1]
    return col
res=Counter()
for n in range(1,8):
    for p in permutations(range(n)):
        for dual in (False,True):
            U=nested_match(p,dual);res['mixed_chain_matchings']+=1;res['matched_slots']+=n
        D=seqbody(p)
        if len(D)==n:
            P=[(100*i,-100*i-z,z)for i,z in enumerate(p)];S=list(range(n))
            for W,H in product(range(1,max(y for y,z in D)+1),range(1,max(z for y,z in D)+1)):
                crop(P,S,W,H);res['tight_crops']+=1
# Mixed parent stocks, tight but arbitrary Ferrers shapes and arbitrary d ordering.
for t in range(240):
    hs=[sorted([R.randrange(1,5)for _ in range(1+R.randrange(3))],reverse=True)for j in range(2+t%3)]
    raw=[block(h)for h in hs];P,F=embed(raw);root=len(P)-1
    ids=[];i=0
    for B,_ in raw:
        ids.append(list(range(i,i+len(B))));i+=len(B)
    ds=[virt_pair(P,S)for S in ids];M=set().union(*ds);A={}
    for S,D in zip(ids,ds):
        U=nested_match([P[i][2]for i in S],False)
        for i,p in zip(S,U):A[i]=p
        assert set(U)==D  # tight actual F chain
    DS=pair(P[:-1]);D=pair(P)
    if DS-M:
        A[root]=min(DS-M);res['cross_surplus_stocks']+=1
        if len(DS-M)>=2:res['multi_surplus_nonmandatory']+=1
    else:
        supply={}
        for v in maxima(M):
            j=next(j for j,B in enumerate(ds)if v in B)
            supply[j]=max(supply.get(j,0),v[0])
        order=sorted(supply,key=lambda j:min(P[i][2]for i in ids[j]))
        S=[];T=[];M0=set()
        for j in order:
            Q=crop(P,ids[j],supply[j],10**6);V=virt_pair(P,Q)
            if not S:S=Q;T=ids[j][:];M0=set(V);continue
            W,H=size(S,P);assert min(P[i][2]for i in Q)>max(P[i][2]for i in S)
            assert V-M0=={(y,z)for y,z in V if y>W}
            old=len(S);S=trim(P,S,Q,-1);assert len(S)-old==len(V-M0)
            M0|=V;T+=ids[j];verify_profile(P,T,S,res)
        assert M0==M and len(S)==len(M)
        S.append(root);verify_profile(P,T+[root],S,res)
        assert virt_pair(P,S)<=D and len(D)>len(M)
        A[root]=min(D-M);res['no_cross_virtual_stocks']+=1
    for i,j in combinations(range(len(P)),2):
        if A[i]==A[j]:assert not Fcomp(P[i],P[j])
    for i,p in A.items():assert p in N(P,P[i])
    assert volume(P,[arcs(P,r)for r in range(3)])>=len(P)
    res['mixed_parent_stocks']+=1;res['mixed_parent_roots']+=len(P)
print(json.dumps(dict(res),sort_keys=True))
print('PASS exact tight crops, arbitrary mixed-profile parent colors, mixed-rank matching controls')
