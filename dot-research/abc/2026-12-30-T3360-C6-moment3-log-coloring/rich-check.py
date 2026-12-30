#!/usr/bin/env python3
"""Exact check: logarithmic coloring for moment3 tetrahedral hypergraphs and all inscribed facets."""
import itertools,math,random,json,hashlib
def det(A):
    A=[list(map(int,row)) for row in A];n=len(A);s=1;last=1
    for k in range(n-1):
        if not A[k][k]:
            p=next((i for i in range(k+1,n) if A[i][k]),None)
            if p is None:return 0
            A[k],A[p]=A[p],A[k];s=-s
        piv=A[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                z=A[i][j]*piv-A[i][k]*A[k][j]
                assert z%last==0
                A[i][j]=z//last
            A[i][k]=0
        last=piv
    return s*A[-1][-1]
def inventory(rows):
    n=len(rows);lower=[];upper=[];bad=0
    # rows are [1,x,y,z,h]. Orientation of horizontal tetra is positive for moment order.
    for T in itertools.combinations(range(n),4):
        ori=det([rows[i][:4] for i in T]);assert ori>0
        sig=[det([rows[i] for i in T]+[rows[j]]) for j in range(n) if j not in T]
        if not all(sig):bad+=1
        if min(sig)>0:lower.append(T)
        if max(sig)<0:upper.append(T)
    assert not bad
    return lower,upper
def inscribed_inventory(rows):
    n=len(rows);out=[]
    for T in itertools.combinations(range(n),4):
        sig=[det([rows[i] for i in T]+[rows[j]]) for j in range(n) if j not in T]
        assert all(sig)
        if min(sig)>0 or max(sig)<0:out.append(T)
    return out
def non5(H):
    tests=0
    for A,B in itertools.combinations(H,2):
        a=b=0
        for x in sorted(set(A)|set(B)):
            aa,bb=a,b
            if x in A:a=max(a,bb+1)
            if x in B:b=max(b,aa+1)
        assert max(a,b)<5,(A,B,a,b)
        tests+=1
    return tests
def interval_tree(n,arity=3):
    Q=[tuple(range(n))];out=[];depth=0
    while any(len(C)>1 for C in Q):
        P=[]
        for C in Q:
            k=min(arity,len(C));m=len(C)
            for j in range(k):
                V=C[j*m//k:(j+1)*m//k]
                if V:P.append(V)
        depth+=1;out.append(P);Q=P
    return out
def graph_cert(n,H,arity=3):
    levels=interval_tree(n,arity);allE=set();pagesTests=0;occ=0;maxpage=0
    for Lev in levels:
        LE=set()
        for C in Lev:
            c=set(C);before=set();after=set()
            for T in H:
                inside=sorted(c.intersection(T));outside=set(T)-c
                if len(inside)<2 or not outside:continue
                assert len(inside)<=3
                E=set(itertools.combinations(inside,2))
                if any(x<C[0] for x in outside):before.update(E)
                if any(x>C[-1] for x in outside):after.update(E)
            for E in (before,after):
                maxpage=max(maxpage,len(E))
                for (a,b),(c0,d) in itertools.combinations(sorted(E),2):
                    assert not(a<c0<b<d or c0<a<d<b)
                    pagesTests+=1
            e=before|after
            assert len(C)<3 or len(e)<=3*len(C)-6
            LE|=e;occ+=len(e)
        assert len(LE)<=3*n
        allE|=LE
    assert all(any(e in allE for e in itertools.combinations(T,2)) for T in H)
    return allE,len(levels),pagesTests,occ,maxpage
def color(n,E):
    adj=[set() for _ in range(n)]
    for a,b in E:adj[a].add(b);adj[b].add(a)
    S=set(range(n));degeneracy=0;order=[]
    while S:
        x=min(S,key=lambda a:(len(adj[a]&S),a));degeneracy=max(degeneracy,len(adj[x]&S));S.remove(x);order.append(x)
    C={}
    for x in order[::-1]:
        used={C[y] for y in adj[x] if y in C}
        C[x]=next(c for c in range(n+1) if c not in used)
    assert all(C[a]!=C[b] for a,b in E)
    return C,degeneracy

def inventory_nonsimple(rows):
    n=len(rows);lo=set();up=set()
    for T in itertools.combinations(range(n),4):
        assert det([rows[i][:4] for i in T])>0
        oth=[j for j in range(n) if j not in T]
        sig=[det([rows[i] for i in T]+[rows[j]]) for j in oth]
        full=tuple(sorted(T+tuple(j for j,s in zip(oth,sig) if not s)))
        if min(sig)>=0 and max(sig)>0:lo.add(full)
        if max(sig)<=0 and min(sig)<0:up.add(full)
    return sorted(lo),sorted(up)
def arbitrary_graph(n,H,arity):
    levels=interval_tree(n,arity);allE=set();checked=0;occ=0
    for Lev in levels:
        for C in Lev:
            c=set(C);before=set();after=set()
            for T in H:
                inside=sorted(c.intersection(T));outside=set(T)-c
                if len(inside)<2 or not outside:continue
                e=tuple(inside[:2])
                if any(x<C[0] for x in outside):before.add(e)
                if any(x>C[-1] for x in outside):after.add(e)
            for E in (before,after):
                for (a,b),(c0,d) in itertools.combinations(sorted(E),2):
                    assert not(a<c0<b<d or c0<a<d<b);checked+=1
            E=before|after
            assert len(C)<3 or len(E)<=3*len(C)-6
            allE|=E;occ+=len(E)
    assert all(any(e in allE for e in itertools.combinations(T,2)) for T in H)
    return allE,len(levels),checked,occ
def main():
    rng=random.Random(321001);sha=hashlib.sha256();out=[]
    for n,r in ((9,5),(12,6),(16,8),(20,10)):
        for st in range(3):
            t=list(range(n));S0=set(rng.sample(t,r));f=[0 if i in S0 else rng.randrange(1,10**5) for i in t]
            A=[[1,x,x*x,x*x*x,h] for x,h in zip(t,f)]
            lo,up=inventory_nonsimple(A)
            assert tuple(sorted(S0)) in lo
            P=non5(lo)+non5(up)
            for cap in (4,r):
                ll=[T for T in lo if len(T)>=cap];uu=[T for T in up if len(T)>=cap]
                E,d,p,o=arbitrary_graph(n,ll,cap-1);F,d2,p2,o2=arbitrary_graph(n,uu,cap-1)
                C,k=color(n,E|F)
                assert k<12*d
                assert all(len({C[a] for a in T})>1 for T in ll+uu)
                rec=dict(n=n,stock=st,cap=cap,lower=len(ll),upper=len(uu),full_lower=len(lo),full_upper=len(up),max_face=max(map(len,lo+up)),radon_pairs=P,levels=d,page_pair_checks=p+p2,graph_edges=len(E|F),colors=max(C.values())+1)
                out.append(rec);print(json.dumps(rec),flush=True)
                sha.update(json.dumps([f,cap,ll,uu,sorted(E),sorted(F),C],sort_keys=True,separators=(',',':')).encode()+b'\n')
    print(json.dumps(dict(banks=len(out),target_faces=sum(x['lower']+x['upper'] for x in out),page_pair_checks=sum(x['page_pair_checks'] for x in out),sha256=sha.hexdigest())),flush=True)
if __name__=='__main__':main()
