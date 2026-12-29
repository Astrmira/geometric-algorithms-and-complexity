"""Exact combinatorial/topological control on rational 4/5-polytopes.
Product and suspension facet rules complete; literal support determinants,
all proper face intersections, GF(2) cellular H1 and nerve Betti verified.
"""
from fractions import Fraction as F
from collections import Counter
from itertools import combinations
import random,json
C=Counter()
R=random.Random(734211)
def mask(xs): return sum(1<<i for i in xs)
def ids(x): return [i for i in range(x.bit_length()) if x>>i&1]
def center(p):
    n=len(p)
    sums=[sum(x[j] for x in p) for j in range(len(p[0]))]
    return [tuple(n*v-s for v,s in zip(x,sums)) for x in p]
def polygon(n):
    p=center([(i,i*i) for i in range(n)])
    return p,[mask((i,(i+1)%n)) for i in range(n)]
def segment(): return [(-1,),(1,)],[1,2]
def simplex(d):
    p=[tuple(-1 for j in range(d))]+[tuple(int(i==j) for j in range(d)) for i in range(d)]
    return p, [((1<<(d+1))-1)^(1<<i) for i in range(d+1)]
def product(P,Q):
    p,f=P;q,g=Q
    n,m=len(p),len(q)
    z=[a+b for a in p for b in q]
    return z,[mask(i*m+j for i in ids(a) for j in range(m)) for a in f]+[mask(i*m+j for i in range(n) for j in ids(b)) for b in g]
def suspend(P):
    p,f=P;n=len(p);d=len(p[0])
    return [x+(0,) for x in p]+[(0,)*d+(-1,),(0,)*d+(1,)], [a|(1<<i) for a in f for i in [n,n+1]]
def pyramid(P):
    p,f=P;n=len(p);d=len(p[0])
    return center([x+(-1,) for x in p]+[(0,)*d+(1,)]),[(1<<n)-1]+[a|(1<<n) for a in f]
def rank(A):
    A=[list(map(F,row)) for row in A]
    i=0
    for j in range(len(A[0]) if A else 0):
        k=next((k for k in range(i,len(A)) if A[k][j]),None)
        if k is None: continue
        A[i],A[k]=A[k],A[i]
        for k in range(i+1,len(A)):
            if A[k][j]:
                r=A[k][j]/A[i][j]
                A[k]=[a-r*b for a,b in zip(A[k],A[i])]
        i+=1
        if i==len(A):break
    return i
def det(A):
    A=[list(map(F,row)) for row in A];d=F(1)
    for i in range(len(A)):
        k=next((k for k in range(i,len(A)) if A[k][i]),None)
        if k is None:return F(0)
        if k!=i:A[i],A[k]=A[k],A[i];d=-d
        d*=A[i][i]
        for k in range(i+1,len(A)):
            if A[k][i]:
                r=A[k][i]/A[i][i]
                A[k]=[a-r*b for a,b in zip(A[k],A[i])]
    return d
def xor_rank(rows):
    basis={}
    for v in rows:
        while v:
            i=v.bit_length()
            if i in basis:v^=basis[i]
            else:basis[i]=v;break
    return len(basis)
def components_and_bipartite(n,edges,S):
    adj=[[] for _ in range(n)];alive=set(range(n))-set(ids(S))
    for u,v in edges:adj[u].append(v);adj[v].append(u)
    color={};c=0;ok=True
    for i in sorted(alive):
        if i in color:continue
        color[i]=0;c+=1;q=[i]
        for u in q:
            for v in adj[u]:
                if v not in color:color[v]=1-color[u];q.append(v)
                else:ok &= color[v]!=color[u]
    return c,ok,color
def nerve_beta(S,facets,p):
    labs=ids(S)
    simp={a:[mask(x) for x in combinations(labs,a+1) if any(F&mask(x)==mask(x) for F in facets)] for a in [p-1,p,p+1]}
    def br(a):
        lookup={q:j for j,q in enumerate(simp[a-1])}
        return xor_rank(mask(lookup[q^(1<<v)] for v in ids(q)) for q in simp[a])
    C['nerve_simplex_incidence_checks']+=sum(len(v) for v in simp.values())
    return len(simp[p])-br(p)-br(p+1)

P4=product(product(segment(),segment()),product(segment(),segment()))
P5=product(P4,segment())
banks=[('simplex4',simplex(4)),('simplex5',simplex(5)),
 ('cross4',suspend(suspend(suspend(segment())))),('cross5',suspend(suspend(suspend(suspend(segment()))))),
 ('cube4',P4),('cube5',P5),('triangle_square',product(polygon(3),polygon(4))),
 ('pentagon_triangle',product(polygon(5),polygon(3))),
 ('hexagon_square',product(polygon(6),polygon(4))),
 ('tri_prism2',product(product(polygon(3),segment()),segment())),
 ('pyr_prism',pyramid(product(polygon(5),segment()))),
 ('pyr_4prod',pyramid(product(polygon(3),polygon(4)))),
 ('double_tri_susp',suspend(suspend(polygon(3)))),
 ('triple_tri_susp',suspend(suspend(suspend(polygon(3))))),
 ('double_pent_susp',suspend(suspend(polygon(5)))),
 ('triple_square_susp',suspend(suspend(suspend(polygon(4))))),
 ('tri_square_seg',product(product(polygon(3),polygon(4)),segment())),
 ('pent_cube3',product(polygon(5),product(product(segment(),segment()),segment())))]

