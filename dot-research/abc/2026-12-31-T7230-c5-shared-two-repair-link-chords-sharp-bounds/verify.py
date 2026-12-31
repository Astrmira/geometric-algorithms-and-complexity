"""Exact actual two-repair pairs in the ordered lower Voronoi face of an edge."""
from pathlib import Path
from fractions import Fraction as F
import itertools as I,json,collections
from core import dot,mask,catalogue
from star import lower_cells
from base import catalogue as all_catalogue
D=Path(__file__).parent
C=I.combinations
def sub(a,b):return [x-y for x,y in zip(a,b)]
def add(a,b,t=1):return [x+t*y for x,y in zip(a,b)]
def dist(a,b):return dot(sub(a,b),sub(a,b))

def tied_center(P,a,b,c):
    da=dist(c,P[a]);db=dist(c,P[b])
    if da==db:return c
    if da<db:a,b=b,a;da,db=db,da
    # Move toward farther endpoint until squared distances tie.
    z=dist(P[a],P[b]);assert z>0
    t=F(da-db,da-db+z);q=add(c,sub(P[a],c),t)
    assert dist(q,P[a])==dist(q,P[b]);return q

def pairing_witness(P,W,a,b,x,y):
    z=F(0)
    u=tied_center(P,a,b,[F(v)for v in W[mask((a,b,x))]['center']])
    v=tied_center(P,a,b,[F(v)for v in W[mask((a,b,y))]['center']])
    for c,r in [(u,x),(v,y)]:
        assert all(dist(c,p)>dist(c,P[a])for j,p in enumerate(P)if j not in (a,b,r))
        assert dist(c,P[r])<=dist(c,P[a])
    A=dist(u,P[x])-dist(u,P[y]);B=dist(v,P[x])-dist(v,P[y]);assert A<0<B
    t=F(-A,B-A);c=add(u,sub(v,u),t)
    assert dist(c,P[x])==dist(c,P[y])<dist(c,P[a])==dist(c,P[b])
    assert all(dist(c,p)>dist(c,P[a])for j,p in enumerate(P)if j not in (a,b,x,y))
    return list(map(str,c))

def order_link(cells,e,boundary):
    # The exact simplicial link consists of all complementary edges of lower tetra.
    edges={tuple(i for i in c['tetra']if i not in e)for c in cells if set(e)<=set(c['tetra'])}
    V=sorted({i for p in edges for i in p});adj={i:sorted(j for j in V if (min(i,j),max(i,j))in edges)for i in V}
    if boundary:
        ends=[i for i in V if len(adj[i])==1];assert len(ends)==2 and all(1<=len(adj[i])<=2 for i in V);start=ends[0]
    else:
        assert len(V)>=3 and all(len(adj[i])==2 for i in V);start=V[0]
    order=[start];prev=None
    while len(order)<len(V):
        x=next(j for j in adj[order[-1]]if j!=prev and j not in order);prev=order[-1];order.append(x)
    assert {tuple(sorted((i,j)))for i,j in zip(order,order[1:])} | ({tuple(sorted((order[-1],order[0])))}if not boundary else set())==edges
    return order,edges

def alternating(a,b,order):
    loc={x:i for i,x in enumerate(order)};r,s=sorted(loc[x]for x in a);u,v=sorted(loc[x]for x in b)
    if len({r,s,u,v})<4:return False
    return r<u<s<v or u<r<v<s

def check(P,name,design=None,quick=False):
    n=len(P);P0=[[F(x)for x in p]for p in P];truth,sc,_=all_catalogue(P)
    T,_,W0=catalogue(P0);W={q['triple']:q for q in W0};assert T=={mask(t)for t in C(range(n),3)if truth[mask(t)]}
    cells=lower_cells(P);edge_set={tuple(e)for q in cells for e in C(q['tetra'],2)};assert edge_set=={e for e in C(range(n),2)if truth[mask(e)]}
    tf=collections.Counter(t for c in cells for t in C(c['tetra'],3));assert set(tf.values())<={1,2}
    be={q for t,v in tf.items()if v==1 for q in C(t,2)};Vh={i for q in be for i in q}
    repair={}
    for a,b in C(range(n),2):
        if (a,b) in edge_set:continue
        R=tuple(i for i in range(n)if i not in (a,b)and truth[mask((a,b,i))]);assert len(R)<=3
        if len(R)>=2:repair[a,b]=R
    M=collections.defaultdict(list)
    for a,b in repair:
        for x,y in C(repair[a,b],2):
            assert (x,y)in edge_set;M[x,y].append((a,b))
    stats=collections.Counter(n=n,actual_pairs=len(edge_set),actual_tetra=len(cells),actual_tri_faces=len(tf),boundary_edges=len(be),hull_vertices=len(Vh),missing_pairs_with_two_or_three_repairs=len(repair),incidences=sum(map(len,M.values())),score_comparisons=sc)
    out=[];D0=None
    for e in sorted(edge_set):
        order,edges=order_link(cells,e,e in be);v=len(order);B=M[e];cap=v-3+(e in be);assert cap>=0 and len(B)<=cap
        stats['summed_local_bound']+=cap;stats['edge_links']+=1;stats['link_sizes']+=v
        # Adjacent vertices already have a true pair. Candidate chords must
        # be noncrossing in the literal actual Delaunay link order.
        loc=set(order)
        assert all(set(q)<=loc and q not in edges for q in B)
        for a,b in C(B,2):assert not alternating(a,b,order);stats['noncrossing_chord_comparisons']+=1
        C0=[]
        for a,b in B:
            c=pairing_witness(P0,W,a,b,*e);stats['strict_bisector_witnesses']+=1;C0.append(dict(pair=(a,b),center=c))
        if B or e==design:
            item=dict(edge=e,boundary=e in be,link_order=order,capacity=cap,missing_pairs=B,witnesses=C0);out.append(item)
            if e==design:D0=item
    assert stats['summed_local_bound']==3*len(tf)-3*len(edge_set)+len(be)==3*len(edge_set)-6*n+6
    assert sum(len(v)*(len(v)-1)//2 for v in repair.values())==stats['incidences']
    if design is not None:assert D0 and len(D0['missing_pairs'])==D0['capacity']
    print(name,dict(stats),'design',None if D0 is None else (len(D0['link_order']),len(D0['missing_pairs'])),flush=True)
    return dict(name=name,stats=dict(stats),edges=out,design=D0)

def main():
    B=json.load(open(D/'banks.json'));out=[check(z['P'],z['name'])for z in B]
    (D/'replay.json').write_text(json.dumps(out,sort_keys=True,separators=(',',':'))+'\n')
if __name__=='__main__':main()
