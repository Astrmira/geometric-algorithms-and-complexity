
import sympy as sp, json, random
from fractions import Fraction as F
from itertools import combinations
from math import lcm,gcd
t=sp.symbols('t')
def numer(f):return sp.Poly(sp.fraction(sp.cancel(f))[0],t,domain=sp.QQ)
def denom(f):return sp.Poly(sp.fraction(sp.cancel(f))[1],t,domain=sp.QQ)
def toF(x):return F(int(sp.numer(x)),int(sp.denom(x)))
def det(M):
    A=[list(map(F,r)) for r in M];n=len(A);s=F(1)
    for i in range(n):
        j=next((j for j in range(i,n) if A[j][i]),None)
        if j is None:return F(0)
        if j!=i:A[i],A[j]=A[j],A[i];s=-s
        p=A[i][i];s*=p
        for j in range(i+1,n):
            u=A[j][i]/p
            for k in range(i+1,n):A[j][k]-=u*A[i][k]
    return s
def sg(x):return (x>0)-(x<0)
def row(u):return [*u,F(1)]
def lower(U,W):
    A=[row(u) for u in U];L=[[*u,w,F(1)] for u,w in zip(U,W)];n=len(U);T=set();checks=0
    for S in combinations(range(n),4):
        d=det([A[i] for i in S]);assert d
        v=[det([L[i] for i in S+(j,)]) for j in range(n) if j not in S]
        assert all(v);checks+=len(v)
        if all(x*d<0 for x in v):T.add(S)
    return T,checks
def generic(U,seed):
    rng=random.Random(seed);n=len(U)
    while True:
        W=[F(rng.randrange(-50,51)) for _ in U]
        if all(det([(*U[i],W[i],F(1)) for i in S]) for S in combinations(range(n),5)):return W
def persistent_check(T,n):
    # Physical labels 0..n-1, interior labels 1..n-2.
    G={tuple(sorted((a,b))) for t in T for a,b in combinations(t,2)}
    assert all((i,i+1) in G for i in range(n-1))
    for a,b,c,d in combinations(range(1,n-1),4):
        if (a,c) in G and (b,d) in G:assert (a,d) in G
    for a,b in G:
        if 1<=a<b<n-1 and b>a+1:assert any((a,x) in G and (x,b) in G for x in range(a+1,b))
    R=set()
    for i,j in G:
        if i==0 or j==n-1:continue
        a=max(r for r in range(i) if (r,j) in G)
        b=min(r for r in range(j+1,n) if (i,r) in G)
        R.add((a,i,j,b))
    assert R==T
    E=set()
    def rec(lo,hi):
        if hi-lo<2:return
        m=(lo+hi)//2;L=set();R=set();M=set()
        for j in range(m,hi):
            V=[i for i in range(lo,m) if (i,j) in G]
            L.update(zip(V,V[1:]))
        for i in range(lo,m):
            V=[j for j in range(m,hi) if (i,j) in G]
            R.update(zip(V,V[1:]))
            if not V:continue
            j=V[-1]
            if i==min(r for r in range(lo,j) if (r,j) in G):M.add((i,j))
        for (a,b),(c,d) in combinations(L|R|M,2):
            assert not (a<c<b<d or c<a<d<b)
        for a,i,j,b in T:
            if not lo<=i<m<=j<hi or a==0 or b==n-1:continue
            if a>=lo:assert (a,i) in L
            elif b<hi:assert (j,b) in R
            else:assert (i,j) in M
        E.update(L|R|M);rec(lo,m);rec(m,hi)
    rec(1,n-1)
    Q=set(range(1,n-1));C={};stack=[]
    while Q:
        v=min(Q,key=lambda v:sum(tuple(sorted((v,u))) in E for u in Q if u!=v))
        stack.append(v);Q.remove(v)
    for v in stack[::-1]:
        used={C[u] for u in C if tuple(sorted((v,u))) in E}
        C[v]=next(k for k in range(n) if k not in used)
    b=max(set(C.values()),key=lambda k:list(C.values()).count(k))
    I={i for i,c in C.items() if c==b};assert not any(set(t)<=I for t in T)
    return len(G),len(E),len(I)
curves=[(t,t*t),(t*t,t**3+t),(t**3-t,t**4-2*t*t+t),(t+t**3,t**5-3*t**3+t),(t/(1+t*t),t*t/(1-t)),((t*t-1)/(t+2),(t**3-t)/(t*t+1))]
out=[]
for z,(P,Q0) in enumerate(curves):
    R=sp.cancel(1+P*P+Q0*Q0)
    U=[sp.cancel(2*P/R),sp.cancel(2*Q0/R),sp.cancel((R-2)/R)]
    assert sp.cancel(sum(x*x for x in U)-1)==0
    D=max(max(numer(x).degree(),denom(x).degree()) for x in U)
    Q=sp.lcm(sp.lcm(denom(U[0]),denom(U[1])),denom(U[2]))
    E=Q.degree();assert E<=3*D
    der=[[sp.cancel(sp.diff(x,t,k)) for x in U] for k in range(1,4)]
    # Multiply out common derivative denominators BEFORE determinant;
    # all matrix entries below are exact polynomials, not rational expressions.
    N=[[sp.Poly(sp.cancel(d*Q.as_expr()**(k+2)),t,domain=sp.QQ) for d in row] for k,row in enumerate(der)]
    A=N[0][0];B=N[1][1]*N[0][0]-N[0][1]*N[1][0]
    C=sp.Poly(sp.Matrix([[p.as_expr() for p in rr] for rr in N]).det(method='domain-ge'),t,domain=sp.QQ)
    assert all(not x.is_zero for x in [A,B,C])
    assert A.degree()<=2*E and B.degree()<=5*E and C.degree()<=9*E
    critical=(Q*A*B*C).sqf_part()
    intervals=critical.intervals(eps=sp.Rational(1,10**9));roots=len(intervals)
    assert roots<=17*E
    groups={};discard=0
    for k in range(-18,19):
        v=sp.Rational(k,12)+sp.Rational(1,101)
        if critical.eval(v)==0:discard+=1;continue
        if any(a<=v<=b for (a,b),m in intervals):
            discard+=1;continue
        idx=sum(int(bool(b<v)) for (a,b),m in intervals)
        p=tuple(toF(x.subs(t,v)) for x in U)
        assert sum(x*x for x in p)==1
        groups.setdefault(idx,[]).append((v,p))
    orient=0
    for idx,S in groups.items():
        signs={sg(det([row(p) for v,p in V])) for V in combinations(S,4)}
        assert len(signs)<=1 and 0 not in signs
        orient+=len(list(combinations(S,4)))
        # Exact monotonic param x and derivative signs throughout the sampled arc.
        assert len({sg(toF(der[0][0].subs(t,v))) for v,p in S})==1
    S=max(groups.values(),key=len)
    # Choose a representative 6--12 labels of the largest arc.
    V=[p for v,p in S[:12]];n=len(V);assert n>=4
    W=generic(V,12345+z);T,c=lower(V,W)
    g,e,ind=persistent_check(T,n)
    out.append(dict(curve=z,D=D,common_den_degree=E,critical_real_roots=int(roots),critical_excluded=discard,
      occupied_arcs=len(groups),sample_labels=sum(len(v) for v in groups.values()),
      arc_affine_minors=orient,chosen_arc_labels=n,regular_tets=len(T),regular_support_signs=c,
      actual_graph_edges=g,cover_edges=e,independent=ind))
print(json.dumps(out,indent=2))
