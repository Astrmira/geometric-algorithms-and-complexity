#!/usr/bin/env python3
"""Exact polygonal converse witness via signed edge measures and a strict crossing check."""
from fractions import Fraction as F
from functools import cmp_to_key
import math
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def mul(k,a):return (k*a[0],k*a[1])
def cr(a,b):return a[0]*b[1]-a[1]*b[0]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def edge(P):return zip(P,P[1:]+P[:1])
def hull(P):
    P=sorted(set(P))
    def H(V):
      S=[]
      for p in V:
        while len(S)>=2 and cr(sub(S[-1],S[-2]),sub(p,S[-1]))<=0:S.pop()
        S.append(p)
      return S
    return H(P)[:-1]+H(P[::-1])[:-1]
def norm(n):
    d=math.gcd(int(n[0]),int(n[1]));return (int(n[0])//d,int(n[1])//d)
def normal(a,b):
    x,y=sub(b,a);return norm((y,-x))
def angcmp(a,b):
    ha=int(a[1]<0 or a[1]==0 and a[0]<0);hb=int(b[1]<0 or b[1]==0 and b[0]<0)
    if ha!=hb:return -1 if ha<hb else 1
    C=cr(a,b);return -1 if C>0 else 1 if C<0 else 0
def data(P):
    D={}
    for a,b in edge(P):
        n=normal(a,b);v=sub(b,a)
        tang=(-n[1],n[0]);w=F(dot(v,tang),dot(tang,tang))
        D[n]=w
        assert w>0
    return D
def face(P,n):
    h=max(dot(p,n) for p in P);Q=[p for p in P if dot(p,n)==h];t=(-n[1],n[0])
    return min(Q,key=lambda p:dot(p,t)),max(Q,key=lambda p:dot(p,t))
def private_cross(P,Q):
    count=0
    for a,b in edge(P):
      for c,d in edge(Q):
        u=sub(b,a);v=sub(d,c);D=cr(u,v)
        if D==0:
            if cr(sub(c,a),u)==0:return None # conservative genericity
            continue
        t=F(cr(sub(c,a),v),D);s=F(cr(sub(c,a),u),D)
        if 0<=t<=1 and 0<=s<=1:
            if 0<t<1 and 0<s<1:count+=1
            else:return None
    return count
def test(K,L):
    K,L=hull(K),hull(L);D,E=data(K),data(L);N=sorted(set(D)|set(E),key=cmp_to_key(angcmp))
    W={n:E.get(n,F(0))-D.get(n,F(0)) for n in N}
    assert any(v>0 for v in W.values()) and any(v<0 for v in W.values())
    # Search positive longer L edge and aligning relative translation endpoint,
    # whose support inequality is violated at another exact normal.
    for n in N:
        if W[n]<=0:continue
        k0,k1=face(K,n);l0,l1=face(L,n)
        u0,u1=sub(l0,k0),sub(l1,k1)
        for u in (u0,u1):
            for m in N:
                if max(dot(add(k,u),m) for k in K)<=max(dot(l,m) for l in L):continue
                # Move strictly into the interior of the allowed alignment segment.
                for j in range(1,30):
                    t=F(1,2**j);c=add(mul(1-t,u),mul(t,(u1 if u==u0 else u0)))
                    if max(dot(add(k,c),m) for k in K)>max(dot(l,m) for l in L):break
                else:continue
                # Translate slightly outward plus tiny transverse generic jitter.
                for j in range(1,40):
                    e=F(1,2**j);tng=(-n[1],n[0]);v=add(c,add(mul(e,n),mul(e*e*F(3,11),tng)))
                    P=[add(k,v) for k in K];count=private_cross(P,L)
                    if count is not None and count>=4:
                        print("polygon_vertex_counts",len(K),len(L),"exact_violating_normal",m,"alignment_normal",n,"outward_shift",e,"proper_crossings",count)
                        return
    raise AssertionError("no strict polygon counter-placement")
stock=[
([(0,0),(3,0),(0,2)],[(-1,-1),(2,-1),(2,2),(-1,2)]),
([(-2,0),(-1,-2),(1,-3),(3,-1),(2,2),(-1,3)],[(-3,0),(0,-4),(4,-1),(3,3),(-2,3)]),
([(-2,-1),(2,-1),(2,1),(-2,1)],[(-1,-2),(1,-2),(1,2),(-1,2)]),
([(0,0),(4,0),(4,1),(0,1)],[(-1,-1),(5,-1),(4,3),(0,3)]),
]
for K,L in stock:test(K,L)
print("All exact actual non-summand polygon crossing controls passed.")
