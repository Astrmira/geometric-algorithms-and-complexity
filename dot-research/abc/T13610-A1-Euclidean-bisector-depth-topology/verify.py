"""Rational Euclidean bisector realization of actual halfplane depth topology."""
from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict
from math import ceil
import random,json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sq(a):return dot(a,a)
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def embed(H,h=F(1)):
    d=len(H[0])-1
    p=(F(0),)*d+(-h,);q=(F(0),)*d+(h,)
    R=[];ls=[]
    for j,l in enumerate(H):
        u=l[:-1];b=l[-1];t=b/h-F(1,100+j);la=2*(b-h*t)/(sq(u)+t*t)
        assert la>0
        a=tuple(la*x for x in u)+(h+t*la,)
        assert sq(a)-h*h==2*la*b
        assert tuple(a[i] for i in range(d))==tuple(la*x for x in u)
        R.append(a);ls.append(la)
    assert len(set([p,q]+R))==len(R)+2
    return p,q,R,ls
def v(s,l):return dot(s,l[:-1])-l[-1]
def clip(P,L):
    X=[v(s,L) for s in P]
    if min(X)>=0 or max(X)<=0:return [P]
    A=[];B=[]
    for i,p in enumerate(P):
        j=(i+1)%len(P);q=P[j];a,b=X[i],X[j]
        if a>=0:A.append(p)
        if a<=0:B.append(p)
        if a*b<0:
            t=a/(a-b);z=tuple(x+t*(y-x) for x,y in zip(p,q));A.append(z);B.append(z)
    assert len(A)>=3 and len(B)>=3
    return [A,B]
def planar(H):
    n=len(H);p,q,R,ls=embed(H)
    V=[]
    for i,j in combinations(range(n),2):
        a,b,c=H[i];d,e,f=H[j];D=a*e-b*d
        assert D
        s=((c*e-b*f)/D,(a*f-c*d)/D)
        assert all(v(s,H[h]) for h in range(n) if h not in (i,j))
        V.append(s)
    M=ceil(max(abs(x) for s in V for x in s))+2
    while any(v((F(a*M),F(b*M)),l)==0 for a in (-1,1) for b in (-1,1) for l in H):M+=1
    D=[(F(-M),F(-M)),(F(M),F(-M)),(F(M),F(M)),(F(-M),F(M))]
    cells=[D]
    for l in H:cells=[Q for P in cells for Q in clip(P,l)]
    vi={};ei={};vp=[];ep=[];CV=[];CE=[];E=defaultdict(list);depth=[]
    for cid,Q in enumerate(cells):
        s=tuple(sum(a[i] for a in Q)/len(Q) for i in range(2));x=s+(F(0),)
        assert sq(sub(x,p))==sq(sub(x,q))
        B=0
        for l,a,la in zip(H,R,ls):
            h=v(s,l);z=sq(sub(x,a))-sq(sub(x,p));assert z==-2*la*h and z
            B+=h>0
        depth.append(B);V0=[];E0=[]
        for a in Q:
            if a not in vi:vi[a]=len(vp);vp.append(a)
            V0.append(vi[a])
        for a,b in zip(V0,V0[1:]+V0[:1]):
            k=tuple(sorted((a,b)))
            if k not in ei:ei[k]=len(ep);ep.append(k)
            e=ei[k];E[e].append(cid);E0.append(e)
        CV.append(V0);CE.append(E0)
    assert len(vp)-len(ep)+len(cells)==1
    adj=defaultdict(set);BD=set()
    for e,cs in E.items():
        if len(cs)==2:a,b=cs;adj[a].add(b);adj[b].add(a)
        else:assert len(cs)==1;BD|=set(cs)
    rows=[]
    for r in range(n+1):
        I={i for i,B in enumerate(depth) if B<=r};VV={v for i in I for v in CV[i]};EE={e for i in I for e in CE[i]}
        uf={v:v for v in VV}
        def root(a):
            while uf[a]!=a:uf[a]=uf[uf[a]];a=uf[a]
            return a
        for e in EE:
            a,b=ep[e];uf[root(a)]=root(b)
        co=len({root(a) for a in VV});ch=len(VV)-len(EE)+len(I)
        C=set(range(len(cells)))-I;Holes=0
        while C:
            a=C.pop();Q=[a];J={a}
            for i in Q:
                new=C&adj[i];C-=new;J|=new;Q+=sorted(new)
            if not J&BD:Holes+=1
        assert co-ch==Holes
        rows.append(dict(k=r+2,components=co,betti1=Holes,euler=ch))
    return dict(n=n,cells=len(cells),vertices=len(vp),edges=len(ep),score_signs=n*len(cells),rows=rows)
