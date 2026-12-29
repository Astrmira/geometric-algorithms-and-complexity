#!/usr/bin/env python3
"""Exact independent local core replay with balanced periodic boundary rows.
Usage: python replay.py <A2-balanced-shear-interface-data.json> <core-data.json> ...
Arguments may alternatively be literal JSON strings. No optimizer, no floating arithmetic.
"""
import json,sys,math
from pathlib import Path
from fractions import Fraction as F
from collections import defaultdict
def get(x):return json.loads(x if x.startswith(("{","["))else Path(x).read_text())
BANK={(b["mode"],F(b["p"])):b["support"] for b in get(sys.argv[1])["banks"]}
E,W,N,S=(1,0),(-1,0),(0,1),(0,-1)
ARMS={"A":((W,N,800),(E,S,800)),"B":((W,N,800),(E,N,800)),"C":((W,N,800),(N,W,800)),"H":((N,W,800),(S,W,750),(E,N,750))}
BASE={"A":17,"B":17,"C":18,"H":23}
def sq(a,b):return (a[0]-b[0])**2+(a[1]-b[1])**2
def size(a):return max(map(abs,a))
def edge(a,b):return tuple(sorted((a,b)))
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def frame(v,n,a,b):return a*v[0]+b*n[0],a*v[1]+b*n[1]
def station(v,n,a):return frame(v,n,a,65 if a%100 else -100)
def template(tag):
    z=range(-5300,5301,100);P={(x,y)for x in z for y in z};P.remove((0,0))
    for v,n,_ in ARMS[tag]:
        for a in range(100,5301,100):
            P.remove(frame(v,n,a,0));P.add(frame(v,n,a-50,65))
    if tag=="A":P.remove((50,-65));P.update([(25,65),(75,-65)])
    elif tag=="B":P.remove((0,-100));P.update([(-50,-140),(50,-140)])
    elif tag=="C":
        for a in [50,150,250]:P.remove((-a,65));P.remove((-65,a))
        for p in [(-200,100),(-100,100),(-100,200)]:P.remove(p)
        P.update([(-235,135),(-135,235),(60,-60)])
    elif tag=="H":
        for p in [(-65,50),(-65,-50),(50,65),(350,65),(100,100),(100,-100)]:P.remove(p)
        P.update([(90,90),(90,-90),(350,35)])
    return P
def band(s,v,n):
    a,b=dot(s,v),dot(s,n)
    if (b==65 and a%100==50)or(b in(-200,-100,100,200)and a%100==0):return a,b
    return None
def localmode(mode,v,n):
    axis=0 if mode[0]=="h"else 1
    kind="h"if v[axis]else"v"
    sig=(1 if mode[1]=="+"else -1)*(v[0]*n[1]+v[1]*n[0])
    return kind+("+"if sig==1 else "-")
ACTIVE={};QUAD=(0,0)
def key(p,t,mode):
    x,y=p[0]-t[0],p[1]-t[1]
    a,b=ACTIVE.get(p,(0,0));c,d=ACTIVE.get(t,(0,0));q0,q1=QUAD
    v=-(x if mode[0]=="h"else y)**2+x*(a-c)+y*(b-d)
    return x*x+y*y,v,x*y*(1 if mode[1]=="+"else -1),(q0*x+q1*y)*(p[0]*p[0]+p[1]*p[1]-t[0]*t[0]-t[1]*t[1])
