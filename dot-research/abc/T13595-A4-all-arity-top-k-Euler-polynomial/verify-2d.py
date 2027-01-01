"""Exact rational full slope arrangement replay, free top-k Euler correction."""
from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict,Counter
import random,json,math
def ar(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def intersections(L):
    for q,r in combinations(L,2):
        a,b,c=q;d,e,f=r;D=a*e-b*d
        if D:yield F(c*e-b*f,D),F(a*f-c*d,D)
def gv(p,l):return l[0]*p[0]+l[1]*p[1]-l[2]
def clip(poly,L):
    X=[gv(p,L) for p in poly]
    if min(X)>=0 or max(X)<=0:return [poly]
    pos=[];neg=[]
    for i,p in enumerate(poly):
        j=(i+1)%len(poly);q=poly[j];a,b=X[i],X[j]
        if a>=0:pos.append(p)
        if a<=0:neg.append(p)
        if a*b<0:
            s=a/(a-b);v=tuple(p[t]+s*(q[t]-p[t]) for t in range(2))
            pos.append(v);neg.append(v)
    assert len(pos)>=3 and len(neg)>=3
    return [pos,neg]
def geom(P):
    n=len(P); L=[tuple(P[j][h]-P[i][h] for h in range(3)) for i,j in combinations(range(n),2)]
    assert all(ar(P[i],P[j],P[k]) for i,j,k in combinations(range(n),3))
    V=Counter()
    for I in combinations(range(n),3):
        p,q,r=[P[i] for i in I];D=ar(p,q,r);b=0
        for i,s in enumerate(P):
            if i in I:continue
            z=p[2]*ar(s,q,r)+q[2]*ar(p,s,r)+r[2]*ar(p,q,s)-D*s[2]
            assert z;b+=z*D>0
        V[b]+=1
    maxV=max(abs(x) for v in intersections(L) for x in v)
    M=math.ceil(maxV)+2
    while any(gv((F(x*M),F(y*M)),l)==0 for x in (-1,1) for y in (-1,1) for l in L):M+=1
    D=[(F(-M),F(-M)),(F(M),F(-M)),(F(M),F(M)),(F(-M),F(M))]
    for l in L:assert any(gv(p,l)>0 for p in D) and any(gv(p,l)<0 for p in D)
    cells=[D]
    for l in L:cells=[q for p in cells for q in clip(p,l)]
    verts={};edges={};vp=[];ep=[];ec=defaultdict(list);vc=defaultdict(list);cv=[];ce=[];ranks=[]
    for cid,C in enumerate(cells):
        assert len(set(C))==len(C)
        S=tuple(sum(p[t] for p in C)/len(C) for t in range(2))
        vals=[z-x*S[0]-y*S[1] for x,y,z in P];assert len(set(vals))==n
        rr=sorted(range(n),key=lambda i:vals[i]);ranks.append(rr)
        w=[]
        for p in C:
            if p not in verts:verts[p]=len(vp);vp.append(p)
            v=verts[p];w.append(v);vc[v].append(cid)
        cv.append(w);we=[]
        for i,a in enumerate(w):
            b=w[(i+1)%len(w)];e=tuple(sorted((a,b)))
            if e not in edges:edges[e]=len(ep);ep.append(e)
            u=edges[e];we.append(u);ec[u].append(cid)
        ce.append(we)
    assert len(vp)-len(ep)+len(cells)==1
    for e,(a,b) in enumerate(ep):
        bd=any(vp[a][h]==vp[b][h] and abs(vp[a][h])==M for h in range(2))
        assert len(ec[e])==(1 if bd else 2), (e,bd,len(ec[e]))
    def chi(ids):
        if not ids:return (0,0,0)
        vs=set();es=set()
        for c in ids:vs.update(cv[c]);es.update(ce[c])
        parent={v:v for v in vs}
        def find(x):
            while parent[x]!=x:parent[x]=parent[parent[x]];x=parent[x]
            return x
        for e in es:
            a,b=ep[e];parent[find(a)]=find(b)
        co=len({find(v) for v in vs});ch=len(vs)-len(es)+len(ids);assert co>=ch
        return ch,co,co-ch
    adj=defaultdict(list);boundarycells=set()
    for e,cs in ec.items():
        if len(cs)==2:
            a,b=cs;adj[a].append(b);adj[b].append(a)
        else:boundarycells.add(cs[0])
    t=1
    while len({p[0]+t*p[1] for p in vp})!=len(vp) or any(l[0]+t*l[1]==0 for l in L):t+=1
    def holes(ids):
        allowed=set(range(len(cells)))-set(ids);HS=[]
        while allowed:
            z=allowed.pop();C={z};Q=[z]
            for c in Q:
                new=allowed.intersection(adj[c]);allowed-=new;C|=new;Q+=sorted(new)
            if C&boundarycells:continue
            v=max((v for c in C for v in cv[c]),key=lambda v:vp[v][0]+t*vp[v][1])
            HS.append((C,v))
        return HS
    ans=[]
    for k in range(1,n+1):
        top=defaultdict(list)
        for c,r in enumerate(ranks):top[sum(1<<i for i in r[:k])].append(c)
        groups=defaultdict(list)
        for M,ids in top.items():
            u=M
            while u:
                groups[u].extend(ids);u=(u-1)&M
        cache={};HC={}
        def get(ids):
            key=tuple(sorted(ids))
            if key not in cache:cache[key]=chi(key);HC[key]=holes(key)
            return cache[key],HC[key]
        data={};hs={}
        for M,ids in groups.items():
            data[M],hs[M]=get(ids)
            assert len(hs[M])==data[M][2]
        X=[1]+[sum(x[0] for M,x in data.items() if M.bit_count()==m) for m in range(1,k+1)]
        C=lambda a,b:math.comb(a,b) if 0<=b<=a else 0
        T=len(top);assert X[k]==T
        if k>=2:
            assert X==[C(k-2,m)+(X[1]-k+2)*C(k-2,m-1)+T*C(k-2,m-2) for m in range(k+1)]
            assert X==[C(k,m)+C(k-1,m-1)*(X[1]-k)+C(k-2,m-2)*V[k-2] for m in range(k+1)] if k!=1 else True
        single={i:hs.get(1<<i,[]) for i in range(n)}
        chg=defaultdict(set);counts=[0]*(k+1);holes_m=[0]*(k+1)
        for M,HS in hs.items():
            m=M.bit_count();holes_m[m]+=len(HS);counts[m]+=1
            for CC,v in HS:
                opts=[(i,h) for i in range(n) if M>>i&1 for h,(Q,z) in enumerate(single[i]) if z==v and Q<=CC]
                assert opts
                i,h=min(opts);chg[i,h].add(M)
        for m in range(1,k+1):assert holes_m[m]<=C(k-1,m-1)*holes_m[1]
        for (i,h),MS in chg.items():
            _,v=single[i][h];q=vp[v]
            J=[-gv(q,l)/F(l[0]+t*l[1]) for l in L];eps=min([F(1)]+[r for r in J if r>0])/2
            q=(q[0]+eps,q[1]+t*eps)
            vals=[z-x*q[0]-y*q[1] for x,y,z in P];assert len(set(vals))==n
            rr=sum(1<<j for j in sorted(range(n),key=lambda i:vals[i])[:k])
            assert all(M&rr==M for M in MS)
            for m in range(1,k+1):assert sum(M.bit_count()==m for M in MS)<=C(k-1,m-1)
        ans.append(dict(k=k,X=X,T=T,sets=counts,holes=holes_m,charged_holes=len(chg),unique_regions=len(cache)))
    return dict(n=n,faces=len(cells),edges=len(ep),verts=len(vp),rows=ans)
def generic(P):
    for i,j,k in combinations(range(len(P)),3):
        a,b,c=[P[x] for x in (i,j,k)];D=ar(a,b,c)
        if not D:return False
        for l in range(k+1,len(P)):
            d=P[l]
            if a[2]*ar(d,b,c)+b[2]*ar(a,d,c)+c[2]*ar(a,b,d)-d[2]*D==0:return False
    return True
rng=random.Random(72901)
stocks=[]
for mode in range(4):
    for n in (5,7,9,11):
        while True:
            P=[]
            for i in range(n):
                x,y=rng.randrange(-50,51),rng.randrange(-50,51)
                if mode==0:z=x*x+y*y
                elif mode==1:z=rng.randrange(-400,401)
                elif mode==2:z=x*x+y*y+(5000 if i%3==0 else 0)
                else:z=-x*x-y*y
                P.append((x,y,z))
            if generic(P):break
        stocks.append(P)
# Two genuine hidden-label hole examples, with strictly separated remote
# affine scores near their bounded central triangular obstruction.
for base in [[(0,0,0),(10,0,-10),(0,11,-10),(-13,-12,-10),(4,7,900),(21,-5,1300),(-8,24,1000)],
             [(0,0,0),(1,2,3),(10,0,-10),(0,11,-10),(-13,-12,-10),(8,9,900),(21,-5,1300),(-8,24,1000)]]:
    while True:
        Q=[tuple(100*x+rng.randrange(-2,3) for x in p) for p in base]
        if generic(Q):break
    stocks.append(Q)
# Previously frozen exact minimal 3-fold halfplane cover, use q=(a,b,c).
H=[[10000006,-10,-10000024],[-10000024,-1,21180358],[3090185,9510559,-9999995],[-3090164,-9510586,21180354],[-8090181,5877872,-9999994],[8090184,-5877845,21180361],[-8090155,-5877877,-9999994],[8090150,5877837,21180331],[3090162,-9510557,-9999979],[-3090188,9510548,21180354]]
stocks.append([(0,0,0)]+list(map(tuple,H)))
R=[geom(P) for P in stocks]
print(json.dumps(dict(stocks=R,totals=dict(stocks=len(R),levels=sum(len(r["rows"]) for r in R),sets=sum(sum(q["sets"]) for r in R for q in r["rows"]),holes=sum(sum(q["holes"]) for r in R for q in r["rows"]),charged_holes=sum(q["charged_holes"] for r in R for q in r["rows"]),regions=sum(q["unique_regions"] for r in R for q in r["rows"])),**{}),sort_keys=True))