def generic_planes(H):
    for i,j in combinations(range(len(H)),2):
        a,b,c=H[i];d,e,f=H[j];D=a*e-b*d
        if not D:return False
        s=((c*e-b*f)/D,(a*f-c*d)/D)
        if any(not v(s,H[h]) for h in range(len(H)) if h not in (i,j)):return False
    return True
tri=[(F(1),F(0),F(-15,2)),(F(0),F(1),F(-15,2)),(F(-1),F(-1),F(-7))]
cover=[[10000006,-10,-10000024],[-10000024,-1,21180358],[3090185,9510559,-9999995],[-3090164,-9510586,21180354],[-8090181,5877872,-9999994],[8090184,-5877845,21180361],[-8090155,-5877877,-9999994],[8090150,5877837,21180331],[3090162,-9510557,-9999979],[-3090188,9510548,21180354]]
stocks=[tri,[tuple(F(x,10**7) for x in h) for h in cover]]
rng=random.Random(63014)
for n in (5,7,9,11,13):
    while True:
        H=[tuple(F(rng.randrange(-30,31),11) for _ in range(3)) for _ in range(n)]
        if all(h[:2]!=(0,0) for h in H) and generic_planes(H):break
    stocks.append(H)
A=[planar(H) for H in stocks];assert A[0]["rows"][2]["betti1"]==1
assert A[1]["rows"][4]["betti1"]==6
# Independent direct integer Euclidean triangle and arbitrary many distant
# sites; the bounding annulus [-20,20]^2 is untouched by later competitors.
p=(0,0,-4);q=(0,0,4);R=[(1,0,0),(0,1,0),(-1,-1,0)]
for a,l in zip(R,tri):assert tuple(F(x) for x in a[:2])==l[:2] and F(sq(a)-16,2)==l[-1]
outer=[(100+i*3,105+i*2,90+i*7) for i in range(40)]
# For s∈[-20,20]^2, competitor difference is at least norm²−h²−40|xy|_1.
assert all(sq(a)-16-40*sum(abs(x) for x in a[:2])>0 for a in outer)
assert all(abs(x)<20 for s in [(-F(15,2),-F(15,2)),(-F(15,2),F(29,2)),(F(29,2),-F(15,2))] for x in s)
# Higher ambient dimensions: exact squared-distance comparison identities at
# actual rational sample slopes, not a topology assertion from samples.
tests=0
for d in (3,4,6):
    for n in (4,8,13):
        H=[]
        while len(H)<n:
            h=tuple(F(rng.randrange(-30,31),13) for _ in range(d+1))
            if any(h[:-1]) and h not in H:H.append(h)
        p,q,R,ls=embed(H,F(3,2))
        for t in range(40):
            s=tuple(F(rng.randrange(-50,51),17) for _ in range(d));x=s+(F(0),)
            assert sq(sub(x,p))==sq(sub(x,q))
            for l,a,la in zip(H,R,ls):
                assert sq(sub(x,a))-sq(sub(x,p))==-2*la*v(s,l);tests+=1
print(json.dumps(dict(planar=A,totals=dict(stocks=len(A),**{k:sum(a[k] for a in A) for k in ("n","cells","vertices","edges","score_signs")},max_holes=max(r["betti1"] for a in A for r in a["rows"]),higher_dim_exact_checks=tests,distant_sites=len(outer))),sort_keys=True))