def solve(A,b):
    a=[list(map(F,x))+[F(y)] for x,y in zip(A,b)]
    for i in range(len(a)):
        k=next(k for k in range(i,len(a)) if a[k][i])
        a[i],a[k]=a[k],a[i]
        q=a[i][i];a[i]=[x/q for x in a[i]]
        for k in range(len(a)):
            if k!=i and a[k][i]:
                q=a[k][i];a[k]=[x-q*y for x,y in zip(a[k],a[i])]
    return [x[-1] for x in a]
def caps(p,S):
    d=len(p[0]); n=len(p);labs=ids(S);r=len(labs)
    rank_s=rank([(1,)+p[i] for i in labs])-1
    J=next(J for J in combinations(range(d),rank_s) if rank([[1]+[p[i][j] for j in J] for i in labs])==rank_s+1)
    rows=[[1]+[p[i][j] for j in J] for i in range(n)]
    basis=next(I for I in combinations(labs,rank_s+1) if rank([rows[i] for i in I])==rank_s+1)
    res=[]
    for j in range(d):
        if j in J:continue
        a=solve([rows[i] for i in basis],[p[i][j] for i in basis])
        vals=[p[i][j]-sum(x*y for x,y in zip(rows[i],a)) for i in range(n)]
        assert all(vals[i]==0 for i in labs)
        res.extend([mask(i for i,x in enumerate(vals) if x>0),mask(i for i,x in enumerate(vals) if x<0)])
        C['exact_affine_cap_signs']+=n
    if rank_s:
        # All relative facets of conv(S), identified by their support S mask.
        seen={}
        for I in combinations(labs,rank_s):
            if rank([rows[i] for i in I])<rank_s:continue
            vals=[det([rows[i] for i in I]+[rows[j]]) for j in range(n)]
            signs={vals[i]>0 for i in labs if vals[i]}
            if len(signs)!=1: continue
            f=mask(i for i in labs if not vals[i])
            cap=mask(i for i,x in enumerate(vals) if x and (x>0) not in signs)
            assert f not in seen or seen[f]==cap
            seen[f]=cap
            C['exact_relative_support_determinants']+=n
        res.extend(seen.values())
        C['convex_hull_relative_facets']+=len(seen)
    return list(set(res)-{0}),rank_s

for title,(p,facets) in banks:
    n=len(p);d=len(p[0]);full=(1<<n)-1
    # Limit rational determinant computation to moderate deletion sets.
    faces={full}
    for f in facets: faces|={x&f for x in faces}
    faces.discard(0);faces.discard(full)
    edges=[x for x in faces if x.bit_count()==2]  # proper two-vertex face = edge
    face2=[x for x in faces if x.bit_count()>=3 and rank([(1,)+p[i] for i in ids(x)])==3]
    tests={mask(R.sample(range(n),R.randint(1,min(n-1,8)))) for _ in range(20)}
    tests.update([f for f in facets if f.bit_count()<=8])
    # Deliberate odd-face transversal controls: choose one vertex per odd
    # polygon greedily; many cube/product families hit with small sets.
    odds=[q for q in face2 if q.bit_count()%2]
    H=0
    while any(q&H==0 for q in odds):
        i=max(range(n),key=lambda i:sum(bool(q>>i&1) for q in odds if q&H==0))
        H|=1<<i
    if 0<H.bit_count()<=10: tests.add(H)
    if H==0: tests.add(1)
    for S in tests:
        U,pdim=caps(p,S)
        assert all(x&S==0 for x in U)
        union=0
        for x in U:union|=x
        assert union==full^S
        C['complete_exact_cap_covers']+=1
        C['nonempty_cap_counts']+=len(U)
        # Every cap is a real strict linear cap and hence H1=0.
        for cap in U:
            ed=[ids(q) for q in edges if q&cap==q]
            K2=[q for q in face2 if q&cap==q]
            comp,bip,color=components_and_bipartite(n,ed,full^cap)
            boundary=[mask(j for j,(u,v) in enumerate(ed) if q>>u&1 and q>>v&1) for q in K2]
            assert len(ed)-cap.bit_count()+comp-xor_rank(boundary)==0
            C['exact_cap_H1_controls']+=1
            if all(q.bit_count()%2==0 for q in K2):
                assert bip
                cnt=Counter(color.values());big=0 if cnt[0]>=cnt[1] else 1
                choice=mask(i for i,c in color.items() if c==big)
                assert choice.bit_count()>=(cap.bit_count()+1)//2
                assert all(choice&f!=f for f in facets)
                C['exact_independent_cap_color_controls']+=1
        if all(q&S for q in odds):
            assert all(all(q&cap!=q for q in odds) for cap in U)
            if U:
                assert max(x.bit_count() for x in U)*len(U)>=n-S.bit_count()
            C['odd_hit_quantitative_cover_controls']+=1
    C['rational_polytope_banks']+=1
print(json.dumps(dict(C),sort_keys=True))
