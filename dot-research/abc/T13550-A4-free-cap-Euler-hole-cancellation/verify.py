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
    E=[];U=[];rows=[];vis=set(r[0] for r in ranks);special={"hole_i":0,"hole_ij":0,"multi_i":0,"multi_ij":0,"nonthrough":0,"fake_tie":0,"hole_charges":0,"charged_holes":0,"max_charge":0}
    for k in range(1,n+1):
        top=[frozenset(r[:k]) for r in ranks];S=defaultdict(list);pairs=defaultdict(list);A=defaultdict(list)
        for c,r in enumerate(ranks):
            for i in r[:k]:S[i].append(c)
            for a,b in combinations(r[:k],2):
                pairs[tuple(sorted((a,b)))].append(c)
                A[b,a].append(c)
        si=[chi(S[i]) for i in range(n)];sp={p:chi(ids) for p,ids in pairs.items()}
        assert all(si[i]==(1,1,0) for i in vis)
        de=sum(a[0] for a in si)-n;dp=sum(a[0]-1 for a in sp.values())
        u=0;verts_active=Counter()
        for e,(a,b) in enumerate(ep):
            cs=ec[e]
            if len(cs)==2 and top[cs[0]]!=top[cs[1]]:
                assert len(top[cs[0]]^top[cs[1]])==2
                for v in (a,b):verts_active[v]+=1
        for v,val in verts_active.items():
            bd=any(abs(x)==M for x in vp[v])
            if bd:assert val==1;u+=1
            else:assert val in (2,3)
        aa,bb=0,0
        for v,deg in verts_active.items():
            if deg!=3:continue
            cs=vc[v];sets=set(top[c] for c in cs);assert len(sets)==3
            m=len(set.union(*(set(s) for s in sets)))
            if m==k+2:aa+=1
            else:assert m==k+1;bb+=1
        assert aa==V[k-1] and bb==V[k-2], (n,k,aa,bb,V)
        assert sum(x[0] for x in si)==k+F(V[k-1]-V[k-2]+u,2)
        assert sum(x[0] for x in sp.values())==(k-1)*sum(x[0] for x in si)-k*(k-1)//2+V[k-2]
        rhs=3*(k-1)*(n-k)+(k-1)*de+2*sum(E)-dp-(sum(U)-3*k*(k-1)//2)
        assert len(sp)==rhs,(n,k,rhs,len(sp))
        # Independently reconstruct cap inventory from all actual triple planes,
        # B plus any subset of tied labels. A pointed-cell closure argument is
        # not needed for our actual full arrangement, but compare it here.
        if k>=2:
            pp=set()
            for I in combinations(range(n),3):
                p,q,r=[P[i] for i in I];D=ar(p,q,r);B=[]
                for i,s in enumerate(P):
                    if i in I:continue
                    z=p[2]*ar(s,q,r)+q[2]*ar(p,s,r)+r[2]*ar(p,q,s)-D*s[2]
                    if z*D>0:B.append(i)
                if len(B)>k:continue
                for a,b in combinations(B+list(I),2):
                    if len(B)+(a in I)+(b in I)<=k:pp.add(tuple(sorted((a,b))))
            assert pp==set(sp),(n,k,len(pp),len(sp))
        # Independently compute complement components by edge adjacency,
        # then exercise the actual extremal-hole charging construction.
        hi={i:holes(S[i]) for i in range(n)}
        assert all(len(hi[i])==si[i][2] for i in range(n))
        chg=defaultdict(set)
        for (i,j),sig in sp.items():
            hs=holes(pairs[i,j]);assert len(hs)==sig[2]
            for CC,v in hs:
                opts=[(a,h) for a in (i,j) for h,(C,z) in enumerate(hi[a]) if z==v and C<=CC]
                assert opts
                a,h=min(opts);chg[a,h].add(j if a==i else i)
                special["hole_charges"]+=1
        for (a,h),JS in chg.items():
            special["charged_holes"]+=1;special["max_charge"]=max(special["max_charge"],len(JS))
            assert len(JS)<=k-1
            C,v=hi[a][h];q=vp[v]
            R=[-gv(q,l)/F(l[0]+t*l[1]) for l in L];eps=min([F(1)]+[r for r in R if r>0])/2
            q=(q[0]+eps,q[1]+t*eps)
            vals=[z-x*q[0]-y*q[1] for x,y,z in P];assert len(set(vals))==n
            rr=set(sorted(range(n),key=lambda i:vals[i])[:k]);assert {a}|JS<=rr
        assert sum(sig[2] for sig in sp.values()) <= (k-1)*sum(x[2] for x in si)
        # Check the two-sided local attachment and deformation consequences
        # through actual vertices/edges lying in equality line.
        for (i,j),sig in sp.items():
            li=tuple(P[j][h]-P[i][h] for h in range(3))
            c1=A[i,j];c2=A[j,i]
            s1=set(v for c in c1 for v in cv[c]);s2=set(v for c in c2 for v in cv[c])
            e1=set(e for c in c1 for e in ce[c]);e2=set(e for c in c2 for e in ce[c])
            vw=s1&s2;ew=e1&e2
            assert all(gv(vp[v],li)==0 for v in vw)
            assert all(a in vw and b in vw for a,b in (ep[e] for e in ew))
            tt=len(vw)-len(ew);assert tt>=0
            # no isolated zero-length tie components by genericity
            assert vw=={v for e in ew for v in ep[e]}
            a1=chi(c1);a2=chi(c2)
            assert sig[0]==a1[0]+a2[0]-tt
            if i in vis:assert a1==(tt,tt,0)
            if j in vis:assert a2==(tt,tt,0)
            if i in vis and j in vis:assert sig==(tt,tt,0) and tt>0
            elif i in vis:assert sig==a2
            elif j in vis:assert sig==a1
            if not tt:special["nonthrough"]+=1
        special["hole_i"]+=sum(x[2] for x in si);special["hole_ij"]+=sum(x[2] for x in sp.values());special["multi_i"]+=sum(x[1]>1 for x in si);special["multi_ij"]+=sum(x[1]>1 for x in sp.values())
        for i,j in combinations(range(n),2):
            if (i,j) not in sp:
                vi=set(v for c in S[i] for v in cv[c]);vj=set(v for c in S[j] for v in cv[c])
                if vi&vj:special["fake_tie"]+=1
        E.append(de);U.append(u);rows.append(dict(k=k,F=len(sp),V=V[k-2],E=de,P=dp,u=u,topo=(k-1)*de+2*sum(E[:-1])-dp,base=3*(k-1)*(n-k),boundary=sum(U[:-1])-3*k*(k-1)//2,ci=sum(x[1] for x in si),cp=sum(x[1]-1 for x in sp.values()),hi=sum(x[2] for x in si),hp=sum(x[2] for x in sp.values())))
        if k==4 and n==11 and P[0]==(0,0,0) and abs(P[1][0])>100000:
            assert si[0][0]>1 and not any(0 in r[:3] for r in ranks)
            deg=sum(0 in p for p in pairs)
            assert deg==10 and sum(chi(A[0,j])[0] for j in range(1,n))==3*si[0][0]
            special["deepest"]=dict(components=si[0][1],degree=deg,local_defect=deg-9)
    return dict(n=n,exposed=len(vis),faces=len(cells),edges=len(ep),verts=len(vp),ranks=n*len(cells),rows=rows,special=special)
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
assert any(r["special"]["hole_i"] for r in R)
assert any(r["special"]["hole_ij"] for r in R)
assert any(r["special"]["multi_i"] for r in R)
assert any(r["special"]["nonthrough"] for r in R)
print(json.dumps(dict(stocks=R,totals=dict(stocks=len(R),**{k:sum(r[k] for r in R) for k in ("n","exposed","faces","edges","verts","ranks")},**{k:sum(r["special"][k] for r in R) for k in ("hole_i","hole_ij","multi_i","multi_ij","nonthrough","fake_tie","hole_charges","charged_holes")},rows=sum(len(r["rows"]) for r in R))),sort_keys=True))
