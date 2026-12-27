"""Exact rational syndrome-weight DP for actual interlaced chord + connector-path matching carrier."""
from fractions import Fraction as F
from collections import defaultdict
import json
def run(r,L):
    assert r%2==0
    n=r*L;w=F(1,9)
    # DPs at first-endpoint positions; pending connector blocks current vertex.
    dp={(0,0):F(1)}
    for i in range(n):
        out=defaultdict(F)
        for (pending,mask),val in dp.items():
            if pending:
                out[(0,mask)]+=val
            else:
                out[(0,mask)]+=val # leave unmatched
                out[(0,mask^(1<<(i//L)))]+=w*val # main chord
                if i+1<n:out[(1,mask)]-=w*val # connector
        dp=out
    assert all(not k[0] for k in dp)
    h=[dp.get((0,i),F(0)) for i in range(1<<r)]
    H=sum(h);V=(1<<r)*sum(x*x for x in h)/H**2
    # Verify crossing rank and actual proper row graph degree: first endpoints
    # have main plus <=2 path edges, second endpoints only main. Realize every
    # multigraph edge by distinct positive root, pad each row to 3 with private roots.
    edges=[]
    for g in range(r):
        for j in range(L):
            i=g*L+j;edges.append((i,n+g*L+(L-1-j)))
    edges.extend((i,i+1) for i in range(n-1))
    def cross(a,b):x,y=a;u,v=b;return x<u<y<v or u<x<v<y
    A=[sum(int(cross(x,y))<<j for j,y in enumerate(edges) if not set(x)&set(y)) for x in edges]
    basis={}
    for x in A:
        while x:
            p=x.bit_length()-1
            if p in basis:x^=basis[p]
            else:basis[p]=x;break
    assert len(basis)==r
    counts=[sum(v in e for e in edges) for v in range(2*n)]
    assert max(counts)<=3
    alpha=F(16,25);q=F(9,109)
    beta=alpha*(1+q*(alpha**-2-1))**2
    bound=(1+alpha**L)**r
    assert V<=bound and all(x>0 for x in h)
    return dict(r=r,L=L,actual_rows=2*n,actual_pair_edges=len(edges),polar_rank=len(basis),radical_classes_nonzero=sum(bool(x) for x in h),relative_second_moment=float(V),certified_upper=float(bound),beta=float(alpha))
for r,L in [(4,3),(6,5),(8,8)]:print(json.dumps(run(r,L)))
