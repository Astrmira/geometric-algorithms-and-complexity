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
def main():
    rng=random.Random(20261230);sha=hashlib.sha256();out=[]
    for n in (7,9,12,16,20):
        for stock in range(3):
            # Nonuniform integer moment parameters, arbitrary heights perturbations.
            t=sorted(rng.sample(range(-4*n,4*n+1),n))
            if stock==0:f=[x**4+rng.randrange(-20,21) for x in t]
            elif stock==1:f=[rng.randrange(-10**6,10**6) for _ in t]
            else:f=[(-1)**i*(x**4+rng.randrange(1,500)) for i,x in enumerate(t)]
            A=[[1,x,x*x,x*x*x,h] for x,h in zip(t,f)]
            low,up=inventory(A);ip=1<<64
            Y=[(ip**3*x,ip**2*x*x+(x**4-h),ip*x*x*x) for x,h in zip(t,f)]
            W=[[1,*p,sum(y*y for y in p)] for p in Y]
            lo2,up2=inventory(W)
            assert low==lo2 and up==up2
            S=[[1+sum(v*v for v in p),*(2*v for v in p),sum(v*v for v in p)-1] for p in Y]
            facets=inscribed_inventory(S)
            assert set(facets)==set(low)|set(up)
            P=non5(low)+non5(up)
            E,d,p,o,m=graph_cert(n,low);F,d2,p2,o2,m2=graph_cert(n,up)
            assert d==d2
            cl,k=color(n,E);cf,j=color(n,E|F)
            assert k<6*d and j<12*d
            assert all(len({cl[a] for a in T})>1 for T in low)
            assert all(len({cf[a] for a in T})>1 for T in facets)
            c1=max(cl.values())+1;c2=max(cf.values())+1
            indep=max(list(cf.values()).count(a) for a in set(cf.values()))
            assert indep*c2>=n
            o=dict(n=n,stock=stock,lower=len(low),upper=len(up),actual_inscribed_facets=len(facets),radon_pair_controls=P,levels=d,page_pair_checks=p+p2,page_edge_occurrences=o+o2,lower_graph_edges=len(E),full_graph_edges=len(E|F),lower_degeneracy=k,all_degeneracy=j,lower_colors=c1,full_colors=c2,full_independent_color=indep)
            out.append(o);print(json.dumps(o),flush=True)
            sha.update(json.dumps([t,f,low,up,sorted(E),sorted(F),cf],sort_keys=True,separators=(',',':')).encode()+b'\n')
    print(json.dumps(dict(stocks=len(out),vertices=sum(x['n'] for x in out),actual_facets=sum(x['actual_inscribed_facets'] for x in out),radon_pair_controls=sum(x['radon_pair_controls'] for x in out),page_pair_checks=sum(x['page_pair_checks'] for x in out),page_edge_occurrences=sum(x['page_edge_occurrences'] for x in out),sha256=sha.hexdigest())),flush=True)
if __name__=='__main__':main()
