#!/usr/bin/env python3
"""Exact actual convex polygon sandwich controls (standard library only)."""
from fractions import Fraction as F
from itertools import combinations

def add(a,b):return (a[0]+b[0],a[1]+b[1])
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def mul(k,a):return (k*a[0],k*a[1])
def cr(a,b):return a[0]*b[1]-a[1]*b[0]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def edge(P):return zip(P,P[1:]+P[:1])
def hull(P):
    P=sorted(set(P))
    if len(P)<3:return P
    def chain(V):
        C=[]
        for v in V:
            while len(C)>=2 and cr(sub(C[-1],C[-2]),sub(v,C[-1]))<=0:C.pop()
            C.append(v)
        return C
    return chain(P)[:-1]+chain(P[::-1])[:-1]
def tr(P,c):return [add(p,c) for p in P]
def mink(P,Q):return hull([add(p,q) for p in P for q in Q])
def contains(P,x,strict=False):
    if not P:return False
    if len(P)==1:return not strict and x==P[0]
    if len(P)==2:return not strict and cr(sub(x,P[0]),sub(P[1],P[0]))==0 and dot(sub(x,P[0]),sub(x,P[1]))<=0
    v=[cr(sub(b,a),sub(x,a)) for a,b in edge(P)]
    return all(t>0 if strict else t>=0 for t in v)
def clip(P,Q):
    # Closed intersection, including point/segment degeneracies. Q full-dimensional.
    R=P[:]
    for a,b in edge(Q):
        S=[]
        for p,q in edge(R):
            d,e=cr(sub(b,a),sub(p,a)),cr(sub(b,a),sub(q,a))
            if d>=0:S.append(p)
            if (d>0 and e<0) or (d<0 and e>0):
                S.append(add(p,mul(F(d,d-e),sub(q,p))))
        R=hull(S)
        if not R:break
    return R
def area(P):return sum((cr(a,b) for a,b in edge(P)),F(0))/2
def crossing(P,Q):
    ans=[];deg=False
    for a,b in edge(P):
        for c,d in edge(Q):
            u,v=sub(b,a),sub(d,c);D=cr(u,v)
            if D==0:
                if cr(sub(c,a),u)==0 and (any(contains([a,b],x) for x in (c,d)) or any(contains([c,d],x) for x in (a,b))):deg=True
                continue
            t,s=F(cr(sub(c,a),v),D),F(cr(sub(c,a),u),D)
            if 0<=t<=1 and 0<=s<=1:
                if not (0<t<1 and 0<s<1):deg=True
                else:ans.append(add(a,mul(t,u)))
    return sorted(set(ans)),deg
def sandwich(P,E,Q):
    I=clip(P,Q)
    if not all(contains(E,x) for x in I):return False
    A=clip(E,P);B=clip(E,Q);AB=clip(A,Q)
    return area(A)+area(B)-area(AB)==area(E)
def choose(P,K,Q,p,q,N):
    Z=clip(hull([sub(p,k) for k in K]),hull([sub(q,k) for k in K]))
    assert Z
    u=sub(q,p);n=(-u[1],u[0]);v=[dot(n,z) for z in Z]
    candidates=[z for z,t in zip(Z,v) if t in (min(v),max(v))]
    I=clip(P,Q)
    W=Z
    for x in I:W=clip(W,hull([sub(x,k) for k in K]))
    assert W
    V=clip(W,N)
    # Flat polygon degeneracies can make both vertical extrema fail.
    # Permit the inner-Q center region as a separate exact construction,
    # then test all vertices of the center region containing the full
    # intersection. No search result is accepted without exact set tests.
    for label,VV in [("chord_extreme",candidates),("inside_larger",V),("intersection_centers",W),("all_chord_centers",Z)]:
        for z in VV:
            E=tr(K,z)
            if sandwich(P,E,Q):return label,len(candidates),len(Z)
    raise AssertionError(("polygon candidate inventory fails",P,K,Q,p,q,Z))
stock=[
    ([(-2,0),(-1,-2),(1,-3),(3,-1),(2,2),(-1,3)],[(-1,0),(0,-2),(2,-1),(3,1),(0,2)],[(-2,-1),(1,-3),(2,1),(-1,3)]),
    ([(-1,-1),(2,-1),(2,1),(-1,1)],[(-2,-2),(2,-2),(2,2),(-2,2)],[(-2,-1),(2,-1),(2,1),(-2,1)]),
    ([(0,0),(4,0),(0,3)],[(0,0),(3,1),(-2,1)],[(-2,-2),(2,-1),(0,2)])
]
counts={"proper_endpoint_pairs":0,"generic_crossing_controls":0,"nested_controls":0,"touching_controls":0,"disjoint_controls":0,"degenerate_skipped":0,"extremal_choices_examined_upper_bound":0,"max_middle_center_lens_vertices":0,"chord_extreme":0,"inside_larger":0,"intersection_centers":0,"all_chord_centers":0}
for K,M,N in stock:
    K,M,N=map(hull,(K,M,N));L=mink(K,M);Q=mink(L,N)
    for i in range(-12,13):
      for j in range(-12,13):
        P=tr(K,(F(i)+F(1,7),F(j)+F(1,11)))
        X,deg=crossing(P,Q)
        if deg:counts["degenerate_skipped"]+=1;continue
        assert len(X) in (0,2),(P,Q,X)
        counts["proper_endpoint_pairs"]+=1
        if len(X)==2:
            label,c,z=choose(P,L,Q,*X,N)
            counts[label]+=1
            counts["generic_crossing_controls"]+=1
            counts["extremal_choices_examined_upper_bound"]+=c
            counts["max_middle_center_lens_vertices"]=max(counts["max_middle_center_lens_vertices"],z)
    for m in M:
      for n in N:
        P=tr(K,add(m,n));E=tr(L,n)
        assert sandwich(P,E,Q)
        counts["nested_controls"]+=1
    # Exact contact alignment in eight directions (may include shared edges).
    for d in [(1,0),(0,1),(1,1),(1,-1),(-1,0),(0,-1),(-1,-1),(-1,1)]:
        k=max(K,key=lambda x:dot(d,x));q=min(Q,key=lambda x:dot(d,x))
        P=tr(K,sub(q,k))
        I=clip(P,Q)
        assert I and area(I)==0
        # For this support-contact construction use a middle translate INSIDE Q:
        # decompose Q's minimal support point into L+N minimal vertices.
        n=min(N,key=lambda x:dot(d,x));e=min(L,key=lambda x:dot(d,x))
        assert q==add(e,n)
        E=tr(L,n)
        assert sandwich(P,E,Q)
        counts["touching_controls"]+=1
        P=tr(P,mul(-1,d))
        assert not clip(P,Q)
        assert sandwich(P,E,Q)
        counts["disjoint_controls"]+=1
# Full common-edge contact: actual rectangles and complete edge shared.
P=hull([(0,0),(2,0),(2,2),(0,2)])
L=hull([(0,0),(3,0),(3,3),(0,3)])
Q=hull([(2,0),(6,0),(6,4),(2,4)])
E=tr(L,(2,0))
assert area(clip(P,Q))==0 and len(clip(P,Q))==2 and sandwich(P,E,Q)
counts["touching_controls"]+=1
for k,v in counts.items():print(k,v)
print("All exact rational actual-set sandwiches verified.")
