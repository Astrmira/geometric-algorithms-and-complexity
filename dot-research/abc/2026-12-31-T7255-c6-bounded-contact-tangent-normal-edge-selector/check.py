#!/usr/bin/env python3
# Exact rational one-step cluster substitution and two-level sphere control.
from itertools import combinations
from fractions import Fraction as F
from math import gcd,lcm
import random,json

def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(a,b):return tuple(a*x for x in b)
def sub(a,b):return add(a,mul(-1,b))
def det(A):
    # fraction-free exact integer determinant
    A=[list(r) for r in A];n=len(A);s=1;den=1
    for k in range(n-1):
        t=next((i for i in range(k,n) if A[i][k]),None)
        if t is None:return 0
        if t!=k:A[t],A[k]=A[k],A[t];s=-s
        a=A[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                z=A[i][j]*a-A[i][k]*A[k][j]
                assert z%den==0
                A[i][j]=z//den
        den=a
    return s*A[-1][-1]

def integerrow(r):
    d=lcm(*(F(x).denominator for x in r))
    R=tuple(int(d*x) for x in r);g=gcd(*R)
    return tuple(x//g for x in R)

def cofactor(R):
    m=len(R[0])
    return tuple((-1)**i*det([r[:i]+r[i+1:] for r in R]) for i in range(m))

def facets(P,d):
    R=[integerrow((F(1),)+tuple(p)) for p in P]
    n=len(P);res={};powers=0
    if n<=d:return res,0
    assert any(det([R[i] for i in J]) for J in combinations(range(n),d+1))
    for I in combinations(range(n),d):
        c=cofactor([R[i] for i in I])
        if not any(c):continue
        s=[dot(c,r) for r in R];powers+=n-d
        if min(s)<0<max(s):continue
        if max(s)==0:c=mul(-1,c);s=mul(-1,s)
        if max(s)<=0:continue
        J=tuple(i for i,x in enumerate(s) if x==0)
        res[J]=mul(-1,c[1:]) # outward normal
    return res,powers

def sphere(z):
    z=tuple(map(F,z));h=dot(z,z);return tuple(2*x/(1+h) for x in z)+(F(1-h,1+h),)
def house(p):
    e=(F(0),F(0),F(0),F(1)); v=sub(e,p); h=dot(v,v)
    if not h:return tuple(tuple(F(i==j) for j in range(4)) for i in range(4))
    H=tuple(tuple(F(i==j)-2*v[i]*v[j]/h for j in range(4)) for i in range(4))
    assert all(dot(H[i],H[j])==int(i==j) for i in range(4) for j in range(4))
    assert tuple(r[3] for r in H)==p
    return H
def act(H,p):return tuple(dot(r,p) for r in H)
def to_stereo(p):
    assert p[3]!=-1
    return mul(F(1,1+p[3]),p[:3])
def gp(P,d):
    return len(P)<=d or all(det([integerrow((1,)+tuple(P[i])) for i in J]) for J in combinations(range(len(P)),d+1))

def make_macro(n,seed):
    R=random.Random(seed)
    while True:
        P=[]
        while len(P)<n:
            x=sphere(tuple(R.randint(-4,4) for _ in range(3)))
            if x not in P:P.append(x)
        if gp(P,4):return P

def make_vel(k,seed,normal_list,H):
    R=random.Random(seed)
    while True:
        P=[]
        while len(P)<k:
            z=tuple(R.randint(-5,5) for _ in range(3))
            if z not in P:P.append(z)
        if not gp(P,3):continue
        U=[act(H,tuple(map(F,z))+(F(0),)) for z in P]
        if all(sum(dot(n,u)==max(dot(n,v) for v in U) for u in U)==1 for n in normal_list):return [tuple(map(F,z)) for z in P]

def hull_graph(V):
    k=len(V)
    if k<=3:return set(combinations(range(k),2))
    A,_=facets(V,3)
    return {e for J in A for e in combinations(J,2)}

def winners(V,n):
    s=[dot(n,u) for u in V];v=max(s)
    return tuple(i for i,x in enumerate(s) if x==v)
def winner(V,n):
    a=winners(V,n);assert len(a)==1
    return a[0]

def polygon_cycles(M,A):
    E=sorted({e for J in A for e in combinations(J,2)})
    out={};avg=tuple(sum(p[i] for p in M)/len(M) for i in range(4))
    for e in E:
        L=[J for J in A if set(e)<=set(J)]
        assert len(L)>=3
        adj={J:[K for K in L if K!=J and len(set(J)&set(K))==3] for J in L}
        assert all(len(a)==2 for a in adj.values())
        C=[L[0]]
        while len(C)<len(L):
            nxt=next(K for K in adj[C[-1]] if K!= (C[-2] if len(C)>1 else None))
            assert nxt not in C;C.append(nxt)
        assert C[0] in adj[C[-1]]
        # Verify the actual facet normals are the cyclic vertices of a
        # strict convex polygon in the positive normal-cone slice. Choose
        # two coordinate axes giving a nonsingular affine chart.
        Z=[mul(F(1,dot(A[J],sub(M[e[0]],avg))),A[J]) for J in C]
        assert all(dot(A[J],sub(M[e[0]],avg))>0 for J in C)
        for a,b in combinations(range(4),2):
            T=[(z[a],z[b]) for z in Z]
            def orient(p,q,r):return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])
            if orient(*T[:3]):break
        else:raise AssertionError("normal polygon rank")
        first=orient(*T[:3]);n=len(T)
        assert all(first*orient(T[i],T[(i+1)%n],T[j])>0 for i in range(n)
                   for j in range(n) if j not in (i,(i+1)%n))
        out[e]=C
    return out