class Patch:
    def __init__(self,P):
        self.P=P;self.Z=defaultdict(list);self.ns={}
        for x,y in P:self.Z[x//100,y//100].append((x,y))
    def near(self,t,r):
        return [u for a in range((t[0]-r)//100,(t[0]+r)//100+1)for b in range((t[1]-r)//100,(t[1]+r)//100+1)for u in self.Z[a,b]if abs(u[0]-t[0])<=r and abs(u[1]-t[1])<=r]
    def nearest(self,t):
        if t not in self.ns:
            self.ns[t]=min(sq(t,u)for u in self.near(t,150)if u!=t)
            assert self.ns[t]<=150**2
        return self.ns[t]
    def candidates(self,s,t,mode):
        assert s in self.P and t in self.P and s!=t
        k=key(s,t,mode);r=math.isqrt(k[0])+1
        return set(u for u in self.near(t,r)if u!=s and key(u,t,mode)<=k)
CACHE={};FIELDS={};SEEN=set()
def verify(case):
    global ACTIVE,QUAD
    tag,mode=case["tag"],case["mode"];p=list(map(F,case["p"]));L=case["L"]
    ACTIVE={tuple(a):tuple(v) for a,v in case["field"]};QUAD=tuple(case["quad"])
    assert (tag=="C" and len(ACTIVE)==74 and all(size(a)<=400 for a in ACTIVE)) or (tag!="C" and not ACTIVE)
    signature=(tuple(sorted(ACTIVE.items())),QUAD,mode)
    fk=(tag,mode[0]);assert fk not in FIELDS or FIELDS[fk]==signature
    FIELDS[fk]=signature
    if tag not in CACHE:CACHE[tag]=Patch(template(tag))
    P=CACHE[tag];A=P.P
    if tag=="C":assert set(ACTIVE)=={a for a in A if size(a)<=400}
    U={s for s in A if size(s)<=500}
    for s in A:
        for v,n,_ in ARMS[tag]:
            ab=band(s,v,n)
            if ab is not None and 500<=ab[0]<L:U.add(s)
    assert len(U)==case["sources"]
    hi=case["hi"];portCap={}
    assert all(a in (0,1)for a in p)
    if tag=="H":
        w=[1-p[0],p[1],p[2]]
        assert (not any(w) and hi==0) or (0<=hi<=2 and w[hi]==1)
        for j,(a,b,cut)in enumerate(ARMS[tag]):
            e=edge(station(a,b,cut),station(a,b,cut+50));assert all(s in U for s in e)
            portCap[e]=w[j]+int(hi==j)
    else:
        assert len(p)==2 and sum(p)==1 and hi==-1
    casekey=(tag,mode[0],tuple(p),hi);assert casekey not in SEEN;SEEN.add(casekey)
    mand=F(0)
    for s in U:
        for u in P.near(s,150):
            if u!=s and sq(s,u)==P.nearest(u):
                mand+=F(1,2)if sq(s,u)==P.nearest(s)else F(1)
    res=F(BASE[tag]);ordinary=0
    for s in U:
        marks=[]
        for j,(v,n,cut)in enumerate(ARMS[tag]):
            ab=band(s,v,n)
            if ab and cut<ab[0] and ab[1] in(-100,65):
                marks.append(p[j]if ab[1]==-100 else 1-p[j])
        assert len(marks)<=1
        if marks:res+=marks[0];ordinary+=1
    assert mand+res==F(case["target"])
    OC={};regular=0;periodic=0
    def outside(s):
        nonlocal regular,periodic
        if s in OC:return OC[s]
        for j,(v,n,cut)in enumerate(ARMS[tag]):
            ab=band(s,v,n)
            if ab and ab[0]>=L:
                a,b=ab;rep=(a%100,b);out=[]
                for q,t,w in BANK[localmode(mode,v,n),p[j]]:
                    if tuple(q)==rep:
                        out.append((frame(v,n,t[0]+a-a%100,t[1]),F(w)))
                assert out
                OC[s]=out;periodic+=1;return out
        x,y=s
        out=[((x-100,y),F(1,2)),((x+100,y),F(1,2)),((x,y-100),F(1,2)),((x,y+100),F(1,2))]
        assert all(t in A for t,w in out)
        rr=[P.candidates(s,t,mode)for t,w in out]
        assert all(not rr[i]&rr[j]for i in range(4)for j in range(i))
        OC[s]=out;regular+=1;return out
    loaded=defaultdict(F);occ=0;obj=F(0);maxSupport=0;maxSpan=0
    for x,y,a,b,w in case["support"]:
        s,t,w=(x,y),(a,b),F(w);assert s in U and w>0
        obj+=w
        maxSupport=max(maxSupport,size(s),size(t));maxSpan=max(maxSpan,size((s[0]-t[0],s[1]-t[1])))
        for u in P.candidates(s,t,mode):
            loaded[edge(s,u)]+=w;occ+=1;maxSupport=max(maxSupport,size(u));maxSpan=max(maxSpan,size((s[0]-u[0],s[1]-u[1])))
    assert obj==F(case["value"])==mand+res
    boundary=0;ocheck=0;outsideMaxSource=0;outsideMaxTarget=0;outsideMaxCandidate=0;geometryRows=set()
    for e,w in loaded.items():
        s,u=e
        if s not in U:s,u=u,s
        assert s in U
        if u not in U:
            boundary+=1
            for t,q in outside(u):
                ocheck+=1
                outsideMaxSource=max(outsideMaxSource,size(u));outsideMaxTarget=max(outsideMaxTarget,size(t))
                if (u,t) not in geometryRows:
                    geometryRows.add((u,t));rs=P.candidates(u,t,mode);outsideMaxCandidate=max(outsideMaxCandidate,max(size(v)for v in rs))
                if key(s,t,mode)<=key(u,t,mode):w+=q
        assert w<=portCap.get(e,1),(tag,mode,p,hi,e,w,portCap.get(e,1))
    # All sources outside the patch that can touch its finite support are checked
    # as valid background or arm sites, including their complete axial target rows.
    for s in A:
        if s not in U and size(s)<=maxSupport+500:outside(s)
    return {"tag":tag,"mode":mode,"p":case["p"],"hi":hi,"portCaps":[str(x)for x in portCap.values()],"objective":str(obj),"mandatory":str(mand),"ordinary":ordinary,"residual":str(res),"supportRows":len(case["support"]),"candidateOccurrences":occ,"loadedColumns":len(loaded),"boundaryColumns":boundary,"outsideRowChecks":ocheck,"regularBackgroundSources":regular,"periodicSources":periodic,"maxSupport":maxSupport,"maxSpan":maxSpan,"outsideMaxSource":outsideMaxSource,"outsideMaxTarget":outsideMaxTarget,"outsideMaxCandidate":outsideMaxCandidate,"outsideGeometryRows":len(geometryRows)}
out=[]
for a in sys.argv[2:]:
    for case in get(a):out.append(verify(case))
if len(out)==38:
    want={(tag,axis,p,-1)for tag in("A","B","C")for axis in("h","v")for p in((F(0),F(1)),(F(1),F(0)))}
    for axis in("h","v"):
        for a in(0,1):
            for b in(0,1):
                for c in(0,1):
                    w=[a,b,c];p=(F(1-a),F(b),F(c))
                    for i in range(3):
                        if w[i] or (not any(w)and i==0):want.add(("H",axis,p,i))
    assert SEEN==want,'complete 38-case family'
print(json.dumps(out,indent=2))
