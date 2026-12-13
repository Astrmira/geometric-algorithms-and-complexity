from itertools import product
from fractions import Fraction as F
def literal(A,B):
    return tuple((k,tuple(A[i] if i<=k else B[i] for i in (1,2,3))) for k in range(5) if A[k]==B[k])
all_triples=set()
for b,c in product(range(3),repeat=2):
    u,v=[9*d for d in range(3) if d!=c]
    by={}
    for a,x,d in product(range(3),repeat=3):
        if x==a or d==c: continue
        t=((0,(x,b,c)),(2,(a,b,c)),(4,(a,b,d)))
        assert literal((0,a,b,d,0),(0,x,b,c,0))==t and t not in all_triples
        all_triples.add(t)
        by.setdefault((a,x),[]).append((9*d+a,t))
    edges=set()
    for a,A,x in [(0,1,2),(1,2,0),(0,2,1)]:
        e,f=[sorted(by[z,x]) for z in (a,A)]
        y=F(u+v+a+A,2)
        assert all(r[0][0]<y<r[1][0] for r in (e,f))
        def H(r):
            l,h=[p[0] for p in r]
            return ((h-y)*(1+x*x-l*l)+(y-l)*(1+x*x-h*h))/(2*(h-l))
        assert H(e)==H(f)
        used={t for _,t in e+f}
        assert len(used)==4 and not used&edges
        edges |= used
    assert len(edges)==12
assert len(all_triples)==108
print('108 actual triples; 27 pairwise incidence-disjoint exact convex-edge conflicts')