def make_graph(M,V,A,cycles):
    n=len(V);H=[house(p) for p in M]
    U=[[act(H[i],u+(F(0),)) for u in k] for i,k in enumerate(V)]
    G={tuple(sorted(((i,a),(i,b)))) for i,v in enumerate(V) for a,b in hull_graph(v)}
    allpairs={};run_counts=[]
    for e,C in cycles.items():
        i,j=e
        pairs=[(winners(U[i],A[F]),winners(U[j],A[F])) for F in C]
        A0={((i,a),(j,b)) for x,y in pairs for a in x for b in y}
        G|=A0;allpairs[e]=A0
        runs=max(1,sum(pairs[h]!=pairs[h-1] for h in range(len(pairs))))
        assert len(A0)<=runs*max(len(x)*len(y) for x,y in pairs)
        assert runs<=12*(len(V[i])+len(V[j]))
        run_counts.append((len(C),len(A0),runs))
    return G,U,allpairs,run_counts

def validate(name,M,V,A,children_graphs=None,children_faces=None,Mden0=2**18,higher_perturb=False):
    cycles=polygon_cycles(M,A)
    G,U,allpairs,run_counts=make_graph(M,V,A,cycles)
    H=[house(p) for p in M]
    # Use literal rational sphere points with exact small scale.
    Mden=Mden0
    labels=[(i,j) for i,v in enumerate(V) for j in range(len(v))]
    for attempt in range(4):
        P=[act(H[i],sphere(mul(F(1,Mden),add(V[i][j],mul(F(1,Mden),(F(j*j+1),F((j+1)**3),F((j+2)**4)))) if higher_perturb else V[i][j]))) for i,j in labels]
        assert all(dot(p,p)==1 for p in P) and len(set(P))==len(P)
        R,powers=facets(P,4)
        bad=[];patterns={};repeat=distinct=local=0
        for J in R:
            if not higher_perturb:assert len(J)==4
            L=[labels[j] for j in J]; C=set(i for i,j in L)
            if len(C)==1:local+=1;continue
            patterns[",".join(map(str,sorted(sum(i==k for i,j in L) for k in C)))]=patterns.get(",".join(map(str,sorted(sum(i==k for i,j in L) for k in C))),0)+1
            if len(C)<4:repeat+=1
            else:distinct+=1
            if not any(tuple(sorted(e)) in G for e in combinations(L,2)):bad.append(J)
        if not bad:break
        Mden*=16
    else:raise AssertionError(("no small-scale coverage",name,bad))
    idx={L:i for i,L in enumerate(labels)}
    GG={tuple(sorted((idx[a],idx[b]))) for a,b in G}
    if children_graphs is not None:
        for i,C in enumerate(children_graphs):
            T=[p for p,L in zip(P,labels) if L[0]==i]
            if children_faces[i] is not None:
                local_facets,_=facets(T,4)
                assert set(local_facets)==children_faces[i]
            GG|={tuple(sorted((idx[(i,a)],idx[(i,b)]))) for a,b in C}
        assert all(any(e in GG for e in combinations(J,2)) for J in R)
    # Exact hereditary selector constraints. Restrict banks, then independently
    # re-evaluate every surviving pair from all original normal rays.
    rng=random.Random(383+len(P));hereditary=0
    for _ in range(60):
        K=[{j for j in range(len(v)) if rng.randrange(2)} for v in V]
        for e,C in cycles.items():
            i,j=e
            if not K[i] or not K[j]:continue
            re=set()
            for Fac in C:
                ma=max(dot(A[Fac],U[i][t]) for t in K[i]);mb=max(dot(A[Fac],U[j][t]) for t in K[j])
                re|={((i,a),(j,b)) for a in K[i] if dot(A[Fac],U[i][a])==ma
                                     for b in K[j] if dot(A[Fac],U[j][b])==mb}
            for p in allpairs[e]:
                if p[0][1] in K[i] and p[1][1] in K[j]:
                    assert p in re;hereditary+=1
    print(json.dumps(dict(bank=name,macro=len(M),macro_facets=len(A),labels=len(P),
        normal_polygon_vertices=sum(len(C) for C in cycles.values()),max_polygon=max(len(C) for C in cycles.values()),
        max_pair_run=max(t[2] for t in run_counts),max_old_ray_tie=max(len(winners(U[i],n)) for F0,n in A.items() for i in F0),graph_edges=len(G),physical_facets=len(R),
        repeat=repeat,distinct=distinct,local=local,multi_patterns=patterns,powers=powers,
        epsilon_denominator=Mden,hereditary_pairs=hereditary,union_edges=len(GG)),sort_keys=True))
    return P,GG,set(R)

