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

def defect_certificate(S,facets,pdeg,flags):
    labs=ids(S)
    levels={a:[mask(x) for x in combinations(labs,a+1) if any(f&mask(x)==mask(x) for f in facets)] for a in [pdeg-1,pdeg,pdeg+1]}
    L={a:{x:i for i,x in enumerate(levels[a])} for a in levels}
    z=0
    for flag in flags:
        img=0
        for q in flag:
            a=q&S;assert a
            img|=a&(-a)
        if img.bit_count()==pdeg+1:
            z ^= 1<<L[pdeg][img]
            C['nondegenerate_defect_flag_images']+=1
        else:C['collapsed_defect_flag_images']+=1
    bd=0
    for j in ids(z):
        q=levels[pdeg][j]
        bd^=mask(L[pdeg-1][q^(1<<i)] for i in ids(q))
    assert bd==0
    rows=[mask(L[pdeg][q^(1<<i)] for i in ids(q)) for q in levels[pdeg+1]]
    null=xor_rank(rows+[z])==xor_rank(rows)
    C['exact_defect_cycle_boundary_controls']+=1
    C['nonzero_raw_defect_chains']+=int(bool(z))
    C['homologically_zero_nonempty_defect_chains']+=int(bool(z) and null)
    C['nonzero_defect_homology_classes']+=int(not null)
    return null,[levels[pdeg][i] for i in ids(z)]


def linear_solve(A,b):
    M=[list(map(F,a))+[F(y)] for a,y in zip(A,b)]
    for i in range(len(M)):
        k=next(k for k in range(i,len(M)) if M[k][i])
        M[i],M[k]=M[k],M[i]
        c=M[i][i];M[i]=[x/c for x in M[i]]
        for k in range(len(M)):
            if k!=i and M[k][i]:
                c=M[k][i];M[k]=[x-c*y for x,y in zip(M[k],M[i])]
    return [a[-1] for a in M]
def cross_normal(A):
    d=len(A[0]);assert len(A)==d-1
    return tuple((-1)**j*det([[x[k] for k in range(d) if k!=j] for x in A]) for j in range(d))
