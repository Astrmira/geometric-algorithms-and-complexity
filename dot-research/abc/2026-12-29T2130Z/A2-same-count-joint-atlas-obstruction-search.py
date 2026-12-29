#!/usr/bin/env python3
"""Rebuild the joint same-count atlas and verify its exact separating dual.
Usage python -B A2-same-count-joint-atlas-obstruction-replay.py <repository-root>
No optimizer in this replay.
"""
from pathlib import Path
import sys,json
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path.cwd()
sys.path.insert(0,str(root/"paper/geometric-transversals/checks"))
from verify_planar_assembly import *

from fractions import Fraction as F
from collections import Counter,defaultdict
from scipy.optimize import linprog
from scipy.sparse import coo_matrix
import math,json
straight=local_rows("T")
def dp(a,b):return a[0]*b[0]+a[1]*b[1]
def key(p,q,mode):
    dx=p[0]-q[0];dy=p[1]-q[1]
    a,b=(dx,dy)if mode[0]=="h"else(dy,dx)
    sh=1 if mode[1]=="+"else -1;sg=1 if mode[2]=="+"else -1
    return(dx*dx+dy*dy,-a*a,sh*dx*dy,sg*(10**6*a+sh*b))
def localmode(mode,v,h):
    axis=0 if mode[0]=="h"else 1;kind="h"if v[axis]else "v"
    sh=(1 if mode[1]=="+"else -1)*(v[0]*h[1]+v[1]*h[0])
    sg=(1 if mode[2]=="+"else -1)*(v[axis]if v[axis]else h[axis])
    return kind+("+"if sh==1 else "-")+("+"if sg==1 else "-")
def base_mode(mode):
    if mode[1]=="+":return mode,False
    return mode[0]+"+"+((("-"if mode[2]=="+"else "+")if mode[0]=="h"else mode[2])),True
def band(s,v,h):
    a,b=dp(s,v),dp(s,h)
    if b==65 and a%100==50 or b in(-200,-100,100,200)and a%100==0:return a,b
    return None
def rep(p):return(p[0]%100,p[1])
def orbit(p,q):
    pp,qq=rep(p),rep(q);k=(q[0]-qq[0]-p[0]+pp[0])//100
    return min((pp,qq,k),(qq,pp,-k))
def ff(x):return F(float(x)).limit_denominator(100000)
# All arrays represent constraints on nonnegative dual row weights.
V=[];C=[];ub=[];eq=[]
def var(k):
    j=len(V);V.append(k);C.append(0);return j
delta=var(("delta",));C[delta]=-1
def addub(a,b):ub.append((dict(a),F(b)))
def addeq(a,b):eq.append((dict(a),F(b)))
def minimal(cand):
    out=[]
    for R in sorted(cand,key=lambda q:(len(q),str(sorted(q)))):
        if not any(T<=R for T in out):out.append(R)
    return out
def Trows(mode):
    sites=template("T");patch=Patch(sites);src=[(0,-200),(0,-100),(0,100),(0,200),(50,65)]
    rows=[]
    for s in src:
        cand={}
        for t in patch.square(s,900):
            if s==t:continue
            d=sq(s,t);K=key(s,t,mode);cc=Counter()
            for u in patch.square(t,math.isqrt(d)):
                if u!=s and key(u,t,mode)<=K:cc[orbit(s,u)]+=1
            R=tuple(sorted(cc.items()));assert R;cand[R]=t
        out=[]
        for R in sorted(cand,key=lambda q:(len(q),str(q))):
            d=dict(R)
            if not any(all(d.get(k,0)>=v for k,v in T)for T in out):out.append(R)
        rows.extend((s,cand[R],R)for R in out)
    return rows
TB={}
Y={-200,-100,65,100,200}
for mode in ("h++","h+-","v++","v+-"):
    rows=Trows(mode)
    for p in (F(1,3),F(2,3)):
        ids=[var(("T",mode,str(p),s,t))for s,t,R in rows]
        bank=defaultdict(list);loads=defaultdict(Counter)
        for j,(s,t,R)in zip(ids,rows):
            bank[s].append((t,j))
            for e,w in R:loads[e][j]+=w
        for s,b in zip([(0,-200),(0,-100),(0,100),(0,200),(50,65)],[F(2),F(3,2)+p,F(2),F(3,2),2-p]):
            addeq({j:1 for t,j in bank[s]},b)
        for e,rr in loads.items():addub(rr,1 if e[0][1]in Y and e[1][1]in Y else F(1,2))
        TB[mode,p]=bank
print("periodic vars",len(V)-1,"rows",len(ub),len(eq),flush=True)
LC={};RC={};META=[]
def build(tag,mode,L=1000):
    if tag not in LC:
        sites=template(tag);patch=Patch(sites);live=local_rows(tag)
        oldrows,oldcols,ports,ext=core_matrix(tag,live,straight)
        LC[tag]=(sites,patch,live,{s for s,R in oldrows})
    sites,patch,live,oldcore=LC[tag]
    S={s for s in sites if size(s)<=500}
    for s in sites:
        for v,h,_ in ARMS[tag]:
            ab=band(s,v,h)
            if ab is not None and 500<=ab[0]<L:S.add(s)
    assert oldcore<=S
    base=F(0)
    for s in S:
        for u in patch.square(s,150):
            if u!=s and sq(s,u)==patch.nearest_sq(u):
                base+=F(1,2)if sq(s,u)==patch.nearest_sq(s)else F(1)
    ck=(tag,mode,L)
    if ck not in RC:
        rows=[]
        for s in sorted(S):
            cand={}
            for t in patch.square(s,900):
                if s==t:continue
                d=sq(s,t);K=key(s,t,mode)
                R=frozenset(u for u in patch.square(t,math.isqrt(d))if u!=s and key(u,t,mode)<=K)
                assert R;cand[R]=t
            rows.extend((s,cand[R],R)for R in minimal(cand))
        RC[ck]=rows
    return sites,patch,live,oldcore,S,base,RC[ck]
