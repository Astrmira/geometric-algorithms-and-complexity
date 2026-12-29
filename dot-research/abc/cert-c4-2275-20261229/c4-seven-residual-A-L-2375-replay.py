#!/usr/bin/env python3
"""A=L physical mirror exclusion; retain actual third-site/sixth-site H energy comparison."""
from fractions import Fraction as F
from math import isqrt
import json
G=F(19,8);K=G*G;m=1-1/K;C0=F(24,5);k0=F(2,5);k1=F(7)
T=10**10
def sqlo(v):
    assert v>=0
    n=isqrt((T*T*v)//1);a=F(n,T)
    assert a*a<=v<(a+F(1,T))**2
    return a
def sqhi(v):return sqlo(v)+F(1,T)
R=m*(C0-1)-2
assert R>0 and 4*(1/K+m/C0)>R*R
rhs=(K-1)**2-2*K
assert C0/rhs>k0 and rhs/(1+(C0-1)/K)<k1
assert 2*G/(G-1)>F(17,5)
init=[(C0,K),(k0,k1),(F(17,5),m*K-k0/K),(F(17,5),m*K-k0/K)]
def bounds(box):
    C,k,r,J=[list(a) for a in box]
    # r0=(k+C/k+2C)/(C−1) decreases with C, minimize k+C/k at k=√C or endpoints.
    def ymin(c):
        if k[1]**2<=c:return k[1]+c/k[1]
        if k[0]**2>=c:return k[0]+c/k[0]
        return 2*sqlo(c)
    rmin=(ymin(C[1])+2*C[1])/(C[1]-1)
    J[0]=max(J[0],rmin);r[0]=max(r[0],J[0]);r[1]=min(r[1],m*C[1]-k[0]/K);J[1]=min(J[1],r[1])
    C[0]=max(C[0],(r[0]+k[0]/K)/m)
    if any(a>b for a,b in (C,k,r,J)):return 'D',None,None
    cl,ch=C;kl,kh=k;rl,rh=r;jl,jh=J
    cpeak=min(ch,max(cl,1+(K-1)**2/(2*K)))
    u=sqhi(cpeak-K*(cpeak-1)**2/(K-1)**2)
    tl=sqlo(jl/rh);tu=min(1,sqhi(jh/rl))
    xl=sqlo(jl*rl);xu=sqhi(jh*rh)
    assert tl>0
    # E=r+J(C−2)−2C+2tU
    e=rh+max(j*(c-2)-2*c for j in J for c in C)+2*tu*u
    if e<=0:return 'E',None,-e
    # qL=(sqrt(Jr)−U)^2+C−U^2. U may be negative; it is ≤u.
    q=max(jl*rl-2*u*xu+cl,cl-u*u+max(F(0),xl-u)**2)
    assert q>0
    # (t C+1)/(t r+1) is increasing in t and C, decreasing in r; actual C>r.
    fac=max(F(1),(tl*cl+1)/(tl*rh+1))
    assert ch>rl
    gap=1+(rl+kl)/(ch-rl)*(1+q*fac*fac/(ch*e))-K
    if gap>=0:return 'P',None,gap
    return None,[C,k,r,J],None
nodes=depth=0;types={};minima={}
def rec(box,d=0):
    global nodes,depth
    nodes+=1;depth=max(depth,d)
    tag,box2,margin=bounds(box)
    if tag:
        types[tag]=types.get(tag,0)+1
        if margin is not None:minima[tag]=min(margin,minima.get(tag,margin))
        return tag
    assert d<50,(box,box2)
    a=max(range(4),key=lambda i:(box2[i][1]-box2[i][0])/(init[i][1]-init[i][0]))
    lo,hi=box2[a];mid=(lo+hi)/2
    left=[tuple(x) for x in box2];right=left.copy();left[a]=(lo,mid);right[a]=(mid,hi)
    return str(a)+rec(left,d+1)+rec(right,d+1)
tree=rec(init)
print(json.dumps(dict(G=str(G),nodes=nodes,leaves=sum(types.values()),depth=depth,types=types,minima={a:str(b) for a,b in minima.items()},treePrefix=tree),separators=(",",":")))