def dp(a,b):return sum(x*y for x,y in zip(a,b))
def fill_color(p,facets,edges,face2,S,z):
    d=len(p[0]);n=len(p);labs=ids(S)
    origin=[sum(F(x[j],n) for x in p) for j in range(d)]
    u=[tuple(x-y for x,y in zip(v,origin)) for v in p]
    E=[tuple(ids(x)) for x in edges if x&S==0]
    root=labs[0]
    tau=[q|(1<<root) for q in z if not(q>>root&1)]
    bd=set()
    for q in tau:
        assert q.bit_count()==d-1
        for i in ids(q):bd.symmetric_difference_update([q^(1<<i)])
    assert bd==set(z)
    assert tau
    # All actual normalized facet normals around interior origin.
    N={}
    for f in facets:
        inds=ids(f);sel=[]
        for i in inds[1:]:
            w=tuple(a-b for a,b in zip(u[i],u[inds[0]]))
            if rank(sel+[w])>len(sel):sel.append(w)
        assert len(sel)==d-1
        a=cross_normal(sel);b=dp(a,u[inds[0]])
        assert b
        a=tuple(x/b for x in a)
        assert all(dp(a,v)<=1 for v in u)
        assert {i for i,v in enumerate(u) if dp(a,v)==1}==set(inds)
        N[f]=a
    # Exposing normalized edge normal; original cofacial-support simplex
    # and edge ray cones strictly separated by positive support combination.
    EN={}
    for i,j in E:
        vals=[a for f,a in N.items() if f>>i&1 and f>>j&1]
        assert vals
        a=tuple(sum(v[k] for v in vals)/len(vals) for k in range(d))
        assert {k for k,v in enumerate(u) if dp(a,v)==1}=={i,j}
        EN[i,j]=a
    sep=[]
    for T in z:
        a=next(a for f,a in N.items() if f&T==T)
        for ij,b in EN.items():
            gap=min(1-dp(b,u[s]) for s in ids(T));assert gap>0
            eta=gap/(2*(1+max(abs(dp(b,u[s])) for s in ids(T))))
            l=tuple((1+eta)*x-y for x,y in zip(b,a))
            assert all(dp(l,u[s])<0 for s in ids(T))
            assert all(dp(l,u[i])>0 for i in ij)
            sep.append((T,l))
        sep.append((T,tuple(-x for x in a))) # positivity of original cofacial cone
    # Generic perturbation preserving all literal homotopy separators.
    alive=[i for i in range(n) if not S>>i&1]
    ok=False
    rng=random.Random(21931+S)
    for _trial in range(12):
        jit={s:[rng.randint(-100,100) for j in range(d)] for s in labs}
        for pw in range(16,101,8):
            eps=F(1,2**pw)
            w={s:tuple(a+eps*b for a,b in zip(u[s],jit[s])) for s in labs}
            if not all(dp(l,w[s])<0 for T,l in sep for s in ids(T)):continue
            ok=True; NN=[]
            for T in tau:
                A=[w[s] for s in ids(T)];a=cross_normal(A)
                if any(dp(a,u[i])==0 for i in alive):
                    ok=False;break
                if any(det([w[s] for s in ids(T) if s!=v]+[u[i],u[j]])==0 for v in ids(T) for i,j in E):
                    ok=False;break
                NN.append(a)
            if ok:break
        if ok:break
    assert ok
    C['literal_homotopy_separator_signs']+=sum(len(ids(T)) for T,l in sep)
    C['filling_simplices']+=len(tau)
    C['generic_filling_hyperplane_vertex_signs']+=len(tau)*len(alive)
    C['generic_graph_edge_boundary_determinants']+=len(tau)*(d-1)*len(E)
    sides={i:tuple(dp(a,u[i])>0 for a in NN) for i in alive}
    adj={i:[] for i in alive}
    for i,j in E:
        hit=0
        for T,a in zip(tau,NN):
            A=[w[s] for s in ids(T)]
            x,y=dp(a,u[i]),dp(a,u[j])
            if x*y>0:continue
            v=tuple(abs(y)*b+abs(x)*c for b,c in zip(u[i],u[j]))
            J=next(J for J in combinations(range(d),d-1) if det([[q[k] for q in A] for k in J]))
            zc=linear_solve([[q[k] for q in A] for k in J],[v[k] for k in J])
            assert tuple(sum(c*q[k] for c,q in zip(zc,A)) for k in range(d))==v
            assert all(zc)
            hit^=int(all(c>0 for c in zc))
            C['exact_spherical_edge_simplex_intersections']+=1
        adj[i].append((j,hit));adj[j].append((i,hit))
    b={}
    for i in alive:
        if i in b:continue
        b[i]=0;Q=[i]
        for v in Q:
            for w,hit in adj[v]:
                q=b[v]^1^hit
                if w not in b:b[w]=q;Q.append(w)
                else:assert b[w]==q
    for i,j in E:
        assert (b[i],sides[i])!=(b[j],sides[j])
        C['exact_defect_fill_coloring_edges']+=1
    K2=[q for q in face2 if q&S==0]
    for q in K2:
        for i in range(len(tau)):
            cross=sum(sides[v][i]!=sides[w][i] for v,w in E if q>>v&1 and q>>w&1)
            assert cross<=2
            C['exact_polygon_hyperplane_cut_caps']+=1
        if q.bit_count()>2*len(tau):
            assert len({b[v] for v in ids(q)})>=2
            C['exact_long_polygon_weak_bit_tests']+=1
        assert len({(b[v],sides[v][1:]) for v in ids(q)})>=2
        C['exact_one_ignored_sign_weak_2face_tests']+=1
    WC=Counter((b[v],sides[v][1:]) for v in alive)
    chosen=max(WC,key=WC.get) if WC else None
    V=mask(v for v in alive if (b[v],sides[v][1:])==chosen)
    assert all(V&f!=f for f in facets)
    if len(tau)==1:
        assert V.bit_count()>=(len(alive)+1)//2
        C['exact_single_fill_half_independent_controls']+=1
    C['exact_weak_color_facet_independence_controls']+=1
    C['fill_coloring_banks']+=1
    C['realized_sign_cells']+=len(set(sides.values()))
    if len(tau)==1:C['single_simplex_filling_banks']+=1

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
for title,(p,facets) in banks:
    n=len(p);d=len(p[0]);full=(1<<n)-1
    assert d in (4,5)
    # literal support determinant for every facet
    rows=[(1,)+v for v in p]
    for f in facets:
        sel=[]
        for j in ids(f):
            if rank([rows[i] for i in sel+[j]])>len(sel):sel.append(j)
        assert len(sel)==d
        signs=[]
        for j in range(n):
            z=det([rows[i] for i in sel]+[rows[j]])
            assert (z==0)==bool(f>>j&1)
            if z: signs.append(z>0)
            C['exact_facet_support_determinants']+=1
        assert len(set(signs))==1
    faces={full}
    for f in facets:faces|={x&f for x in faces}
    faces.discard(full);faces.discard(0)
    dims={x:rank([rows[i] for i in ids(x)])-1 for x in faces}
    edges=[q for q in faces if dims[q]==1]
    assert all(q.bit_count()==2 for q in edges)
    face2=[q for q in faces if dims[q]==2]
    face_edges={q:[j for j,x in enumerate(edges) if q&x==x] for q in face2}
    for q in face2:
        assert len(face_edges[q])==q.bit_count()
        for i in ids(q):assert sum(bool(edges[j]>>i&1) for j in face_edges[q])==2
        C['exact_polygon_boundary_checks']+=1
    ByDim={j:[q for q in faces if dims[q]==j] for j in range(d)}
    def extend_flag(flag):
        if len(flag)==d-2:return [flag]
        return [r for q in ByDim[dims[flag[-1]]+1] if q&flag[-1]==flag[-1] for r in extend_flag(flag+[q])]
    odd_flags=[flag for q in face2 if q.bit_count()%2 for flag in extend_flag([q])]
    C['actual_dual_defect_flags']+=len(odd_flags)
    # Test all small deletion sets (capped to keep runtime finite), random
    # larger deletions and many literal linear top caps.
    deletions={0,full}
    for s in range(1,min(3,n)+1):
        combos=list(combinations(range(n),s))
        if len(combos)>600:combos=R.sample(combos,600)
        deletions.update(mask(t) for t in combos)
    deletions.update(mask(R.sample(range(n),R.randint(0,min(9,n)))) for _ in range(100))
    capset=set()
    for _ in range(8):
        v=[R.randint(-999,999) for _ in range(d)]
        vals=[sum(a*b for a,b in zip(x,v)) for x in p]
        if len(set(vals))<n:continue
        order=sorted(range(n),key=lambda i:vals[i],reverse=True)
        for s in range(1,min(n,9)+1):
            capset.add(mask(order[:s]))
    deletions|=capset
    # explicit bad deletion from double suspension triangle
    if title=='double_tri_susp': deletions.add(mask(range(3,7)))
    for S in deletions:
        E=[j for j,x in enumerate(edges) if x&S==0]
        K2=[q for q in face2 if q&S==0]
        assert all(j in E for q in K2 for j in face_edges[q])
        comp,bip,color=components_and_bipartite(n,[ids(edges[j]) for j in E],S)
        b1=len(E)-(n-S.bit_count())+comp-xor_rank(mask(face_edges[q]) for q in K2)
        pdeg=d-3
        beta=nerve_beta(S,facets,pdeg)
        assert beta==b1,(title,S,b1,beta)
        C['exact_Alexander_nerve_H1_equalities']+=1
        if S in capset:
            assert b1==0
            C['linear_top_cap_H1_controls']+=1
        if S.bit_count()<=d-2:
            assert b1==0
            C['small_deletion_H1_controls']+=1
        if any(S&f==S for f in facets):
            assert b1==0
            C['cofacial_deletion_H1_controls']+=1
        if all(q.bit_count()%2==0 for q in K2):
            C['odd_face_hit_controls']+=1
            null,z=defect_certificate(S,facets,d-3,odd_flags)
            assert null==bip,(title,S,b1,bip,null)
            C['exact_defect_class_bipartite_equivalences']+=1
            if b1>0 and null: C['vanishing_defect_despite_positive_Betti']+=1
            if z and (not null or C['null_fill_controls']<15):
                fill_color(p,facets,edges,face2,S,z)
                if null:C['null_fill_controls']+=1
            if b1==0:
                assert bip
                cnt=Counter(color.values());big=0 if cnt[0]>=cnt[1] else 1
                choice=mask(i for i,c in color.items() if c==big)
                assert choice.bit_count()>=(n-S.bit_count()+1)//2
                assert all(choice&f!=f for f in facets)
                C['bipartite_independent_color_controls']+=1
            elif not bip:
                C['odd_face_hit_nonbipartite_examples']+=1
        if title=='double_tri_susp' and S==mask(range(3,7)):
            assert K2==[] and b1==beta==1 and not bip
            C['explicit_double_suspension_counterexample']+=1
    C['rational_polytope_banks']+=1
print(json.dumps(dict(C),sort_keys=True))