for b,ks in enumerate(([3,3,4,4,5,3],[4,4,4,3,3,3,3],[2,2,2,2,2,2,2,2])):
    M=make_macro(len(ks),674+b);A,_=facets(M,4);assert all(len(J)==4 for J in A)
    H=[house(p) for p in M]
    V=[make_vel(k,87+b*100+i,[n for F,n in A.items() if i in F],H[i]) for i,k in enumerate(ks)]
    validate("full-rank-bank-"+str(b),M,V,A)

# A bottom-up physical two-level family. Child stock is genuinely
# stereographically dilated and all of its internal facet inventory verified.
M=make_macro(5,992);A,_=facets(M,4);H=[house(p) for p in M]
V=[make_vel(k,1008+i,[n for F,n in A.items() if i in F],H[i]) for i,k in enumerate([2,2,2,1,1])]
child,child_graph,child_faces=validate("recursive-child",M,V,A)
assert gp(child,4)
M2=make_macro(5,993);A2,_=facets(M2,4);H2=[house(p) for p in M2]
# Choose a generic rational pole for the already fixed physical child.
R=random.Random(77)
while True:
    pole=sphere(tuple(R.randint(-10,10) for _ in range(3)))
    K=house(mul(-1,pole))
    pp=[act(K,p) for p in child]
    if any(p[3]==-1 for p in pp):continue
    W=[to_stereo(p) for p in pp]
    if not gp(W,3):continue
    T=[act(H2[0],u+(F(0),)) for u in W]
    if all(sum(dot(n,u)==max(dot(n,v) for v in T) for u in T)==1 for J,n in A2.items() if 0 in J):break
V2=[W]+[make_vel(2,1700+i,[n for J,n in A2.items() if i in J],H2[i]) for i in range(1,5)]
validate("two-level-genuine-projective",M2,V2,A2,[child_graph,*[set() for _ in range(4)]],[child_faces,*[None for _ in range(4)]])


