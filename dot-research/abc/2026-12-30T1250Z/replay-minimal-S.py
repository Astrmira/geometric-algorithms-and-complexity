"""Actual rational codimension-two simplex deletions:
free sums (cycle), one-sided sums (path), product polygons (nonsimplicial
annulus). Literal exposed-face inventories and exact winding four-color."""
from itertools import combinations,product
from fractions import Fraction as F
from collections import Counter
import json
C=Counter()
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def center(z):
    n=len(z);s=[sum(x[j] for x in z) for j in range(2)]
    return [tuple(n*x[j]-s[j] for j in range(2)) for x in z]
def edge_normal(z,i,j):
    u=z[i];v=z[j];a=(v[1]-u[1],u[0]-v[0]);h=dot(a,u)
    if any(dot(a,x)>h for x in z):a=tuple(-q for q in a);h=-h
    assert all(dot(a,x)<h for k,x in enumerate(z) if k not in [i,j])
    return a,h
def graph_bip(n,E):
    adj=[[] for _ in range(n)]
    for i,j in E:adj[i].append(j);adj[j].append(i)
    b={};ok=True
    for i in range(n):
        if i in b:continue
        b[i]=0;q=[i]
        for u in q:
            for v in adj[u]:
                if v not in b:b[v]=1-b[u];q.append(v)
                else:ok &= b[v]!=b[u]
    return ok
def lift_color(z,E):
    k=next(k for k in range(1000) if all(y-k*x!=0 for x,y in z))
    pts=[(x+k*y,y-k*x) for x,y in z]
    n=len(z);adj=[[] for _ in range(n)];cuts=[]
    for i,j in E:
        x,y=pts[i];u,v=pts[j]
        if y*v<0:
            cr=(x*v-y*u)
            assert cr!=0
            cut=int(F(cr,v-y)>0)
        else:cut=0
        cuts.append(cut);adj[i].append((j,cut));adj[j].append((i,cut))
    b={}
    for i in range(n):
        if i in b:continue
        b[i]=0;q=[i]
        for u in q:
            for v,cut in adj[u]:
                z=b[u]^cut^1
                if v not in b:b[v]=z;q.append(v)
                else:assert b[v]==z
    for (i,j),cut in zip(E,cuts):
        assert (b[i],pts[i][1]<0)!=(b[j],pts[j][1]<0)
        C['exact_four_color_edge_checks']+=1
    C['winding_four_color_banks']+=1

