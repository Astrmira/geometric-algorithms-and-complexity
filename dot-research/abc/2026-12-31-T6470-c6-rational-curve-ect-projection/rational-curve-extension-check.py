from fractions import Fraction as F
from itertools import combinations
from math import lcm,comb,ceil,log2
from collections import defaultdict
import json,random
def det(M):
    a=[list(r) for r in M];n=len(a);s=1;old=1
    for k in range(n-1):
        t=next((i for i in range(k,n) if a[i][k]),None)
        if t is None:return 0
        if t!=k:a[t],a[k]=a[k],a[t];s=-s
        v=a[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                w=a[i][j]*v-a[i][k]*a[k][j]
                assert w%old==0;a[i][j]=w//old
            a[i][k]=0
        old=v
    return s*a[-1][-1]
def integerrow(r):
    D=lcm(*(F(x).denominator for x in r))
    return tuple(int(F(x)*D) for x in r)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def alt(A,B):
    a=b=0
    for i in sorted(A|B):
        aa,bb=a,b
        if i in A:a=max(a,bb+1)
        if i in B:b=max(b,aa+1)
    return max(a,b)
def cross(e,f):
    a,b=e;c,d=f
    return a<c<b<d or c<a<d<b
def cover(V,H,r,k,counts):
    if not H:return set()
    counts['recursive_nonempty_families']+=1
    assert all(len(s)>=k and s<=set(V) for s in H)
    for A,B in combinations(H,2):
        assert alt(A,B)<r;counts['recursive_strong_interlacing_checks']+=1
    if r==4:
        G={tuple(sorted(s)[:2]) for s in H}
        for a,b in combinations(sorted(G),2):
            assert not cross(a,b);counts['base_noncrossing_pair_checks']+=1
        assert len(G)<=2*len(V)
        return G
    assert len(V)>=2 and k>2**(r-4)
    L,R=V[:len(V)//2],V[len(V)//2:];A=set(L);B=set(R)
    H1=set();H2=set();H3=set();H4=set();kk=(k+1)//2
    for e in H:
        f=e&A;g=e&B
        if not g:H1.add(e)
        elif not f:H2.add(e)
        else:
            counts['crossing_projections']+=1
            if len(f)>=len(g):assert len(f)>=kk;H3.add(f)
            else:assert len(g)>=kk;H4.add(g)
    G=cover(L,H1,r,k,counts)|cover(R,H2,r,k,counts)|cover(L,H3,r-1,kk,counts)|cover(R,H4,r-1,kk,counts)
    assert all(any(set(e)<=h for e in G) for h in H)
    return G

import sympy as sp
def all_facets(X,W):
    n=len(X);d=len(X[0]);rows=[integerrow((1,*p,w)) for p,w in zip(X,W)]
    fs=[set(),set(),set()];cert=[];count=0;strict=0;dependent=0
    for ids in combinations(range(n),d+1):
        AA=[rows[i] for i in ids]
        c=tuple((-1)**j*det([r[:j]+r[j+1:] for r in AA]) for j in range(d+2));count+=1
        if not any(c):dependent+=1;continue
        val=[dot(c,row) for row in rows];assert all(val[i]==0 for i in ids)
        outs=[z for i,z in enumerate(val) if i not in ids]
        if min(outs)>=0:pass
        elif max(outs)<=0:c=tuple(-x for x in c);outs=[-x for x in outs]
        else:continue
        if not all(x>0 for x in outs):return None
        k=0 if c[-1]>0 else 1 if c[-1]<0 else 2
        fs[k].add(frozenset(ids));cert.append((ids,c));strict+=len(outs)
    assert fs[0] and fs[1]
    return fs,cert,strict,count,dependent
def sphere(p):
    z=dot(p,p);q=tuple(2*x/(1+z) for x in p)+((z-1)/(1+z),);assert dot(q,q)==1
    return q
def fcheck(d,kind):
    t=sp.Symbol('t');b=1 if kind=='polynomial' else 2+t*t
    g=[b]+[t**j for j in range(1,d)]+[t**(d+1)]
    W=[sp.Poly(sp.wronskian(g[:j],t),t) for j in range(1,d+2)]
    assert all(not w.is_zero for w in W)
    K=d+1;Tbound=K*(d+1)*(d+2)//2
    ts=sorted({F(a,b) for a,b in [(-11,5),(-9,5),(-3,2),(-6,5),(-11,12),(-7,9),(-4,7),(-3,8),(-1,10),(0,1),(1,9),(3,8),(5,9),(7,9),(9,10),(6,5),(8,5),(27,13),(12,5)]})
    n=len(ts)
    tsS=[sp.Rational(x.numerator,x.denominator) for x in ts]
    groups=[];rootflags=[];last=None;rc=0;roots=0
    for i,s in enumerate(tsS):
        if any(w.eval(s)==0 for w in W):
            groups.append([i]);rootflags.append(True);last=None;roots+=1
        elif last is None:
            groups.append([i]);rootflags.append(False);last=s
        else:
            m=sum(int(w.count_roots(last,s)) for w in W);rc+=len(W)
            if m:groups.append([i]);rootflags.append(False)
            else:groups[-1].append(i)
            last=s
    assert len(groups)<=2*Tbound+1
    X0=[tuple(F(g0.subs(t,s)/sp.sympify(g[0]).subs(t,s)) for g0 in g[1:]) for s in tsS]
    rng=random.Random(141612+d*100+len(kind))
    for trial in range(20):
        M=[[rng.randint(-5,5) for _ in range(d)] for _ in range(d)]
        if not det(M):continue
        X=[tuple(dot(row,p) for row in M) for p in X0]
        res=all_facets(X,[dot(p,p) for p in X])
        if res is not None:break
    else:raise AssertionError('no simplicial exact inscribed stock')
    rows=[integerrow((1,*p)) for p in X]
    signs=set();globalcount=0;zeros=0
    for ids in combinations(range(n),d+1):
        v=det([rows[i] for i in ids]);globalcount+=1
        if not v:zeros+=1
        else:signs.add(v>0)
    assert len(signs)==2
    localcount=0
    for group in groups:
        SS=set()
        for ids in combinations(group,d+1):
            v=det([rows[i] for i in ids]);assert v;SS.add(v>0);localcount+=1
        assert len(SS)<=1
    for true in (True,False):
        if true:R=res
        else:
            for trial in range(20):
                R=all_facets(X,[F(rng.randint(-1000000,1000000),rng.randint(1,11)) for p in X])
                if R is not None:break
            else:raise AssertionError('no generic weighted lift')
        fs,cert,sstrict,cands,dep=R
        checked=0;counts=defaultdict(int)
        if true:
            P=[sphere(p) for p in X];assert len(set(P))==n
            for ids,a in cert:
                b0=(F(a[0]+a[-1],2),*tuple(F(x,2) for x in a[1:-1]),F(a[-1]-a[0],2))
                vv=[dot(b0,(F(1),*p)) for p in P]
                assert all((v==0 if i in ids else v>0) for i,v in enumerate(vv));checked+=n
        maxind=0;localfacets=0;colored=0
        for group in groups:
            S=set(group);m=len(group)
            H=[{e for e in f if e<=S} for f in fs];assert not H[2]
            localfacets+=len(H[0])+len(H[1]);D=ceil(log2(m));C=comb(D,d-2) if D>=d-2 else 0
            G=cover(group,H[0],d+2,d+1,counts)|cover(group,H[1],d+2,d+1,counts)
            for e in H[0]|H[1]:assert any(set(x)<=e for x in G)
            # exhaustive maximum independent subset in the selected group is cheap.
            best=0;A=None
            for s0 in range(1<<m):
                Z={group[i] for i in range(m) if (s0>>i)&1}
                if any(e<=Z for e in H[0]|H[1]):continue
                if len(Z)>best:best=len(Z);A=Z
            assert best*(8*C+1)>=m
            assert all(not e<=A for f in fs for e in f)
            maxind=max(maxind,best);colored+=m
        print(json.dumps(dict(base_dim=d,kind=kind,lift='true_inscribed' if true else 'arbitrary_weighted',vertices=n,polynomial_degree=K,wronskian_degrees=[w.degree() for w in W],groups=[len(g) for g in groups],singleton_root_parameters=roots,exact_interval_root_counts=rc,globally_mixed_chirotope_count=globalcount,global_zero_base_determinants=zeros,within_group_chirotope_checks=localcount,facet_candidates=cands,lift_rank_deficient_candidates=dep,lower_facets=len(fs[0]),upper_facets=len(fs[1]),vertical_facets=len(fs[2]),strict_lift_outsider_signs=sstrict,sphere_exact_signs=checked,original_wholly_in_group_facets=localfacets,best_group_true_independence=maxind,**counts),sort_keys=True),flush=True)
for d in (3,4):
    for kind in ('polynomial','rational'):
        fcheck(d,kind)
