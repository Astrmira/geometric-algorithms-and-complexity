#!/usr/bin/env python3
"""Exact rational controls for C4 two-axis pseudodisk poset."""
from fractions import Fraction as Q
from math import isqrt
from itertools import combinations
import random

def key(s):
    a,b=map(Q,s)
    return a/(b*b),b/(a*a)
def comp(s,t):
    u,v=key(s); x,y=key(t)
    return (u<=x and v<=y) or (x<=u and y<=v)
def root_interval(x,S):
    assert x>=0
    n=isqrt(x.numerator*S*S//x.denominator)
    assert Q(n,S)**2 <= x < Q(n+1,S)**2
    return Q(n,S),Q(n+1,S)
def D_interval(a,b,A,B,y2,S):
    l1,h1=root_interval(1-y2/(b*b),S)
    l2,h2=root_interval(1-y2/(B*B),S)
    return A*l2-a*h1,A*h2-a*l1
def witness(s,t):
    # Input distinct incompatible shapes. Return exact type and clearance.
    a,b=map(Q,s); A,B=map(Q,t)
    assert not comp((a,b),(A,B))
    if (a-A)*(b-B)<0:
        # Exact positive squared coordinates at concentric crossing.
        aa,bb,AA,BB=1/(a*a),1/(b*b),1/(A*A),1/(B*B)
        det=aa*BB-AA*bb
        x2,y2=(BB-bb)/det,(aa-AA)/det
        assert x2>0 and y2>0 and aa*x2+bb*y2==1 and AA*x2+BB*y2==1
        assert det!=0
        return "opposed",min(x2,y2),0
    if a>A or b>B:a,b,A,B=A,B,a,b
    assert A>=a and B>=b
    if A==a:a,b,A,B=b,a,B,A
    if B==b:
        d=(A-a)/2
        y2=b*b*(1-(d/(A-a))**2)
        z2=b*b*(1-(d/(A+a))**2)
        assert 0<y2<z2<b*b
        return "one_equal",min(y2,z2-y2,b*b-z2),0
    if A/(B*B)<=a/(b*b):
        a,b,A,B=b,a,B,A
    u,v=a/(b*b),A/(B*B)
    assert A>a and B>b and v>u
    y2=(v*v-u*u)/(v*v/(b*b)-u*u/(B*B))
    assert 0<y2<b*b and u*u*(1-y2/(B*B))==v*v*(1-y2/(b*b))
    # Prove two sign changes by rational interval arithmetic, not a float.
    for k in (8,16,32,64,128):
        S=10**k
        lo,hi=D_interval(a,b,A,B,y2,S)
        lb,hb=D_interval(a,b,A,B,b*b,S)
        e=min(A-a,lb)
        if hi<e:
            d=(hi+e)/2
            assert hi<d<A-a and d<lb and lo>0
            return "nested_four",min(d-hi,A-a-d,lb-d),k
    raise AssertionError("interval precision insufficient")

def width_and_chains(shapes):
    s=sorted(shapes,key=key)
    vs=[key(x)[1] for x in s]
    dp=[]; prev=[]
    for i,v in enumerate(vs):
        js=[j for j in range(i) if vs[j]>v]
        j=max(js,key=lambda z:dp[z]) if js else -1
        dp.append(1 if j<0 else dp[j]+1);prev.append(j)
    w=max(dp,default=0)
    chains=[[s[i] for i in range(len(s)) if dp[i]==k] for k in range(1,w+1)]
    assert all(comp(a,b) for c in chains for a,b in combinations(c,2))
    if s:
        k=max(range(len(s)),key=lambda j:dp[j])
        anti=[]
        while k>=0:anti.append(s[k]);k=prev[k]
        assert len(anti)==w and all(not comp(a,b) for a,b in combinations(anti,2))
    return w
def brute_width(s):
    return max((len(c) for n in range(len(s)+1) for c in combinations(s,n)
                if all(not comp(a,b) for a,b in combinations(c,2))), default=0)

def main():
    axes=[(Q(a),Q(b)) for a in range(1,10) for b in range(1,10)]
    counts={}; maxk=0
    for s,t in combinations(axes,2):
        if comp(s,t):
            c="compatible"
            # Equivalent exact raw log-cone condition, without logarithms.
            a,b=s;A,B=t
            if A<a or B<b:a,b,A,B=A,B,a,b
            assert A>=a and B>=b
            assert A*b*b<=a*B*B and B*a*a<=b*A*A
        else:
            c,clear,k=witness(s,t)
            assert clear>0
            maxk=max(maxk,k)
        counts[c]=counts.get(c,0)+1
    near=[]
    for B in (Q(101,100),Q(2),Q(10),Q(51,50)):
        for m in (3,6,12,20):
            A=B*B+Q(1,10**m)
            c,margin,k=witness((Q(1),Q(1)),(A,B))
            assert c=="nested_four" and margin>0
            near.append(k)
            assert comp((Q(1),Q(1)),(B*B,B))
            assert comp((Q(1),Q(1)),(B*B-Q(1,10**m),B))
    rnd=random.Random(20261229)
    for _ in range(200):
        s=rnd.sample(axes,rnd.randint(1,9))
        assert width_and_chains(s)==brute_width(s)
    print("integer shapes",len(axes),"pairs",sum(counts.values()),counts,"sqrt decimal precision",maxk)
    print("near threshold nested-four controls",len(near),"max precision",max(near),"exact equality and compatible side controls",2*len(near))
    print("palette exhaustive antichain controls",200,"ok")
if __name__=="__main__":main()