for d in range(4,8):
  e=d-2;L=10*e+10
  S=[(-L,)*e]+[tuple(L*int(i==j) for j in range(e)) for i in range(e)]
  Sn=[(1,)*e]+[tuple(-e if i==j else 1 for j in range(e)) for i in range(e)]
  for i,a in enumerate(Sn):
      assert all(dot(a,x)==L for j,x in enumerate(S) if j!=i)
      assert dot(a,S[i])<L
  Sold=[x+(0,0) for x in S]
  for m in range(2,12):
    # Origin is a vertex of the polygon; R induces the path without 0.
    polygon=[(i,i*i) for i in range(m+1)]
    z=polygon[1:];pts=Sold+[(0,)*e+x for x in z]
    fs=[]
    for i,j in [(0,1),(m,0)]:
        a,h=edge_normal(polygon,i,j);assert h==0
        f=set(range(len(S)))|{len(S)+max(i,j)-1}
        assert {k for k,x in enumerate(pts) if dot((0,)*e+a,x)==0}==f
        C['actual_path_facet_support_signs']+=len(pts)
        fs.append(f)
    for i in range(1,m):
        a,h=edge_normal(polygon,i,i+1);assert h>0
        for j,sn in enumerate(Sn):
            # Multiply by h; mixed normal score is h L.
            n=tuple(h*x for x in sn)+tuple(L*x for x in a)
            f=(set(range(len(S)))-{j})|{len(S)+i-1,len(S)+i}
            assert all(dot(n,x)<=h*L for x in pts)
            assert {k for k,x in enumerate(pts) if dot(n,x)==h*L}==f
            C['actual_path_facet_support_signs']+=len(pts)
            fs.append(f)
    assert all(len(f)==d for f in fs)
    E={tuple(sorted([a-len(S),b-len(S)])) for f in fs for a,b in combinations(f,2) if a>=len(S) and b>=len(S)}
    assert E=={(i,i+1) for i in range(m-1)}
    assert graph_bip(m,E)
    C['exact_simplicial_path_controls']+=1

  for m in range(3,12):
    z=center([(i,i*i) for i in range(m)])
    normals=[edge_normal(z,i,(i+1)%m)[0] for i in range(m)]
    for a in normals:assert max(dot(a,x) for x in z)>0
    vertex_normals=[tuple(normals[(i-1)%m][j]+normals[i][j] for j in range(2)) for i in range(m)]
    for i,a in enumerate(vertex_normals):assert {j for j,x in enumerate(z) if dot(a,x)==dot(a,z[i])}=={i}
    # Free sum with an interior cube of dimension a_dim, 0 = simplicial.
    for adim in [0,1]+([e] if d<=5 else []):
        A=[tuple(bits)+(0,)*(e-adim) for bits in product((-1,1),repeat=adim)]
        if adim==0:A=[(0,)*e]
        assert all(dot(n,x)<L for n in Sn for x in A)
        R=[a+x for a in A for x in z];pts=Sold+R
        # Each proper S facet remains directly exposed.
        for i,n in enumerate(Sn):
            assert all(dot(n+(0,0),x)<L for x in R)
            C['actual_S_proper_face_support_signs']+=len(pts)
        # Expose every product vertex, edge, and 2-face in the complement.
        # For polygon factor only proper vertices and edges allowed.
        G=[([i],vertex_normals[i]) for i in range(m)]+[([i,(i+1)%m],normals[i]) for i in range(m)]
        K=[[],[],[]]
        for free_count in range(min(2,adim)+1):
          for free in combinations(range(adim),free_count):
            other=[j for j in range(adim) if j not in free]
            for signs in product((-1,1),repeat=len(other)):
                a=[0]*e
                for j,s in zip(other,signs):a[j]=s
                I=[i for i,x in enumerate(A) if all(x[j]==s for j,s in zip(other,signs))]
                ha=max(dot(a,x) for x in A); hs=max(dot(a,x) for x in S)
                assert len(I)==2**free_count
                for J,b in G:
                    dim=free_count+len(J)-1
                    if dim>2:continue
                    hb=max(dot(b,x) for x in z);assert hb>0
                    k=1+max(0,(hs-ha)//hb)
                    n=tuple(a)+tuple(k*q for q in b);h=ha+k*hb
                    assert h>hs
                    expected={len(S)+i*m+j for i in I for j in J}
                    assert all(dot(n,x)<=h for x in pts)
                    assert {i for i,x in enumerate(pts) if dot(n,x)==h}==expected
                    C['actual_product_low_face_support_signs']+=len(pts)
                    K[dim].append({i*m+j for i in I for j in J})
        E=[tuple(sorted(q)) for q in K[1]]
        assert len(K[0])==len(R) and len(set(E))==len(E)
        assert all(len(q)==4 for q in K[2]) # even rectangles or cube squares
        bip=graph_bip(len(R),E)
        assert bip==(m%2==0)
        if not bip:
            lift_color([x[-2:] for x in R],E)
        if adim==0:
            assert E and len(E)==m
            C['actual_simplicial_cycle_controls']+=1
        else:C['actual_nonsimplicial_annular_controls']+=1
        C['rational_vertices']+=len(pts)
        C['odd_cycle_product_banks']+=int(not bip)
print(json.dumps(dict(C),sort_keys=True))
