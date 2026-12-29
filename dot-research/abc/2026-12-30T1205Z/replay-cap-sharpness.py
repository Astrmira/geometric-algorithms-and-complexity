"""Physical rational sharpness of the convex-hull cap-cover count in d=4,5."""
from itertools import combinations
from collections import Counter
from math import comb
import json
C=Counter()
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def poly_roots(R):
    g=[1]
    for r in R:
        h=[0]*(len(g)+1)
        for i,c in enumerate(g):h[i]-=r*c;h[i+1]+=c
        g=h
    return g
def mul(a,b):return tuple(x*b for x in a)
for d in (4,5):
  for r in range(d+1,21):
    x=[None]+[tuple(t**j for j in range(1,d+1)) for t in range(1,r+1)]
    facets=[];normals=[];h=[]
    for I in combinations(range(1,r+1),d):
        g=poly_roots(I);q=g[1:];v=[dot(q,x[i])+g[0] for i in range(1,r+1)]
        assert all((v[i-1]==0)==(i in I) for i in range(1,r+1))
        nz={z>0 for z in v if z}
        if len(nz)!=1:continue
        sig=-1 if True in nz else 1
        facets.append(I);normals.append(mul(q,sig));h.append(-sig*g[0])
        C['literal_old_facet_support_signs']+=r
    f=len(facets)
    assert f==(r*(r-3)//2 if d==4 else (r-3)*(r-4))
    den=100*d*d*4**d*r**(2*d)
    D=d*den
    old=[None]+[mul(p,D) for p in x[1:]]
    new=[tuple(den*sum(x[i][j] for i in I)+d*q[j] for j in range(d)) for I,q in zip(facets,normals)]
    margins=[]
    for i,(n,b) in enumerate(zip(normals,h)):
        row=[D*b-dot(n,v) for v in new]
        assert row[i]<0
        assert all(z>0 for j,z in enumerate(row) if j!=i)
        C['strict_new_vertex_exposure_comparisons']+=len(new)
        margins.append(row)
    for i in range(1,r+1):
        n=(2*i,-1)+(0,)*(d-2)
        b=D*i*i
        assert dot(n,old[i])==b
        assert all(dot(n,old[j])<b for j in range(1,r+1) if j!=i)
        assert all(dot(n,v)<b for v in new)
        C['strict_old_vertex_exposure_comparisons']+=r-1+f
    # For any two different outward vertices, all S facet margins of
    # midpoint positive. If H is neither of the pair its two margins
    # are already positive; only two potentially mixed sums need test.
    for i,j in combinations(range(f),2):
        assert margins[i][i]+margins[i][j]>0
        assert margins[j][i]+margins[j][j]>0
        C['exact_midpoint_interior_mixed_tests']+=2
        C['exact_all_facet_midpoint_certificates']+=1
    C['real_rational_banks']+=1
    C['old_extreme_vertices']+=r
    C['new_extreme_vertices']+=f
print(json.dumps(dict(C),sort_keys=True))
