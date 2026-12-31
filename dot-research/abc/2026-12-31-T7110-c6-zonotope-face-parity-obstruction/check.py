from itertools import combinations,product
from fractions import Fraction as F
from math import gcd
import json
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(M):
    n=len(M)
    if n==1:return M[0][0]
    if n==2:return M[0][0]*M[1][1]-M[0][1]*M[1][0]
    return sum((-1)**i*M[0][i]*det([r[:i]+r[i+1:] for r in M[1:]]) for i in range(n))
def rank(M,d):
    A=[list(map(F,r)) for r in M];n=len(A);i=0
    for j in range(d):
        q=next((q for q in range(i,n) if A[q][j]),None)
        if q is None:continue
        A[q],A[i]=A[i],A[q]
        for q in range(i+1,n):
            if A[q][j]:
                k=A[q][j]/A[i][j]
                A[q]=[a-k*b for a,b in zip(A[q],A[i])]
        i+=1
        if i==n:break
    return i
def facets(P):
    d=len(P[0]);out={};tests=0
    for I in combinations(range(len(P)),d):
        A=[list(sub(P[j],P[I[0]])) for j in I[1:]]
        n=[(-1)**i*det([r[:i]+r[i+1:] for r in A]) for i in range(d)]
        if not any(n):continue
        c=dot(n,P[I[0]]);z=[dot(n,p)-c for p in P];tests+=len(P)
        if all(v==0 for v in z):continue
        if all(v>=0 for v in z):n=[-v for v in n];c=-c;z=[-v for v in z]
        if max(z)>0:continue
        g=0
        for v in n+[c]:g=gcd(g,v)
        n=tuple(v//g for v in n);c//=g
        out[(n,c)]=tuple(i for i,v in enumerate(z) if not v)
    verts=[]
    for i,p in enumerate(P):
        nn=[n for (n,c),I in out.items() if i in I]
        if rank(nn,d)==d:verts.append(i)
    return out,verts,tests
def make(Q,G,name):
    d=len(Q[0]);Q=list(map(tuple,Q));G=list(map(tuple,G));r=len(G)
    assert all(any(g[i]*h[j]!=g[j]*h[i] for i,j in combinations(range(d),2)) for g,h in combinations(G,2))
    allp={}
    Z=[]
    for bits in product((0,1),repeat=r):
        z=tuple(sum(bits[j]*G[j][i] for j in range(r)) for i in range(d));Z.append((bits,z))
        for j,q in enumerate(Q):allp.setdefault(add(q,z),[]).append((j,bits,z))
    P=sorted(allp);fac,verts,tests=facets(P);V=set(verts);color={}
    for i in V:
        assert len(allp[P[i]])==1
        j,bits,z=allp[P[i]][0];color[i]=sum(bits)%2
    non=point=0;face_checks=0;comp_checks=0;good=0;numq=0
    for (n,c),I in fac.items():
        mq=max(dot(n,q) for q in Q);mz=sum(max(0,dot(n,g)) for g in G);assert c==mq+mz
        vf=V.intersection(I);nonzero=[j for j,g in enumerate(G) if dot(n,g)==0]
        cz=set(color[i] for i in vf)
        for i in vf:
            j,bits,z=allp[P[i]][0]
            assert dot(n,Q[j])==mq and dot(n,z)==mz
            for l,g in enumerate(G):
                if dot(n,g)>0:assert bits[l]==1
                if dot(n,g)<0:assert bits[l]==0
                comp_checks+=1
        if nonzero:
            non+=1;assert len(cz)==2
        else:point+=1
        face_checks+=len(vf)
    # simplex base Q independent subset: omit two Q vertices (dimension d, Q simplex)
    if len(Q)==d+1:
        allowed=set(range(d-1))
        vv=[i for i in V if allp[P[i]][0][0] in allowed];numq=len(vv)
        S=max(([i for i in vv if color[i]==c] for c in [0,1]),key=len);good=len(S);assert 2*good>=numq
        for I in fac.values():assert not V.intersection(I)<=set(S)
    print(json.dumps(dict(case=name,dimension=d,generators=r,sum_distinct_points=len(P),actual_vertices=len(V),
        exact_face_power_checks=tests,facets=len(fac),nontrivial_z_faces=non,point_z_faces=point,
        exact_vertex_decomposition_checks=len(V),facet_vertex_sign_checks=comp_checks,
        total_facet_vertex_incidence=face_checks,restricted_q_weight=numq,weighted_selected=good,
        parity_counts=[sum(color[i]==c for i in V) for c in [0,1]]),sort_keys=True),flush=True)
make([(1,1,1),(1,-1,-1),(-1,1,-1),(-1,-1,1)],[(1,0,0),(0,1,0),(0,0,1),(1,-2,3)],'tetra_oblique_z4')
make([(0,0,0,0),(1,0,0,0),(0,1,0,0),(0,0,1,0),(0,0,0,1)],
      [(1,1,0,0),(0,1,1,0),(0,0,1,1)],'4simplex_z3')
# all facets have nontrivial Z-summand in a scaled cube plus diagonal segment
make(list(product((0,1),repeat=3)),[(2,0,0),(0,2,0),(0,0,2)],'box_plus_box')
