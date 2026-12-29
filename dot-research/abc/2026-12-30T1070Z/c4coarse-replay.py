#!/usr/bin/env python3
"""Exact coarse log-axis width and actual separated subfamily from arbitrary stocks."""
from fractions import Fraction as F
import random
from bisect import bisect_left
def power(c,n):return c**n
def find_bin(x,c):
    # Exact doubling bracket, then binary search; allow negative bins.
    if x>=1:
        lo=0;hi=1
        while power(c,hi)<=x:lo=hi;hi*=2
    else:
        hi=0;lo=-1
        while power(c,lo)>x:hi=lo;lo*=2
    while hi-lo>1:
        mid=(hi+lo)//2
        if power(c,mid)<=x:lo=mid
        else:hi=mid
    assert power(c,lo)<=x<power(c,lo+1)
    return lo
def le(x,y):return x[0]<=y[0] and x[1]<=y[1]
def max_antichain(P):
    P=sorted(set(P))
    # Longest decreasing second coordinate with strictly increasing first.
    d=[1]*len(P);prev=[None]*len(P)
    for i,(a,b) in enumerate(P):
      for j,(c,e) in enumerate(P[:i]):
        if c<a and e>b and d[i]<d[j]+1:d[i]=d[j]+1;prev[i]=j
    i=max(range(len(P)),key=lambda j:d[j]);out=[]
    while i is not None:out.append(P[i]);i=prev[i]
    return out[::-1]
def matching_width(P):
    P=sorted(set(P));n=len(P)
    adj=[[j for j,y in enumerate(P) if i!=j and le(x,y)] for i,x in enumerate(P)]
    match={}
    def aug(i,seen):
        for j in adj[i]:
            if j in seen:continue
            seen.add(j)
            if j not in match or aug(match[j],seen):match[j]=i;return True
        return False
    for i in range(n):aug(i,set())
    return n-len(match)
for delta,W in [(F(1,10),1301),(F(1,2),401),(F(9,10),301)]:
    c=1+delta/4;r=1-delta;rr=r*c
    assert rr<1
    rng=random.Random(W)
    axes=[]
    i=-W;j=W
    for t in range(W):
        i+=rng.randrange(1,4);j-=rng.randrange(1,4)
        for rep in range(2):
            a=power(c,i)*(1+(c-1)*F(rep,3))
            b=power(c,j)*(1+(c-1)*F(2-rep,3))
            axes.append((a,b))
    # Arbitrary comparable/extra bins, not all inputs belong to antichain.
    for k in range(25):
        a=power(c,rng.randrange(-3*W,3*W));b=power(c,rng.randrange(-3*W,3*W))
        axes.append((a,b))
    groups={}
    for a,b in axes:
        i,j=find_bin(a,c),find_bin(b,c)
        A,B=power(c,i),power(c,j)
        assert A<=a and B<=b and r*a<=rr*A and r*b<=rr*B
        groups.setdefault((i,j),(a,b))
    P=list(groups)
    S=max_antichain(P)
    assert len(S)==matching_width(P)
    assert all(not le(x,y) and not le(y,x) for j,x in enumerate(S) for y in S[j+1:])
    Q=1+F(128,r)
    K=1
    while power(c,K-1)<Q:K+=1
    actual=[groups[p] for p in S[::K]]
    for (a,b),(A,B) in zip(actual,actual[1:]):
        assert A/a>=Q and b/B>=Q
    print("delta",delta,"physical_shapes",len(axes),"bins",len(P),"two_independent_widths",len(S),"stride",K,"actual_opposite_separated_shapes",len(actual))
print("All exact rounded-coordinate width and prescribed-subfamily controls passed.")
