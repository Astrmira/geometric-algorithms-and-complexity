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
def candidate_facets(base,W):
    d=len(base[0]);rows=[integerrow((1,*p,w)) for p,w in zip(base,W)];n=len(rows)
    low=set();up=set();cert=[];strict=0;candidates=0
    for ids in combinations(range(n),d+1):
        A=[rows[i] for i in ids]
        c=tuple((-1)**j*det([r[:j]+r[j+1:] for r in A]) for j in range(d+2))
        assert c[-1]  # projection full affine rank
        scores=[dot(c,r) for r in rows]
        assert all(scores[i]==0 for i in ids)
        outs=[v for j,v in enumerate(scores) if j not in ids];candidates+=1
        if min(outs)>=0:pass
        elif max(outs)<=0:c=tuple(-z for z in c);outs=[-v for v in outs]
        else:continue
        if not all(x>0 for x in outs):return None
        (low if c[-1]>0 else up).add(frozenset(ids))
        strict+=len(outs);cert.append((ids,c))
    assert low and up
    return low,up,cert,strict,candidates
def base_stock(d,n,kind,seed):
    rng=random.Random(seed)
    if kind=='plain':M=[[int(i==j) for j in range(d+1)] for i in range(d+1)]
    else:
        while True:
            M=[[30]+[rng.randint(-4,5) for _ in range(d)]]
            for j in range(d):M.append([rng.randint(-4,5) for _ in range(d+1)])
            if det(M):break
    X=[]
    for i in range(n):
        t=F(i+1,n+1);r=[t**j for j in range(d+1)];u=[dot(a,r) for a in M]
        assert u[0]>0
        X.append(tuple(x/u[0] for x in u[1:]))
    rows=[integerrow((1,*p)) for p in X]
    sig=set()
    for ids in combinations(range(n),d+1):
        s=det([rows[j] for j in ids]);assert s;sig.add(s>0)
    assert len(sig)==1
    return X,comb(n,d+1)
def sphere(p):
    z=dot(p,p);q=tuple(2*x/(1+z) for x in p)+((z-1)/(1+z),);assert dot(q,q)==1;return q
def full_check(d,n,kind,seed):
    base,chiro=base_stock(d,n,kind,seed);rng=random.Random(seed+91234)
    for is_sphere in (True,False):
        if is_sphere:
            W=[dot(p,p) for p in base];res=candidate_facets(base,W);assert res is not None
        else:
            for trial in range(20):
                W=[F(rng.randrange(-10**7,10**7),rng.randrange(1,17)) for p in base]
                res=candidate_facets(base,W)
                if res is not None:break
            else:raise AssertionError('generic random heights failed')
        L,U,cert,strict,candidates=res;checks=defaultdict(int);D=ceil(log2(n));q=d-2;C=comb(D,q)
        if is_sphere:
            P=[sphere(p) for p in base]
            assert len(set(P))==n
            for ids,a in cert:
                b=(F(a[0]+a[-1],2),*tuple(F(x,2) for x in a[1:-1]),F(a[-1]-a[0],2))
                vals=[dot(b,(F(1),*p)) for p in P]
                assert all((v==0 if i in ids else v>0) for i,v in enumerate(vals))
                checks['sphere_transform_exact_signs']+=n
        V=list(range(n));GL=cover(V,L,d+2,d+1,checks);GU=cover(V,U,d+2,d+1,checks);G=GL|GU
        for H in L|U:assert any(set(e)<=H for e in G)
        # Direct maximal degree elimination, not a proof-dependent cover assumption.
        N=[set() for _ in V]
        for a,b in G:N[a].add(b);N[b].add(a)
        Wset=set(V);ordering=[];maxmin=0
        while Wset:
            i=min(Wset,key=lambda j:(len(N[j]&Wset),j));dd=len(N[i]&Wset);maxmin=max(maxmin,dd)
            assert dd<=8*C
            Wset.remove(i);ordering.append(i)
        color={}
        for i in reversed(ordering):
            avoid={color[j] for j in N[i] if j in color}
            color[i]=next(k for k in range(8*C+1) if k not in avoid)
        assert all(color[i]!=color[j] for i,j in G)
        for H in L|U:assert len({color[i] for i in H})>=2
        # Check both separate hereditary bounds and their union.
        EL=[(1<<i)|(1<<j) for i,j in GL];EU=[(1<<i)|(1<<j) for i,j in GU]
        EE=[(1<<i)|(1<<j) for i,j in G]
        masks=range(1<<n) if n<=12 else [rng.randrange(1<<n) for _ in range(4096)]
        for s in masks:
            k=s.bit_count()
            assert sum((s&e)==e for e in EL)<=2*k*C
            assert sum((s&e)==e for e in EU)<=2*k*C
            assert sum((s&e)==e for e in EE)<=4*k*C
            checks['hereditary_subset_checks']+=1
        print(json.dumps(dict(base_dim=d,vertices=n,kind=kind,lift='true_inscribed' if is_sphere else 'arbitrary_weighted',base_chirotope_checks=chiro,facet_candidates=candidates,strict_lift_outsider_signs=strict,lower_facets=len(L),upper_facets=len(U),lower_cover_edges=len(GL),upper_cover_edges=len(GU),union_cover_edges=len(G),cover_degeneracy=maxmin,actual_colors=1+max(color.values()),**checks),sort_keys=True),flush=True)
for d in (3,4):
    for n,kind in ((8,'plain'),(11,'projective'),(15,'projective')):
        full_check(d,n,kind,122931+d*100+n)