def config(tag,mode,pweights,L=1000):
    sites,patch,live,oldcore,S,base,rows=build(tag,mode,L)
    res=F(EXPECTED[tag][0])
    for s in (live.keys()&S)-oldcore:
        found=[]
        for j,(v,h,cut)in enumerate(ARMS[tag]):
            ab=band(s,v,h)
            if ab is not None and ab[0]>cut and ab[1]in(-100,65):found.append(pweights[j]if ab[1]==-100 else 1-pweights[j])
        assert len(found)==1
        res+=found[0]
    target=base+res
    ids=[var(("C",tag,mode,tuple(map(str,pweights)),s,t))for s,t,R in rows]
    w0={j:-1 for j in ids};w0[delta]=1;addub(w0,-target)
    loads=defaultdict(Counter)
    for j,(s,t,R)in zip(ids,rows):
        for u in R:loads[edge(s,u)][j]+=1
    cache={}
    def outside(s):
        if s in cache:return cache[s]
        for j,(v,h,cut)in enumerate(ARMS[tag]):
            ab=band(s,v,h)
            if ab is not None and ab[0]>=L:
                a,b=ab;sr=(a%100,b);bm,reflect=base_mode(localmode(mode,v,h))
                bank=TB[bm,pweights[j]]
                bs=((-sr[0])%100,sr[1])if reflect else sr
                out=[]
                for t,k in bank[bs]:
                    if reflect:t=(-t[0]+sr[0]+bs[0],t[1])
                    tt=frame(v,h,t[0]+a-a%100,t[1]);out.append((tt,k))
                cache[s]=(out,());return cache[s]
        x,y=s;tt=[(x-100,y),(x+100,y),(x,y-100),(x,y+100)]
        assert all(t in sites for t in tt)
        rr=[]
        for t in tt:
            K=key(s,t,mode);rr.append({u for u in patch.square(t,100)if u!=s and key(u,t,mode)<=K})
        assert all(not rr[i]&rr[j]for i in range(4)for j in range(i))
        cache[s]=([],tt);return cache[s]
    for e,a in loads.items():
        s,u=e
        if s not in S:s,u=u,s
        assert s in S
        cap=F(1)
        if u not in S:
            ts,fs=outside(u)
            for t,j in ts:
                if key(s,t,mode)<=key(u,t,mode):a[j]+=1
            cap-=sum(F(1,2)for t in fs if key(s,t,mode)<=key(u,t,mode))
        assert cap>=0
        addub(a,cap)
    META.append({"tag":tag,"mode":mode,"p":list(map(str,pweights)),"target":str(target),"rows":len(rows),"cols":len(loads)})
    print("CONFIG",tag,mode,pweights,"size",len(rows),len(loads),"target",target,"vars",len(V),flush=True)
# Focus on all orientations for which the fixed weak-periodic atlas failed.
for tag,modes in (("A",("h+","v-")),("C",("h+","v+")),("H",("h-",))):
    for m in modes:
        for sg in("+","-"):
            for p in ((F(1,3),F(2,3))if tag!="H"else(F(1,3),)):
                config(tag,m+sg,[p,1-p]if tag!="H"else[p,1-p,1-p])
def sparse(data):
    rr=[];cc=[];vv=[]
    for i,(a,b)in enumerate(data):
        for j,w in a.items():rr.append(i);cc.append(j);vv.append(w)
    return coo_matrix((vv,(rr,cc)),shape=(len(data),len(V))).tocsr(),list(map(float,[b for a,b in data]))
A,b=sparse(ub);E,f=sparse(eq)
print("JOINT",A.shape,E.shape,A.nnz,E.nnz,flush=True)
sol=linprog(C,A_ub=A,b_ub=b,A_eq=E,b_eq=f,bounds=[(-1000,100)]+[(0,None)]*(len(V)-1),method="highs")
assert sol.success,sol.message
x=list(map(ff,sol.x))
for j,v in enumerate(x):
    if j:assert v>=0
for R,b in ub:assert sum(w*x[j]for j,w in R.items())<=b
for R,b in eq:assert sum(w*x[j]for j,w in R.items())==b
print("DELTA",x[0],"nonzero",sum(v!=0 for v in x),flush=True)
# Exact dual certificate of joint optimum.
y=list(map(ff,sol.ineqlin.marginals));z0=list(map(ff,sol.eqlin.marginals))
assert all(t<=0 for t in y)
load=[F(0)]*len(V);obj=F(0)
for t,(R,b)in zip(y,ub):
    obj+=t*b
    for j,w in R.items():load[j]+=t*w
for t,(R,b)in zip(z0,eq):
    obj+=t*b
    for j,w in R.items():load[j]+=t*w
lo=ff(sol.lower.marginals[0]);hi=ff(sol.upper.marginals[0]);assert lo>=0 and hi<=0
obj+=lo*(-1000)+hi*100;load[0]+=lo+hi
assert all(a<=b for a,b in zip(load,C))and load[0]==C[0] and obj==-x[0]
print("JSON",json.dumps({"delta":str(x[0]),"rows":len(ub),"eq":len(eq),"vars":len(V),"metas":META,"support":sum(v!=0 for v in x),"dualSupport":sum(v!=0 for v in y+z0)},separators=(",",":")))
