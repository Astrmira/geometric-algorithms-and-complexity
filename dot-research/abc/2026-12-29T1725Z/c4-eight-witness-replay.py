#!/usr/bin/env python3
"""C4 exact K8 witness using two freely scaled axis-parallel ellipse metrics."""
from fractions import Fraction as Q
from itertools import combinations as C
import math
P=[(-660298,1000000),(-646311,179515),(-630327,-705714),(752273,-492709),
   (1000000,-506148),(-685693,-830480),(-1000000,-1000000),(-789605,-480783)]
EDGES=list(C(range(8),2));TRIS=sorted(C(range(8),3),key=lambda t:(t[2],t[0]))
L=Q(1,2000);H=Q(214)
def cr(a,b):return a[0]*b[1]-a[1]*b[0]
def dif(a,b):return (a[0]-b[0],a[1]-b[1])
def orient(i,j,k):return cr(dif(P[j],P[i]),dif(P[k],P[i]))
def proper(i,j):
    a,b=EDGES[i];c,d=EDGES[j]
    return len({a,b,c,d})==4 and orient(a,b,c)*orient(a,b,d)<0 and orient(c,d,a)*orient(c,d,b)<0
def lift(i,j,k,l,m):
    a,b,c,d=[P[v] for v in (i,j,k,l)]
    ab,ac,ad=[dif(v,a) for v in (b,c,d)]
    return cr(ac,ad)*(b[m]**2-a[m]**2)-cr(ab,ad)*(c[m]**2-a[m]**2)+cr(ab,ac)*(d[m]**2-a[m]**2)
def qv(p,rho):return p[0]**2+rho*p[1]**2
def exact_pair(e,rho):
    # Independent half-plane slope feasibility and direct ellipse construction.
    i,j=e;p=P[i];q=P[j];dx,dy=dif(q,p)
    assert dx!=0
    alpha=(qv(q,rho)-qv(p,rho))/dx
    lo=hi=None
    for k,r in enumerate(P):
        if k in e:continue
        rx,ry=dif(r,p);v=qv(r,rho)-qv(p,rho)-alpha*rx
        c=dx*ry-dy*rx;assert c
        if c>0:
            hi=v/c if hi is None else min(hi,v/c)
        else:
            lo=v/c if lo is None else max(lo,v/c)
    if lo is not None and hi is not None and not lo<hi:return None
    s=(lo+hi)/2 if lo is not None and hi is not None else (hi-1 if lo is None and hi is not None else lo+1 if lo is not None else Q(0))
    cx=(alpha-dy*s)/2;cy=dx*s/(2*rho)
    center=(cx,cy)
    d=[qv(dif(r,center),rho) for r in P]
    assert d[i]==d[j]>0
    delta=min(d[k]-d[i] for k in range(len(P)) if k not in e)
    assert delta>0
    r2=d[i]+delta/2
    assert tuple(k for k in range(len(P)) if d[k]<r2)==e
    return center,r2,delta
def main():
    code=sum((orient(*t)>0)<<k for k,t in enumerate(TRIS));assert code==247415886053887
    c=[];colors={};min_det=None
    for i,j in C(range(28),2):
        if not proper(i,j):continue
        a,b=EDGES[i];c0,d=EDGES[j]
        sg=1 if orient(a,b,c0)>0 else -1
        X=sg*lift(a,b,c0,d,0);Y=sg*lift(a,b,c0,d,1)
        assert X*Y<0
        v=0 if X>0 else 1
        assert colors.setdefault(i,v)==v and colors.setdefault(j,1-v)==1-v
        threshold=Q(-X,Y)
        assert L<threshold<H
        assert (X+L*Y)*(X+H*Y)<0
        c.append(threshold)
        md=min(abs(X),abs(Y));min_det=md if min_det is None else min(md,min_det)
    assert len(c)==25
    hmin,hmax=min(c),max(c)
    assert hmin==Q(22569075062357893329,42943953443801770239746)
    assert hmax==Q(149357780054579659313,698726273867860271)
    graphs=[];slacks=[]
    for rho in [L,H]:
        G={}
        for e in EDGES:
            v=exact_pair(e,rho)
            if v is not None:G[e]=v
        graphs.append(set(G));slacks.append(min(v[2] for v in G.values()))
    assert graphs[0]|graphs[1]==set(EDGES)
    print("K8 witness orientation code",code,"crossings",len(c))
    print("minimum absolute orientation",min(abs(orient(*t)) for t in TRIS),"minimum crossing determinant",min_det)
    print("thresholds",hmin,hmax,"rho_low",L,"rho_high",H,"g²",H/L)
    print("direct empty ellipse edges",tuple(map(len,graphs)),"intersection",len(graphs[0]&graphs[1]),"union",len(graphs[0]|graphs[1]))
    print("all direct radius slack positive",all(x>0 for x in slacks))
if __name__=="__main__":main()
