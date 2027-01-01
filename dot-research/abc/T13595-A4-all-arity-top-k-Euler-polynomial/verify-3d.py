"""Independent 3D exact rational polyhedral arrangement and Euler-factor controls."""
from fractions import Fraction as F
from itertools import combinations,product
from collections import defaultdict
from math import comb,ceil
import random,json

def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def det(a,b,c):
    return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def cross2(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def value(p,L):return dot(p,L[:3])-L[3]
def solve3(A):
    D=det(*(a[:3] for a in A))
    if not D:return None
    return tuple(F(det(*(tuple(a[3] if i==j else a[i] for i in range(3)) for a in A)),D) for j in range(3))
def cut_polygon(P,L,positive):
    V=[value(p,L) for p in P];sg=1 if positive else -1
    R=[]
    for i,a in enumerate(P):
        j=(i+1)%len(P);b=P[j];x,y=V[i],V[j]
        if sg*x>=0:R.append(a)
        if x*y<0:
            t=x/(x-y);R.append(tuple(a[h]+t*(b[h]-a[h]) for h in range(3)))
    if len(R)<3:return None
    # May be a degenerate polygon along the clipping plane; retain only area.
    a=R[0]
    if not any(det(sub(b,a),sub(c,a),tuple(1 if j==h else 0 for j in range(3))) for b,c in combinations(R[1:],2) for h in range(3)):return None
    return R
def ordered_cut(P,L):
    h=next(i for i in range(3) if L[i])
    M={tuple(p[i] for i in range(3) if i!=h):p for p in P}
    A=sorted(M);assert len(A)==len(P)
    lo=[];hi=[]
    for x in A:
        while len(lo)>1 and cross2(lo[-2],lo[-1],x)<0:lo.pop()
        lo.append(x)
    for x in reversed(A):
        while len(hi)>1 and cross2(hi[-2],hi[-1],x)<0:hi.pop()
        hi.append(x)
    H=lo[:-1]+hi[:-1]
    assert len(set(H))==len(H)==len(A),(len(H),len(set(H)),len(A))
    return [M[x] for x in H]
def cut_cell(faces,L):
    pts=set(p for B in faces for p in B);V=[value(p,L) for p in pts]
    if min(V)>=0 or max(V)<=0:return [faces]
    pp=[];nn=[]
    for B in faces:
        for sg,Q in [(True,pp),(False,nn)]:
            R=cut_polygon(B,L,sg)
            if R:Q.append(R)
    NP={p for B in pp for p in B if value(p,L)==0};NN={p for B in nn for p in B if value(p,L)==0}
    assert NP==NN and len(NP)>=3
    C=ordered_cut(NP,L)
    pp.append(C);nn.append(C[::-1])
    return [pp,nn]
def makebox(bounds):
    faces=[]
    for i in range(3):
        a,b=[j for j in range(3) if j!=i]
        for t in range(2):
            P=[]
            for u,v in [(0,0),(1,0),(1,1),(0,1)]:
                q=[0]*3;q[i]=bounds[i][t];q[a]=bounds[a][u];q[b]=bounds[b][v];P.append(tuple(map(F,q)))
            faces.append(P)
    return faces
def generic(P):
    n=len(P)
    for I in combinations(range(n),4):
        a,b,c,d=[P[i] for i in I];D=det(sub(b,a)[:3],sub(c,a)[:3],sub(d,a)[:3])
        if not D:return False
        for j in range(I[-1]+1,n):
            Q=[sub(x,a) for x in (b,c,d,P[j])]
            z=sum((-1)**h*Q[h][3]*det(*(Q[i][:3] for i in range(4) if i!=h)) for h in range(4))
            if not z:return False
    return True
def geom(P):
    n=len(P);assert generic(P)
    L=[sub(P[j],P[i]) for i,j in combinations(range(n),2)]
    Vs=[x for a in combinations(L,3) if (x:=solve3(a)) is not None]
    M=ceil(max(abs(x) for v in Vs for x in v))+10
    # Integer, independently offset bounds: all actual incidence is checked below.
    bounds=[[-M-2*i-1,M+3*i+1] for i in range(3)]
    cells=[makebox(bounds)]
    for l in L:cells=[q for P0 in cells for q in cut_cell(P0,l)]
    vid={};eid={};fid={};vp=[];ep=[];fp=[];CV=[];CE=[];CF=[];vc=defaultdict(set);ec=defaultdict(set);fc=defaultdict(set);ranks=[]
    for cid,B in enumerate(cells):
        pts=set(p for S in B for p in S)
        s=tuple(sum(p[j] for p in pts)/len(pts) for j in range(3))
        vals=[p[3]-dot(p[:3],s) for p in P];assert len(set(vals))==n
        ranks.append(sorted(range(n),key=lambda i:vals[i]))
        vv=set();ee=set();ff=set()
        for face in B:
            vs=[]
            for p in face:
                if p not in vid:vid[p]=len(vp);vp.append(p)
                q=vid[p];vs.append(q);vv.add(q);vc[q].add(cid)
            assert len(vs)==len(set(vs))
            for a,b in zip(vs,vs[1:]+vs[:1]):
                e=tuple(sorted((a,b)))
                if e not in eid:eid[e]=len(ep);ep.append(e)
                q=eid[e];ee.add(q);ec[q].add(cid)
            f=tuple(sorted(vs))
            if f not in fid:fid[f]=len(fp);fp.append(f)
            q=fid[f];ff.add(q);fc[q].add(cid)
        assert len(vv)-len(ee)+len(ff)==2
        CV.append(vv);CE.append(ee);CF.append(ff)
    assert len(vp)-len(ep)+len(fp)-len(cells)==1
    adj=defaultdict(set);BD=set()
    for f,vs in enumerate(fp):
        bd=any(all(vp[v][h]==t for v in vs) for h in range(3) for t in bounds[h])
        cs=fc[f];assert len(cs)==(1 if bd else 2),(n,f,len(cs),bd)
        if len(cs)==2:
            a,b=cs;adj[a].add(b);adj[b].add(a)
        else:BD|=cs
    t=2
    def dv(t):return (1,t,t*t)
    while len({dot(p,dv(t)) for p in vp})!=len(vp) or any(dot(l[:3],dv(t))==0 for l in L):t+=1
    vdir=dv(t)
    def obs(ids):
        vv=set();ee=set();ff=set()
        for c in ids:vv|=CV[c];ee|=CE[c];ff|=CF[c]
        ch=len(vv)-len(ee)+len(ff)-len(ids)
        par={v:v for v in vv}
        def root(x):
            while par[x]!=x:par[x]=par[par[x]];x=par[x]
            return x
        for e in ee:
            a,b=ep[e];par[root(a)]=root(b)
        co=len({root(v) for v in vv})
        notsel=set(range(len(cells)))-set(ids);HS=[]
        while notsel:
            z=notsel.pop();C={z};Q=[z]
            for a in Q:
                new=notsel&adj[a];notsel-=new;C|=new;Q+=sorted(new)
            if C&BD:continue
            q=max((v for c in C for v in CV[c]),key=lambda v:dot(vp[v],vdir))
            HS.append((C,q))
        b1=co+len(HS)-ch;assert b1>=0
        return ch,HS,co,b1
    # Verify full local incidence formula on every stratum, including generic
    # box-boundary strata, against the actual incident full cells.
    strata=[]
    for dim,Q,ic in ((0,[(i,) for i in range(len(vp))],vc),(1,ep,ec),(2,fp,fc)):
        for i,vs in enumerate(Q):
            R=tuple(sum(vp[v][j] for v in vs)/len(vs) for j in range(3))
            vals=[p[3]-dot(p[:3],R) for p in P]
            strata.append((dim,i,vals,ic[i]))
    allrows=[];localchecks=0
    C=lambda a,b:comb(a,b) if 0<=b<=a else 0
    for k in range(1,n+1):
        top=[sum(1<<i for i in r[:k]) for r in ranks];S=defaultdict(list)
        for c,M0 in enumerate(top):
            M=M0
            while M:S[M].append(c);M=(M-1)&M0
        cache={};X=[1]+[0]*k;data={};holes_m=[0]*(k+1);sets=[0]*(k+1);mid_m=[0]*(k+1)
        for M,ids in S.items():
            q=tuple(ids)
            if q not in cache:cache[q]=obs(ids)
            data[M]=cache[q];ch,HS,co,b1=data[M]
            m=M.bit_count();X[m]+=ch;holes_m[m]+=len(HS);sets[m]+=1;mid_m[m]+=b1
        # Independent local Euler formula, no polygon union subcomplex
        # computation on this side of the check.
        loc=[-len(cells)*C(k,m) for m in range(k+1)]
        for dim,si,vals,sc in strata:
            thresh=sorted(vals)[k-1]
            low={i for i,val in enumerate(vals) if val<thresh};tied={i for i,val in enumerate(vals) if val==thresh}
            b=len(low);r=len(tied);a=k-b
            expected={sum(1<<i for i in low|set(J)) for J in combinations(tied,a)}
            actual={top[c] for c in sc}
            assert actual==expected,(n,k,dim,si,b,r,a,expected,actual)
            for m in range(k+1):loc[m]+=(-1)**dim*sum(C(r,i)*C(b,m-i) for i in range(min(a,m)+1))
            localchecks+=1
        assert loc==X,(n,k,X,loc)
        T=len(set(top));assert X[k]==T
        if k>=3:
            p=k-3;Q=[]
            for i in range(4):Q.append(X[i]-sum(Q[j]*C(p,i-j) for j in range(i)))
            assert X==[sum(Q[j]*C(p,m-j) for j in range(4)) for m in range(k+1)]
            assert Q[0]==1 and Q[-1]==T
        else:Q=X
        single={i:data.get(1<<i,(0,[]))[1] for i in range(n)};chg=defaultdict(set)
        for M,(_,HS,_,_) in data.items():
            for H,v in HS:
                opts=[(i,h) for i in range(n) if M>>i&1 for h,(G,w) in enumerate(single[i]) if w==v and G<=H]
                assert opts
                chg[min(opts)].add(M)
        for m in range(1,k+1):assert holes_m[m]<=C(k-1,m-1)*holes_m[1]
        for (i,h),MS in chg.items():
            H,v=single[i][h];q=vp[v]
            K=[-value(q,l)/dot(vdir,l[:3]) for l in L]
            eps=min([F(1)]+[x for x in K if x>0])/2
            s=tuple(x+eps*y for x,y in zip(q,vdir))
            vals=[p[3]-dot(p[:3],s) for p in P];assert len(set(vals))==n
            rr=sum(1<<i for i in sorted(range(n),key=lambda i:vals[i])[:k])
            assert all(M&rr==M for M in MS)
            for m in range(1,k+1):assert sum(M.bit_count()==m for M in MS)<=C(k-1,m-1)
        allrows.append(dict(k=k,X=X,Q=Q,T=T,sets=sets,holes=holes_m,mid=mid_m,charged_holes=len(chg),unique_regions=len(cache),pair01=(None if 3 not in data else [data[3][0],len(data[3][1]),data[3][2],data[3][3]])))
    return dict(n=n,cells=len(cells),faces=len(fp),edges=len(ep),verts=len(vp),localchecks=localchecks,rows=allrows)
rng=random.Random(11923)
stocks=[]
for mode in range(3):
    for n in (5,6,7):
        while True:
            P=[]
            for i in range(n):
                x,y,z=(rng.randrange(-30,31) for _ in range(3))
                w=x*x+y*y+z*z if mode==0 else (-x*x-y*y-z*z if mode==1 else rng.randrange(-600,601))
                P.append((x,y,z,w))
            if generic(P):break
        stocks.append(P)
for base in [[(0,0,0,0),(10,0,0,-10),(0,12,0,-10),(0,0,14,-10),(-11,-13,-15,-10),(7,9,8,900),(18,3,-9,1100)],
             [(0,0,0,0),(1,2,2,2),(10,0,0,-10),(0,12,0,-10),(0,0,14,-10),(-11,-13,-15,-10),(7,9,8,900),(18,3,-9,1100)]]:
    while True:
        Q=[tuple(100*x+rng.randrange(-2,3) for x in p) for p in base]
        if generic(Q):break
    stocks.append(Q)
# Actual squared Euclidean scores: all labels exposed at own site.
base=[(0,0,4),(0,0,-4),(1,0,0),(0,1,0),(-1,-1,0)]
lift=lambda P:[tuple(p)+(dot(p,p),) for p in P]
assert generic(lift(base));stocks.append(lift(base))
while True:
    extra=[tuple(rng.randrange(120,300)*(1 if rng.randrange(2) else -1) for _ in range(3)) for _ in range(2)]
    Q=lift(base+extra)
    if generic(Q):break
stocks.append(Q)
R=[geom(P) for P in stocks]
assert R[-2]["rows"][3]["pair01"]==[0,0,1,1]
assert R[-1]["rows"][3]["pair01"][-1]>=1
assert sum(q["holes"][1] for r in R for q in r["rows"])>0
assert sum(q["holes"][2] for r in R for q in r["rows"] if q["k"]>=2)>0
print(json.dumps(dict(stocks=R,totals=dict(stocks=len(R),levels=sum(len(r["rows"]) for r in R),sets=sum(sum(q["sets"]) for r in R for q in r["rows"]),holes=sum(sum(q["holes"]) for r in R for q in r["rows"]),mid=sum(sum(q["mid"]) for r in R for q in r["rows"]),charged_holes=sum(q["charged_holes"] for r in R for q in r["rows"]),**{k:sum(r[k] for r in R) for k in ("n","cells","faces","edges","verts","localchecks")})),sort_keys=True))
