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

from fractions import Fraction as F
def inv(P):
    n=len(P);W=[[1,*p,sum(x*x for x in p)] for p in P];lo=[];up=[];oris=set()
    for T in itertools.combinations(range(n),4):
        ori=det([W[i][:4] for i in T]);assert ori;oris.add(ori>0)
        sig=[det([W[i] for i in T]+[W[j]])*ori for j in range(n) if j not in T]
        assert all(sig)
        if min(sig)>0:lo.append(T)
        if max(sig)<0:up.append(T)
    return lo,up,len(oris)
def orient(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def crosses(P,e,f):
    a,b=e;c,d=f
    if len({a,b,c,d})<4:return False
    return orient(P[a],P[b],P[c])*orient(P[a],P[b],P[d])<0 and orient(P[c],P[d],P[a])*orient(P[c],P[d],P[b])<0
def margin(P,C):
    s=set(C);out=[i for i in range(len(P)) if i not in s]
    lo=min(P[i][2] for i in C);hi=max(P[i][2] for i in C);tau=hi-lo
    H=min(max(P[i][2]-hi,lo-P[i][2]) for i in out)
    assert H>tau
    D=max([0]+[max(abs(P[i][d]-P[j][d]) for d in (0,1)) for i,j in itertools.combinations(C,2)])
    L=max(max(abs(P[i][d]-P[j][d]) for d in (0,1)) for i in C for j in out)
    Delta=min([10**50]+[abs(orient(P[i],P[j],P[k])) for i,j,k in itertools.combinations(C,3)])
    assert Delta>0
    e=F(2*tau*L,H)
    err=8*D*e+8*e*e
    assert Delta>err,(C,Delta,err,tau,H,D,L)
    return tau,H,D,L,Delta,e,err
def local(P,C,Hedges):
    s=set(C);lo=min(P[i][2] for i in C);hi=max(P[i][2] for i in C)
    A=set();B=set()
    for T in Hedges:
        ins=sorted(s.intersection(T));out=set(T)-s
        if len(ins)<2 or not out:continue
        E=set(itertools.combinations(ins,2))
        if any(P[i][2]<lo for i in out):A|=E
        if any(P[i][2]>hi for i in out):B|=E
    checks=0
    for E in (A,B):
        for e,f in itertools.combinations(sorted(E),2):
            assert not crosses(P,e,f),(P,C,e,f);checks+=1
        assert len(C)<3 or len(E)<=3*len(C)-6
    return A|B,checks,len(A)+len(B)
def graph(P,levels,H):
    G=set();checks=occ=0
    for Lev in levels:
        for C in Lev:
            E,p,o=local(P,C,H);G|=E;checks+=p;occ+=o
    assert all(any(e in G for e in itertools.combinations(T,2)) for T in H)
    return G,checks,occ
def color(n,E):
    adj=[set() for _ in range(n)]
    for a,b in E:adj[a].add(b);adj[b].add(a)
    S=set(range(n));D=0;order=[]
    while S:
        x=min(S,key=lambda a:(len(adj[a]&S),a));D=max(D,len(adj[x]&S));S.remove(x);order.append(x)
    C={}
    for x in order[::-1]:
        used={C[y] for y in adj[x] if y in C};C[x]=next(c for c in range(n+1) if c not in used)
    return C,D
def ternary(n):
    Q=[tuple(range(n))];out=[]
    while any(len(C)>1 for C in Q):
        S=[]
        for C in Q:
            k=min(3,len(C));m=len(C)
            for j in range(k):
                T=C[j*m//k:(j+1)*m//k]
                if T:S.append(T)
        out.append(S);Q=S
    return out
def generate(n,mode,rng):
    xy=[]
    for i in range(n):
        while True:
            if mode==0:x=i+1;y=(i+1)**2
            else:x=rng.randrange(-10*n,10*n);y=rng.randrange(-10*n,10*n)
            p=(x,y)
            if p not in xy and all(orient(a,b,p) for a,b in itertools.combinations(xy,2)):xy.append(p);break
    levels=ternary(n);rad=10**12;z=[0]*n;h=len(levels)
    parent=[tuple(range(n))]
    for lev,L in enumerate(levels):
        for C in parent:
            child=[T for T in L if T[0] in C]
            for j,T in enumerate(child):
                for i in T:z[i]+=j*rad**(h-lev)
        parent=L
    P=[(*p,z[i]+rng.randrange(1,1000000)) for i,p in enumerate(xy)]
    # Ensure generic projected 4-affine orientation and 5-power determinants.
    return P,levels
def main():
    # Opposite-side and thick-layer obstructions are actual disjoint tetrahedral pairs.
    opp=[(-1,0,1),(1,0,1),(0,0,3),(0,1,3),(0,-1,-1),(0,1,-1),(0,0,-3),(1,0,-3)]
    thick=[(-1,0,0),(1,0,0),(100,0,3),(100,1,3),(0,-1,2),(0,1,2),(-100,0,3),(-100,0,4)]
    for P in (opp,thick):
        assert det([[1,*p] for p in P[:4]]) and det([[1,*p] for p in P[4:]])
        assert crosses(P,(0,1),(4,5))
    assert min(p[2] for p in opp[:4])>max(p[2] for p in opp[4:])
    assert min(p[0]-20*p[2] for p in thick[:4])> -20>max(p[0]-20*p[2] for p in thick[4:])
    print(json.dumps(dict(kind='disjoint_tetra_negative_controls',opposite_side_crossing=True,thick_same_side_crossing=True)),flush=True)
    rng=random.Random(523028);sha=hashlib.sha256();out=[]
    for n in (9,12,18,24,27):
        for mode in (0,1):
            P,L=generate(n,mode,rng);lo,up,sg=inv(P);mg=[]
            for lev in L:
                for C in lev:
                    tau,H,D,W,Delta,e,err=margin(P,C);mg.append((str(Delta),str(err)))
            E,p,o=graph(P,L,lo);F0,p2,o2=graph(P,L,up)
            c,d=color(n,E|F0);assert d<24*len(L)
            assert all(len({c[a] for a in T})>1 for T in lo+up)
            rec=dict(n=n,mode='convex_projection' if mode==0 else 'arbitrary_projection',levels=len(L),mixed_4affine_signs=sg==2,lower=len(lo),upper=len(up),margin_controls=len(mg),page_crossing_checks=p+p2,graph_edge_occurrences=o+o2,graph_edges=len(E|F0),degeneracy=d,colors=max(c.values())+1,independent=max(list(c.values()).count(i) for i in set(c.values())))
            out.append(rec);print(json.dumps(rec),flush=True)
            sha.update(json.dumps([P,L,lo,up,mg,sorted(E),sorted(F0),c],sort_keys=True,separators=(',',':')).encode()+b'\n')
    print(json.dumps(dict(banks=len(out),vertices=sum(x['n'] for x in out),actual_facets=sum(x['lower']+x['upper'] for x in out),margin_controls=sum(x['margin_controls'] for x in out),page_crossing_checks=sum(x['page_crossing_checks'] for x in out),sha256=sha.hexdigest())),flush=True)
if __name__=='__main__':main()