# Sharp linear state count on a real adjacent edge of a rational cyclic-4
# stock. Normal points are turned into Euclidean nearest-site affine
# score functions on the edge-cone plane, then represented by true
# tangent velocities. No synthetic normal fan or abstract facet is used.
M3=[sphere((F(i,12),F(i,12)**2,F(i,12)**3)) for i in range(1,13)]
assert gp(M3,4)
A3,_=facets(M3,4);C3=polygon_cycles(M3,A3)[(0,1)]
H3=[house(p) for p in M3]
avg=tuple(sum(p[i] for p in M3)/len(M3) for i in range(4))
w0=sub(M3[0],avg)
Z=[mul(F(1,dot(A3[J],w0)),A3[J]) for J in C3]
for a,b in combinations(range(4),2):
    if det([integerrow((1,z[a],z[b])) for z in Z[:3]]):break
else:raise AssertionError("chart")
K0=min(8,len(C3)); V0=[]
for z in Z[:K0]:
    w=add(tuple(2*z[a]*int(i==a)+2*z[b]*int(i==b) for i in range(4)),
          mul(-(z[a]**2+z[b]**2),w0))
    E=sub(M3[1],M3[0]); u=sub(w,mul(dot(w,M3[0])/dot(E,M3[0]),E))
    assert dot(u,M3[0])==0
    t=act(H3[0],u);assert t[3]==0
    V0.append(t[:3])
rng=random.Random(991)
for i in range(1,300):
    B=2**i
    T=[add(v,tuple(F(rng.randint(-3,3),B) for _ in range(3))) for v in V0]
    if not gp(T,3):continue
    U=[act(H3[0],v+(F(0),)) for v in T]
    if any(sum(dot(n,u)==max(dot(n,w) for w in U) for u in U)!=1 for J,n in A3.items() if 0 in J):continue
    if all(winner(U,A3[J])==j for j,J in enumerate(C3[:K0])):break
else:raise AssertionError("generic sharp bank")
V3=[T]+[[(F(0),F(0),F(0))] for _ in M3[1:]]
oldgraph,_,pairs,_=make_graph(M3,V3,A3,polygon_cycles(M3,A3))
assert len(pairs[(0,1)])==K0
P3,G3,F3=validate("sharp-edge-linear-pairs",M3,V3,A3,Mden0=2**100)
labels3=[(i,j) for i,v in enumerate(V3) for j in range(len(v))]
for j,J in enumerate(C3[:K0]):
    f=tuple(sorted(labels3.index((i,j if i==0 else 0)) for i in J))
    assert f in F3
print(json.dumps(dict(sharp_edge_actual_pair_states=K0,old_edge_normal_vertices=len(C3),
                      literal_lifted_facets=K0,velocity_perturbation_denominator=B),sort_keys=True))


# Degenerate first-order banks with four genuine maximizing labels per
# velocity facet; higher-order perturbations break the finite ties without
# changing the first-order contact cap. Use a 3D cube and its face center.
M4=make_macro(6,377);A4,_=facets(M4,4);H4=[house(p) for p in M4]
J4=next(J for J in A4 if 0 in J)
nn=act(H4[0],A4[J4])[:3]
i0=next(i for i,x in enumerate(nn) if x)
axis=[i for i in range(3) if i!=i0]
vs=[]
for j in axis:
    v=[F(0)]*3;v[j]=F(1);v[i0]=-F(nn[j],nn[i0]);vs.append(tuple(v))
v3=tuple(F(int(i==i0),nn[i0]) for i in range(3))
cube=[add(add(mul(a,vs[0]),mul(b,vs[1])),mul(c,v3)) for a in (-1,1) for b in (-1,1) for c in (-1,1)]
cube.append(v3) # a nonvertex label in the interior of a proper velocity face
VV=[cube]+[make_vel(2,840+i,[n for J,n in A4.items() if i in J],H4[i]) for i in range(1,6)]
C4,_=facets(cube,3);assert max(map(len,C4))==5
assert len(winners([act(H4[0],z+(F(0),)) for z in cube],A4[J4]))==5
validate("bounded-contact-tied-face-interior-label",M4,VV,A4,Mden0=2**40,higher_perturb=True)
