#!/usr/bin/env python3
"""Reconstruct and replay the four exact named C mixed port-state certificates.
Usage: python -B A2-exact-turn-aware-fractional-price-C-mixed-replay.py <repository-root> [data-json]
No scipy / optimization / network required.
"""
from pathlib import Path
import sys,json
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path.cwd()
sys.path.insert(0,str(root/"paper/geometric-transversals/checks"))
from verify_planar_assembly import *
DATA1=json.loads((root/"experiments/geometry_20261224/certificates/candidate_profiles.json").read_text(encoding="utf-8-sig"))
f=Path(sys.argv[2]) if len(sys.argv)>2 else Path(__file__).with_name("A2-exact-turn-aware-fractional-price-C-mixed-data.json")
pack=json.loads(f.read_text(encoding="utf-8"));DATA=pack["states"]

from fractions import Fraction as F
from collections import defaultdict
import math,json
straight=local_rows("T");live=local_rows("C")
rows,cols,ports,external=core_matrix("C",live,straight)
sites=template("C");patch=Patch(sites);core={s for s,vs in rows}
s0=(-200,200)
def dp(x,y):return x[0]*y[0]+x[1]*y[1]
def df(x,y):return x[0]-y[0],x[1]-y[1]
def cone(z):
    if z=="inf":return F(-1),F(0)
    t=F(int(z),10**8);return (1-t*t)/(1+t*t),2*t/(1+t*t)
P0=[]
for q in DATA1["profiles"]:
    P=list(map(cone,q["Z"]))
    if q["probe"]:
        i,j,t=q["probe"];t=F(t,10**8)
        P.append(tuple((1-t)*u+t*v for u,v in zip(P[i],P[j])))
    P0.append(P)
