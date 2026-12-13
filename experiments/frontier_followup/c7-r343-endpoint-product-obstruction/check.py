"""Independent exact incidence and arrangement-bound replay (Python standard library)."""
from collections import Counter
from itertools import product
from math import comb
import json

def table(c,d,r):
    words=list(product(range(c),repeat=d-1))
    vertices=[(k,u) for k in range(d+1) for u in words]
    pos={v:j for j,v in enumerate(vertices)}
    heavy=set()
    for aa,bb in product(product(range(c),repeat=d),repeat=2):
        A=(0,*aa);B=(*reversed(bb),0)
        hit=frozenset(pos[(k,A[1:k]+B[max(1,k):d])] for k in range(d+1) if A[k]==B[k])
        if len(hit)>=r:heavy.add(hit)
    # Independent monotone subset filter; no geometry library or old R helper.
    minimal=[]
    for h in sorted(heavy,key=lambda h:(len(h),tuple(sorted(h)))):
        if not any(g<=h for g in minimal):minimal.append(h)
    return vertices,minimal
c,d=3,4
V,E=table(c,d,3)
assert len(V)==135 and len(E)==621 and all(len(e)==3 for e in E)
ordered=[tuple(V[t] for t in sorted(h)) for h in E]
ends=[(x,m,y) for x,m,y in ordered if x[0]==0 and y[0]==4]
pairs={(x[1],y[1]) for x,m,y in ends}
assert len(ends)==len(pairs)==324
U=list(product(range(3),repeat=3))
pred={(b,a) for b,a in product(U,repeat=2) if sum(x==y for x,y in zip(a,b))==1}
assert pairs==pred
for x,(k,m),y in ends:
    b,a=x[1],y[1]
    assert [i+1 for i,(u,v) in enumerate(zip(a,b)) if u==v]==[k]
    assert m==a[:k]+b[k:]
samples=set()
for a,b in product(range(3),repeat=2):
    if a==b:continue
    x,y,m=(0,(b,0,1)),(4,(a,0,0)),(2,(a,0,1))
    assert (x,m,y) in ordered
    samples.update((x,m,y))
assert len(samples)==9
# Each exact local edge exists from a single query with precisely three hits,
# and its numeric IDs are pinned in the full independently reconstructed table.
fid=[sorted(V.index(v) for v in tri) for tri in (( (0,(b,0,1)),(2,(a,0,1)),(4,(a,0,0))) for a,b in product(range(3),repeat=2) if a!=b)]
bylayer=Counter(k for _,(k,_),_ in ends);assert list(sorted(bylayer.values()))==[108]*3
s=[comb(6,i)*2**i for i in range(4)]
assert sum(s)==233
print(json.dumps({'sites':len(V),'distinct_minimal_edges':len(E),'endpoint_layer_triples':len(ends),
                  'endpoint_pairs':len(pairs),'endpoint_triples_by_middle_layer':dict(bylayer),
                  'region_bound_terms':s,'endpoint_grid_region_bound':sum(s),
                  'minimum_missed_triples_for_endpoint_product_grids':len(ends)-sum(s),
                  'max_full_edges_for_endpoint_product_grids':len(E)-len(ends)+sum(s),
                  'parallel_fiber_nine_site_ids':sorted(V.index(v) for v in samples),
                  'parallel_fiber_six_edge_ids':fid},indent=2,sort_keys=True))
