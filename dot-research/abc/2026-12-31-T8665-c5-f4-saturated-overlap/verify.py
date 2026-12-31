#!/usr/bin/env python3
"""Exact independent integer checks for the 48-point F4 saturated-star stock."""
import itertools as it, json, sys, hashlib
from pathlib import Path
manpath=Path(sys.argv[1] if len(sys.argv)>1 else "manifest.json")
man=json.loads(manpath.read_text()); root=manpath.parent
raw=(root/man["raw_file"]).read_bytes(); assert len(raw)==man["raw_bytes"]; assert hashlib.sha256(raw).hexdigest()==man["raw_sha256"]
P=json.loads(raw)["points"]; assert len(P)==48 and len({tuple(p) for p in P})==48
A=[];B=[]
for i,j in it.combinations(range(4),2):
    for s,t in it.product((-1,1), repeat=2):
        x=[0]*4;x[i]=s;x[j]=t;A.append(tuple(x))
for i in range(4):
    for s in (-1,1):
        x=[0]*4;x[i]=2*s;B.append(tuple(x))
for k in range(16): B.append(tuple(1 if k&(1<<i) else -1 for i in range(4)))
X=A+B
dot=lambda u,v:sum(a*b for a,b in zip(u,v))
stars=[];facets=[]
for i,j in it.combinations(range(48),2):
    if (i<24)!=(j<24):continue
    if dot(X[i],X[j]) != (1 if i<24 else 2):continue
    S=tuple(k for k in range(48) if (i<24)!=(k<24) and dot(X[i],X[k])==dot(X[j],X[k])==2)
    assert len(S)==3;stars.append(((i,j),S))
    if i<24:
        facets.extend(tuple(sorted((i,j)+T)) for T in it.combinations(S,2))
assert len(stars)==192 and len(facets)==len(set(facets))==288
L=[tuple(p)+ (sum(x*x for x in p),) for p in P]
def vec(j,i):
    return tuple(x-y for x,y in zip(L[j],L[i]))
def normal(i,j,k,l):
    # Laplace along the last vector, cross-check via 2x2 minors.
    a,b,c=vec(j,i),vec(k,i),vec(l,i)
    m={(r,s):a[r]*b[s]-a[s]*b[r] for r,s in it.combinations(range(4),2)}
    def d(r,s,t):return m[r,s]*c[t]-m[r,t]*c[s]+m[s,t]*c[r]
    return (-d(1,2,3),d(0,2,3),-d(0,1,3),d(0,1,2))
def ori(I):
    i,j,k,l,v=I
    return dot(normal(i,j,k,l),vec(v,i))
def sg(v):return (v>0)-(v<0)
aff=ori_count=ap=am=op=om=0
minA=minL=None;zeroA=[];zeros=[]
for i,j,k,l in it.combinations(range(48),4):
    N=normal(i,j,k,l);x=N[3];aff+=1
    if x==0:zeroA.append([i,j,k,l])
    else:
        ap+=x>0;am+=x<0
        minA=abs(x) if minA is None else min(minA,abs(x))
    for e in range(l+1,48):
        x=dot(N,vec(e,i));ori_count+=1
        if x==0:zeros.append([i,j,k,l,e])
        else:
            op+=x>0;om+=x<0
            minL=abs(x) if minL is None else min(minL,abs(x))
assert not zeroA and not zeros
ridges={};facet_checks=star_checks=0
for F in facets:
    signs=set(sg(ori(F+(x,))) for x in range(48) if x not in F)
    assert len(signs)==1 and 0 not in signs;facet_checks+=44
    for I in it.combinations(F,3):ridges[I]=ridges.get(I,0)+1
assert set(ridges.values())=={2}
# Independent proof that all proposed facets double-occupied.
occ={F:0 for F in facets}
for R,S in stars:
    W=R+S;D=ori(W);assert D
    for T in it.combinations(S,2):
        F=tuple(sorted(R+T));occ[F]+=1
    for e in range(48):
        if e in W:continue
        for i in range(5):
            E=W[:i]+(e,)+W[i+1:]
            assert sg(ori(E))*sg(D)==(-1 if i<2 else 1);star_checks+=1
assert set(occ.values())=={2}
replay={"aff":aff,"ori":ori_count,"ap":ap,"am":am,"op":op,"om":om,"zeroA":zeroA,"zeros":zeros,"minA":str(minA),"minL":str(minL),"facets":facet_checks,"starChecks":star_checks,"ridges":len(ridges)}
out=(json.dumps(replay,separators=(",",":"))+"\n").encode()
assert len(out)==man["replay_bytes"] and hashlib.sha256(out).hexdigest()==man["replay_sha256"]
print(out.decode(),end="")
