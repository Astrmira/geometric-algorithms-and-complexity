#!/usr/bin/env python3
"""Exact finite control of the factored quadratic-pencil zone graph.
No numerical polytope package or geometric tolerance is used."""
from itertools import combinations
from fractions import Fraction as F
from math import gcd, lcm
import random, json

def det(A):
    n=len(A); A=[list(map(F,r)) for r in A]; z=F(1)
    for k in range(n):
        t=next((i for i in range(k,n) if A[i][k]),None)
        if t is None:return F(0)
        if t!=k:A[t],A[k]=A[k],A[t]; z=-z
        x=A[k][k]; z*=x
        for i in range(k+1,n):
            if not A[i][k]:continue
            q=A[i][k]/x
            for j in range(k+1,n):A[i][j]-=q*A[k][j]
    return z

def cof(R):
    return tuple((-1)**i*det([r[:i]+r[i+1:] for r in R]) for i in range(5))

def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sign(x):return (x>0)-(x<0)
def primitive(v):
    g=0; d=lcm(*[F(x).denominator for x in v]); v=[int(d*F(x)) for x in v]
    for x in v:g=gcd(g,abs(x))
    assert g
    v=tuple(x//g for x in v)
    return tuple(-x for x in v) if next(x for x in v if x)<0 else v

def line(p,q):
    x,y=p; X,Y=q
    return primitive((Y-y,x-X,y*X-x*Y))
def val(l,p):return l[0]*p[0]+l[1]*p[1]+l[2]
def quad(q,p):
    x,y=p; return q[0]*x*x+q[1]*x*y+q[2]*y*y

def prod(l,m):
    a,b,c=l; d,e,f=m
    return (c*f,a*f+c*d,b*f+c*e,a*d,a*e+b*d,b*e)
def divide(q,l):
    C=[prod(l,m) for m in [(1,0,0),(0,1,0),(0,0,1)]]
    for ids in combinations(range(6),3):
        A=[[C[j][i] for j in range(3)] for i in ids]
        D=det(A)
        if not D:continue
        m=[]
        for j in range(3):
            M=[r[:] for r in A]
            for k,i in enumerate(ids):M[k][j]=q[i]
            m.append(det(M)/D)
        if prod(l,m)==q:return tuple(m)
        return None
    raise AssertionError("nonzero multiplier has full multiplication rank")

def cut_compatible(P,s,cut):
    # independent exact threshold test on the projective normal cut
    A,B=cut
    for a,b in [(B,-A),(-B,A)]:
        L=[-a*x-b*y for (x,y),z in zip(P,s) if z>0]
        U=[-a*x-b*y for (x,y),z in zip(P,s) if z<0]
        if not L or not U or max(L)<=min(U):return True
    return False

def inventory(P,cuts):
    # Every arrangement vertex is a primal line through >=2 labels.
    # Incident open cells are exactly the prefix/suffix directional splits
    # of its zero labels (small affine perturbations of this line).
    cand=set(line(p,q) for p,q in combinations(P,2))
    Z={}; cell_count=0
    for l in sorted(cand):
        s=[sign(val(l,p)) for p in P]
        zeros=[i for i,z in enumerate(s) if not z]
        axis=0 if l[1] else 1
        zeros.sort(key=lambda i:P[i][axis])
        assert len(zeros)>=2 and len(set(P[i][axis] for i in zeros))==len(zeros)
        found=False
        for j in range(len(zeros)+1):
            for d in (1,-1):
                T=s[:]
                for h,i in enumerate(zeros):T[i]=d if h<j else -d
                cell_count+=1
                if any(cut_compatible(P,T,c) for c in cuts):
                    found=True
        if found:Z[l]=tuple(sorted(zeros[:2]))
    return Z,cell_count

def do_bank(name,P,q1,q2,S,cuts,physical):
    n=len(P); assert len(set(P))==n
    R=[(1,x,y,quad(q1,(x,y)),quad(q2,(x,y))) for x,y in P]
    assert any(det([R[i] for i in I]) for I in combinations(range(n),5))
    Z,cell_count=inventory(P,cuts)
    E=set(Z.values())
    facs=set(); factored=set(); certified=[]; powers=0; groups=set(); four=0
    for I in combinations(range(n),4):
        c=cof([R[i] for i in I])
        if not any(c):continue
        v=[dot(c,r) for r in R]; powers+=n-4
        if min(v)<0 and max(v)>0:continue
        if max(v)==0:c=tuple(-x for x in c);v=[-x for x in v]
        if max(v)<=0:continue
        J=tuple(i for i,z in enumerate(v) if z==0)
        if J in facs:continue
        facs.add(J)
        if len(J)==4:four+=1
        f=(c[0],c[1],c[2])+tuple(c[3]*a+c[4]*b for a,b in zip(q1,q2))
        ok=False
        for i,j in combinations(J,2):
            l=line(P[i],P[j]); m=divide(f,l)
            if m is None:continue
            a,b,c0=l; d,e,f0=m
            if (a*e-b*d==0 and a*f0-c0*d==0 and b*f0-c0*e==0):raise AssertionError("square-supported 3D facet")
            assert (a or b) and (d or e)
            A,B,C=S; assert a*A*d+B*(a*e+b*d)+b*C*e==0
            groups.add((sum(not val(l,p) for p in P),sum(not val(m,p) for p in P),sum(not val(l,p) and not val(m,p) for p in P)))
            w=tuple(F(x)+F(y) for x,y in zip(l,m))
            s=[sign(val(w,p)) for p in P]
            assert all(z or not val(l,p) and not val(m,p) for z,p in zip(s,P))
            Q=min((abs(val(w,p)) for p in P if val(w,p)),default=F(1))/2
            strict=(w[0],w[1],w[2]+Q)
            ss=[sign(val(strict,p)) for p in P];assert all(ss)
            assert all(s[i]==0 or s[i]==ss[i] for i in range(n))
            passed=False
            for u in cuts:
                x=dot(l[:2],u); y=dot(m[:2],u)
                if x*y>0:continue
                t=F(0) if x==0 else F(x,x-y)
                assert 0<=t<=1
                bvec=tuple((1-t)*x+t*y for x,y in zip(l,m))
                assert any(bvec) and dot(bvec[:2],u)==0
                assert all(ss[i]*val(bvec,p)>=0 for i,p in enumerate(P))
                assert cut_compatible(P,ss,u)
                passed=True;break
            assert passed and l in Z and set(Z[l])<=set(J)
            certified.append((J,l,tuple(ss)))
            ok=True
        if ok:
            factored.add(J)
            assert any(set(e)<=set(J) for e in E)
    # Heredity of the explicit full-zone graph: independently rebuild the
    # arrangement inventory of each chosen labelled substock.
    rng=random.Random(495+len(P)); hereditary=0
    subs=[tuple(range(n)),tuple(range(0,n,2)),tuple(range(1,n,2))]
    subs += [tuple(i for i in range(n) if rng.randrange(2)) for _ in range(70)]
    for U in subs:
        if len(U)<2:continue
        T=[P[i] for i in U]; V,_=inventory(T,cuts); US=set(U)
        for l,e in Z.items():
            if set(e)<=US:assert l in V;hereditary+=1
    vertices=set(range(n)); color_order=[]; deg=0
    while vertices:
        a=min(vertices,key=lambda i:(sum(i in e and set(e)<=vertices for e in E),i))
        degree=sum(a in e and set(e)<=vertices for e in E);deg=max(deg,degree)
        color_order.append(a);vertices.remove(a)
    col={}
    for i in reversed(color_order):
        colors={col[j] for e in E if i in e for j in e if j in col}
        col[i]=next(c for c in range(deg+1) if c not in colors)
    assert all(len({col[i] for i in J})>=2 for J in factored)

    # A direct, physical unit-S^3 control for the positive definite pencil.
    # Homogeneous sphere coordinates are literal integer vectors:
    # p=(x/M,y/M,q1/M^2), D=M^4+M^2*r^2+q1^2.
    # Exact cofactors certify every initial *strict tetrahedral* support.
    physical_powers=physical_faces=physical_factored=0; denominator=None
    if physical:
        assert q2==(1,0,1)
        # Finite exact sign-preserving epsilon threshold from det's linearity
        # in epsilon^2, for all initially nonzero 5-minors.
        bound=F(1)
        B=[r[:-1]+(r[-1]+r[-2]*r[-2],) for r in R]
        for I in combinations(range(n),5):
            d0=det([R[i] for i in I])
            if not d0:continue
            d1=det([B[i] for i in I])-d0
            if d1:bound=min(bound,abs(d0/d1)/2)
        M=2
        while F(1,M*M)>=bound:M*=2
        denominator=M
        rows=[]
        for x,y in P:
            q=quad(q1,(x,y)); h=M*M*(x*x+y*y)+q*q
            H=(M**4+h,2*x*M**3,2*y*M**3,2*q*M*M,h-M**4)
            assert H[0]>0 and dot(H[1:],H[1:])==H[0]**2
            rows.append(H)
        assert len({tuple(F(v,r[0]) for v in r[1:]) for r in rows})==n
        for J in facs:
            if len(J)!=4:continue
            c=cof([rows[i] for i in J]);v=[dot(c,r) for r in rows]
            assert any(c) and all(v[i]==0 for i in J)
            outside=[v[i] for i in range(n) if i not in J]
            assert all(z>0 for z in outside) or all(z<0 for z in outside)
            physical_powers+=len(outside); physical_faces+=1; physical_factored+=int(J in factored)
    print(json.dumps(dict(bank=name,n=n,zone_vertices=len(Z),incidence_candidates=cell_count,
                graph_edges=len(E),graph_deg=deg,actual_facets=len(facs),strict_tetra=four,
                factored_facets=len(factored),factor_witnesses=len(certified),factor_contact_patterns=sorted(groups),
                outsider_checks=powers,hereditary_memberships=hereditary,physical_M=denominator,
                physical_faces=physical_faces,physical_factored=physical_factored,physical_outsider_checks=physical_powers),sort_keys=True))

extras=[(1,2),(3,4),(-1,-2),(-3,-1),(5,1),(-4,-4),(2,7)]
axes=[(1,0),(4,0),(0,2),(0,5)]+extras
shared=[(0,0),(0,1),(0,3),(2,0)]+extras
qdiag=(1,0,-1);qcross=(0,1,0);qr=(1,0,1)
diagS=(0,1,0);diagCut=[(1,0),(0,1)]
crossS=(1,0,-1);crossCut=[(1,-1),(1,1)]
columns=[(i,y) for i in range(1,9) for y in (i*i+1,2*i*i+3)]
rotated=[(x+y,x-y) for x,y in columns]
do_bank("positive-definite-pencil-axis-pairs",axes,qcross,qr,crossS,crossCut,True)
do_bank("positive-definite-pencil-common-contact",shared,qcross,qr,crossS,crossCut,True)
do_bank("parallel-null-direction",columns,qdiag,qr,diagS,diagCut,True)
do_bank("rotated-parallel-null-direction",rotated,qcross,qr,crossS,crossCut,True)
do_bank("definite-annihilator",axes,qdiag,qcross,(1,0,1),diagCut,False)
do_bank("rank-one-annihilator",axes,(1,0,0),qcross,(0,0,1),[(0,1)],False)
rng=random.Random(92)
for i in range(4):
    P=[]
    while len(P)<13:
        p=(rng.randint(-9,9),rng.randint(-9,9))
        if p not in P:P.append(p)
    do_bank("general-stock-"+str(i),P,qdiag if i%2 else qcross,qr,diagS if i%2 else crossS,
            diagCut if i%2 else crossCut,True)
