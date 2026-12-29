#!/usr/bin/env python3
"""Local core dual search plus exact rational checks.
Usage python -B <script> <repository-root>.
Uses SciPy only to find supports; verifies each with Fraction.
"""
from pathlib import Path
import json,sys
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path.cwd()
sys.path.insert(0,str(root/"paper/geometric-transversals/checks"))
from verify_planar_assembly import *
MODDATA=json.loads(Path(__file__).with_name("A2-same-count-straight-strip-and-lex-controls-T-data.json").read_text())

from fractions import Fraction as F
from collections import Counter
from scipy.optimize import linprog
from scipy.sparse import coo_matrix
import math,json
straight=local_rows("T")
periodic={}
for rec in MODDATA:
    if rec["mode"][1]!="+":continue
    m=rec["mode"];p=F(rec["p"]);periodic[m,p]=rec["support"]
    out=[]
    for s,t,w in rec["support"]:
        x=(-s[0])%100;shift=x+s[0]
        out.append(((x,s[1]),(-t[0]+shift,t[1]),w))
    periodic[m[0]+"-",p]=out
LC={};RC={}
def dp(a,b):return a[0]*b[0]+a[1]*b[1]
def key(p,q,mode):
    dx=p[0]-q[0];dy=p[1]-q[1]
    base=(dx*dx+dy*dy,-(dx if mode[0]=="h"else dy)**2,dx*dy*(1 if mode[1]=="+"else -1))
    if len(mode)==2:return base
    a,b=(dx,dy)if mode[0]=="h"else(dy,dx)
    return base+((1 if mode[2]=="+"else -1)*(10**6*a+(1 if mode[1]=="+"else -1)*b),)
def localmode(mode,v,h):
    axis=0 if mode[0]=="h" else 1
    kind="h"if v[axis] else "v"
    sig=(1 if mode[1]=="+"else -1)*(v[0]*h[1]+v[1]*h[0])
    return kind+("+"if sig==1 else "-")
def band(s,v,h):
    a,b=dp(s,v),dp(s,h)
    if b==65 and a%100==50 or b in(-200,-100,100,200)and a%100==0:return a,b
    return None
def ff(x):return F(float(x)).limit_denominator(100000)
RESULTS=[]
def test(tag,mode,pweights,L=1000):
    if tag not in LC:
        sites=template(tag);patch=Patch(sites);live=local_rows(tag)
        oldrows,oldcols,ports,external=core_matrix(tag,live,straight);LC[tag]=(sites,patch,live,oldrows)
    sites,patch,live,oldrows=LC[tag]
    oldcore={s for s,vs in oldrows}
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
    residual=F(EXPECTED[tag][0])
    for s in sorted(set(live)&S-oldcore):
        found=[]
        for j,(v,h,cut)in enumerate(ARMS[tag]):
            ab=band(s,v,h)
            if ab is not None and ab[0]>cut and ab[1]in(-100,65):
                found.append(pweights[j]if ab[1]==-100 else 1-pweights[j])
        assert len(found)==1,(tag,s,found)
        residual+=found[0]
    expect=base+residual
    print("BUILD",tag,mode,pweights,"sources",len(S),"base",base,"residual",residual,"target",expect,flush=True)
    cache={}
    def outside(s):
        if s in cache:return cache[s]
        for j,(v,h,cut)in enumerate(ARMS[tag]):
            ab=band(s,v,h)
            if ab is not None and ab[0]>=L:
                a,b=ab;rep=(a%100,b);out=[]
                for u,t,w in periodic[localmode(mode,v,h),pweights[j]]:
                    if tuple(u)==rep:
                        out.append((frame(v,h,t[0]+a-a%100,t[1]),F(w)))
                assert out
                cache[s]=out;return out
        x,y=s;out=[((x-100,y),F(1,2)),((x+100,y),F(1,2)),((x,y-100),F(1,2)),((x,y+100),F(1,2))]
        assert all(t in sites for t,v in out),("outside not regular",s)
        # Good background directional rows pairwise disjoint under weak metric.
        rr=[]
        for t,w in out:
            K=key(s,t,mode)
            rr.append({u for u in patch.square(t,100)if u!=s and key(u,t,mode)<=K})
        assert all(not rr[i]&rr[j]for i in range(4)for j in range(i))
        cache[s]=out;return out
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
            out=[]
            for R in sorted(cand,key=lambda x:(len(x),str(sorted(x)))):
                if not any(T<=R for T in out):out.append(R)
            rows.extend((s,cand[R],R)for R in out)
        cols=sorted({edge(s,u)for s,t,R in rows for u in R});idx={e:i for i,e in enumerate(cols)}
        RC[ck]=(rows,cols,idx)
    rows,cols,idx=RC[ck]
    caps=[]
    for e in cols:
        s,u=e
        if s not in S:s,u=u,s
        assert s in S
        load=F(0)
        if u not in S:
            for t,w in outside(u):
                if s!=u and key(s,t,mode)<=key(u,t,mode):load+=w
        assert load<=1
        caps.append(1-load)
    rr=[];cc=[];vv=[]
    for j,(s,t,R)in enumerate(rows):
        for u in R:rr.append(idx[edge(s,u)]);cc.append(j);vv.append(1)
    A=coo_matrix((vv,(rr,cc)),shape=(len(cols),len(rows))).tocsr()
    print("MODEL",len(rows),len(cols),"nonzeros",A.nnz,flush=True)
    sol=linprog([-1]*len(rows),A_ub=A,b_ub=list(map(float,caps)),bounds=(0,None),method="highs")
    assert sol.success
    y=list(map(ff,sol.x));assert all(w>=0 for w in y)
    loads=Counter()
    for w,(s,t,R)in zip(y,rows):
        if w:
            for u in R:loads[edge(s,u)]+=w
    assert all(loads[e]<=w for e,w in zip(cols,caps))
    
    val=sum(y)
    x=list(map(ff,-sol.ineqlin.marginals));assert all(w>=0 for w in x)
    for s,t,R in rows:assert sum(x[idx[edge(s,u)]]for u in R)>=1
    assert sum(w*c for w,c in zip(x,caps))==val
    print("VALUE",tag,mode,pweights,val,expect,"diff",val-expect,flush=True)
    RESULTS.append({"tag":tag,"mode":mode,"p":list(map(str,pweights)),"L":L,"sources":len(S),"rows":len(rows),"cols":len(cols),"value":str(val),"target":str(expect),"diff":str(val-expect)})
for tag,modes in (("A",("h+","v-")),("C",("h+","h-","v+","v-"))):
    for m in modes:
        for s in ("+","-"):
            for p in (F(1,3),F(2,3)):
                test(tag,m+s,[p,1-p])
print("JSON",json.dumps(RESULTS,separators=(",",":")))