den=math.lcm(10**7,*(p.denominator for P in P0 for v in P for p in v))
PP=[tuple(tuple(int(p*den)for p in v)for v in P)for P in P0]
def key(p):return str(p[0])+","+str(p[1])
def profile(s):
    idx=0
    for v,h,_ in ARMS["C"]:
        a,b=dp(s,v),dp(s,h)
        if a<450:continue
        if b==100 and a%100==0:
            idx=DATA1["defs"]["wall:"+key(h)];break
        if b==-100 and a%100==0 or b==65 and a%100==50:
            if b==65:idx=DATA1["defs"]["tooth:"+key(h)]
            break
    ss=key(s);idx=DATA1["over"]["C"].get(ss,idx);shift=DATA1["shifts"]["C"].get(ss,[0,0])
    return idx,tuple((x+shift[0]*(den//10**7),y+shift[1]*(den//10**7))for x,y in PP[idx])
K={s:profile(s)[1]for s in sites}
prof={s:profile(s)[0]for s in core}
assert prof[s0]==11
BASEINT=sum(2 if prof[s]==11 else len(K[s])for s in core)
mandatory=set()
for s in sorted(core):
    d=patch.nearest_sq(s)
    for u in patch.square(s,150):
        if u!=s and sq(s,u)in(d,patch.nearest_sq(u)):mandatory.add(edge(s,u))
def cost(e):return F(1,2)if any(v in live and v not in core for v in e)else F(1)
BASEMAND=sum(cost(e)for e in mandatory)
assert (len(core),BASEINT,len(mandatory),BASEMAND)==(31,122,60,59)
Q=max(abs(x)for s in core for p in K[s]for x in p)
N=1<<(Q.bit_length()+30)
assert N*N-1>2*N*3600*Q
def rot(d,sg):return ((N*N-1)*d[0]-sg*2*N*d[1],sg*2*N*d[0]+(N*N-1)*d[1])
STATS=[]
for R in DATA:
    sg=R["sign"];dd=list(map(F,R["d"]));assert sg in(-1,1)and dd in([0,1],[1,0])
    V={};ints=defaultdict(list);ext=defaultdict(list);tot=defaultdict(F)
    for lab,wt in R["support"]:
        w=F(wt);assert 0<w<=1
        if lab[0]=="i":
            _,s,p,q=lab;s=tuple(s);lab=("i",s,p,q)
            assert s in core and 0<=p<q<len(K[s])
            ints[s,p].append((q,w));ints[s,q].append((p,w))
        else:
            _,s,u,p=lab;s,u=tuple(s),tuple(u);lab=("e",s,u,p)
            assert s in core and u in sites and u!=s and 0<=p<len(K[s])and size(df(s,u))<=2172
            ext[s,p].append((u,w));tot[s,u]+=w
        assert lab not in V;V[lab]=w
    used={edge(s,u)for s,u in tot}
    aggregate={}
    for e in used:
        s,u=e
        if s not in core:s,u=u,s
        assert s in core
        a=tot[s,u];assert a>0
        if u in core:assert a==tot[u,s]
        if u in live and u not in core and e not in ports:
            assert e in mandatory and a==1
        if u not in core:assert a<=len(K[u])
        aggregate[e]=a
    for e in mandatory:assert aggregate.get(e,F(0))>=1
    for j,e in enumerate(ports):assert aggregate.get(e,F(0))==dd[j]
    cost0=sum(w for k,w in V.items()if k[0]=="i")+sum(w*cost(e)for e,w in aggregate.items()if e not in ports)-BASEINT-BASEMAND
    assert cost0==F(37,2)==F(R["cost"])
    # Near coverage, directly against the support only. Original strict-distance
    # external descent is independent of which target port / other endpoint port is chosen.
    nr=ir=0
    for s in sorted(core):
        P=K[s]
        for p in range(len(P)):
            for t in range(len(P)):
                if p==t:continue
                assert sum(w for q,w in ints[s,p]if sq(P[q],P[t])<sq(P[p],P[t]))>=1
                ir+=1
            for t in patch.square(s,900):
                if s==t:continue
                dv=df(t,s);d=sq(s,t)
                internal=sum(w for q,w in ints[s,p]if dp(rot(df(P[q],P[p]),sg),dv)>0)
                external=sum(w for u,w in ext[s,p]if sq(u,t)<d)
                assert internal+external>=1,(sg,dd,s,p,t)
                nr+=1
    # Far: root arrangement on the four boundary segments. No support root
    # crosses a fixed external root/corner for ANY 0<t<=1/N in chosen sign.
    # This certifies all sufficiently small common rotations of that sign.
    cells=stable=coll=0
    for s in sorted(core):
        P=K[s]
        for p in range(len(P)):
            II=[(df(P[q],P[p]),w)for q,w in ints[s,p]]
            EE=[((2*(u[0]-s[0]),2*(u[1]-s[1])),sq(s,u),w)for u,w in ext[s,p]]
            for axis in (0,1):
                for sig in (-1,1):
                    zc=900*sig
                    re={F(-900),F(900)}
                    for d,th,w in EE:
                        if d[1-axis]:
                            r=F(th-d[axis]*zc,d[1-axis])
                            if -900<=r<=900:re.add(r)
                    ri=set()
                    for d,w in II:
                        rd=rot(d,sg)
                        # exact sign over parameter interval (0,1/N], with
                        # rational boundary point denominators cleared.
                        for r in re:
                            z=[0,0];z[axis]=zc*r.denominator;z[1-axis]=r.numerator
                            A=dp(d,z);B=sg*dp((-d[1],d[0]),z)
                            if A:assert abs(A)*(N*N-1)>2*N*abs(B)
                            else:assert B
                            assert dp(rd,z)!=0
                            stable+=1
                        if rd[1-axis]:
                            rr=F(-rd[axis]*zc,rd[1-axis])
                            if -900<=rr<=900:ri.add(rr)
                    assert not ri&re
                    roots=sorted(ri|re)
                    for j in range(len(roots)-1):
                        r=(roots[j]+roots[j+1])/2
                        z=[F(0),F(0)];z[axis]=F(zc);z[1-axis]=r
                        val=sum(w for d,w in II if dp(rot(d,sg),z)>0)+sum(w for d,th,w in EE if dp(d,z)>th)
                        assert val>=1,(sg,dd,s,p,axis,sig,r)
                        cells+=1
    STATS.append({"sign":sg,"d":list(map(str,dd)),"cost":str(cost0),"support":len(V),"shared_total_checks":sum(a in core and b in core for a,b in used),"mandatory":len(mandatory),"near_rows":nr,"internal_rows":ir,"far_cells":cells,"root_order_checks":stable,"max_edge_total":str(max(aggregate.values()))})
print("JSON",json.dumps(STATS,separators=(",",":")))
