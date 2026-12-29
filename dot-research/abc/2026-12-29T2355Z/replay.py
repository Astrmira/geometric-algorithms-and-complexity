#!/usr/bin/env python3
"""Exact replay of balanced straight-strip banks and same-marking shear interfaces.
Use: python replay.py data.json. Alternatively pass the whole JSON as argv[1].
No optimization, numpy, float or external source files.
"""
import json, sys, math
from pathlib import Path
from fractions import Fraction as Q
from collections import defaultdict
raw=sys.argv[1]
D=json.loads(raw if raw.startswith("{") else Path(raw).read_text())
def band(p):return p[1] in (-200,-100,65,100,200)
def shift(p,j):return(p[0]+100*j,p[1])
def period(p):return (p[0]-50)//100 if p[1]==65 else p[0]//100
def ptbox(x0,x1,y0,y1):
    ans=[]
    for j in range((x0-50)//100-1,x1//100+3):
        x=100*j
        for iy in range(y0//100-1,y1//100+2):
            if iy and x0<=x<=x1 and y0<=100*iy<=y1: ans.append((x,100*iy))
        t=(x+50,65)
        if x0<=t[0]<=x1 and y0<=t[1]<=y1: ans.append(t)
    return ans
def edge(a,b):return tuple(sorted((a,b)))
def orbit(e):
    a,b=e;j=a[0]//100
    return shift(a,-j),shift(b,-j)
def cap(e):return Q(1) if band(e[0]) and band(e[1]) else Q(1,2)
def candidates(s,t,key):
    k=key(s,t);r=math.isqrt(k[0])+1
    ans=[u for u in ptbox(t[0]-r,t[0]+r,t[1]-r,t[1]+r) if u!=s and key(u,t)<=k]
    assert t in ans and len(ans)==len(set(ans))
    return ans
def bankkey(mode):
    axis,sgn=mode[0],1 if mode[1]=="+" else -1
    def key(a,b):
        x,y=a[0]-b[0],a[1]-b[1]
        return x*x+y*y,-((x if axis=="h" else y)**2),sgn*x*y
    return key
def interfacekey(axis,sgn,quad):
    ax,ay=quad
    def Ux(a):return(sgn if a[0]<0 else -sgn)*a[1]
    def key(a,b):
        x,y=a[0]-b[0],a[1]-b[1]
        return x*x+y*y,-((x if axis=="h" else y)**2),x*(Ux(a)-Ux(b)),(ax*x+ay*y)*(a[0]**2+a[1]**2-b[0]**2-b[1]**2)
    return key
banks={(b["mode"],b["p"]):b for b in D["banks"]}
assert len(banks)==12
bankstats=[]
maxperiodspan=0
for (mode,p),b in banks.items():
    loads=defaultdict(Q);allocation=defaultdict(Q);occ=0
    key=bankkey(mode)
    for s,t,w in b["support"]:
        s,t,w=tuple(s),tuple(t),Q(w);assert w>0
        assert period(s)==0 and band(s)
        allocation[s]+=w
        for u in candidates(s,t,key):
            loads[orbit(edge(s,u))]+=w;occ+=1
            maxperiodspan=max(maxperiodspan,abs(s[0]-u[0]),abs(s[1]-u[1]),abs(s[0]-t[0]),abs(s[1]-t[1]))
    assert all(w<=cap(e) for e,w in loads.items())
    assert sum(allocation.values())==9
    named=[(0,-200),(0,-100),(0,100),(0,200),(50,65)]
    assert all(allocation[s]==Q(w) for s,w in zip(named,b["sources"]))
    if mode[1]=="+":
        R=[]
        for s,t,w in b["support"]:
            x=(-s[0])%100;j=x+s[0]
            R.append(((x,s[1]),(-t[0]+j,t[1]),Q(w)))
        other=banks[mode[0]+"-",p]
        assert sorted(R)==sorted((tuple(s),tuple(t),Q(w)) for s,t,w in other["support"])
    bankstats.append({"mode":mode,"p":p,"rows":len(b["support"]),"candidateOccurrences":occ,"orbits":len(loads)})
cases=D["cases"];assert len(cases)==8
assert {(c["axis"],c["sgn"],c["p"]) for c in cases}=={(a,s,p) for a in ("h","v") for s in(-1,1)for p in("1/3","2/3")}
stats=[]
for c in cases:
    key=interfacekey(c["axis"],c["sgn"],c["quad"]);L=c["L"];assert L==2
    inside=defaultdict(Q);outside=defaultdict(Q);total=Q(0);occ=0;outocc=0;span=0
    for s,t,w in c["support"]:
        s,t,w=tuple(s),tuple(t),Q(w);assert w>0 and band(s) and -L<=period(s)<L
        total+=w
        for u in candidates(s,t,key):
            inside[edge(s,u)]+=w;occ+=1;span=max(span,abs(s[0]-u[0]),abs(s[1]-u[1]))
    assert total==Q(c["value"])==9*2*L
    # Every outside periodic row is bounded in source-target length independently of tie keys;
    # the source-candidate distance is at most twice that length. 100*12 safely exceeds this
    # and the finitely supported patch column spans.
    maxradius=max(math.isqrt((s[0]-t[0])**2+(s[1]-t[1])**2)+1 for b in banks.values() for s,t,w in b["support"])
    assert 4*maxradius<1000 and span<600
    for j in range(-12,12):
        if -L<=j<L:continue
        sign=c["sgn"] if j<0 else -c["sgn"]
        mode=c["axis"]+("+" if sign==1 else "-")
        for s,t,w in banks[mode,c["p"]]["support"]:
            s,t,w=shift(s,j),shift(t,j),Q(w)
            for u in candidates(s,t,key):
                outside[edge(s,u)]+=w;outocc+=1
    # The exterior-to-exterior check uses the *actual* interface key near the cut.
    # Farther exterior columns revert to one of the verified uniform bank capacities.
    checked=set(inside)|set(outside)
    assert all(inside.get(e,Q(0))+outside.get(e,Q(0))<=cap(e) for e in checked)
    # Every patch column that touches an outside band endpoint has had its entire source
    # period considered above, including the opposing endpoint of an undirected edge.
    for e in inside:
        for u in e:
            if band(u) and not -L<=period(u)<L:assert -12<=period(u)<12
    stats.append({"axis":c["axis"],"sgn":c["sgn"],"p":c["p"],"quad":c["quad"],"value":str(total),"rows":len(c["support"]),"candidateOccurrences":occ,"exteriorCandidateOccurrences":outocc,"capacities":len(checked),"patchSpan":span})
print(json.dumps({"bankstats":bankstats,"maxperiodspan":maxperiodspan,"interfaces":stats},indent=2))