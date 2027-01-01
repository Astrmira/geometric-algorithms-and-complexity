#!/usr/bin/env python3
"""Exact independent physical LP price transfer controls; Python stdlib only.
EGSW28 coordinates/normal/tangent inventory and dual A from repository main
experiments/verify_egsw28_all_m.py, credit original EGSW configuration.
The actual new median, variant, price pair and physical verification are below.
"""
from fractions import Fraction as Q
from itertools import combinations
from math import gcd,lcm
import json
RAW=[[-43541078421308,73755248213092],[-5968358377008,23899163415198],[-5968475847095,23898762358671],[-5968096105183,23900058846718],[-65455933408249,3234461616877],[-65455275321073,3234009382199],[-65455134472388,3233912600158],[-5688953286781,24862766121693],[-5689281680236,24861599126288],[-5689543505350,24860668702641],[126911682523964,-136385416994996],[126911706262116,-136385445365977],[126911817559414,-136385578384303],[123542157536189,-132394276422612],[123540861150661,-132392749470942],[123542030042455,-132394126253617],[-29741226526550,-14067115485000],[-29741309229663,-14065846231360],[-29741210829441,-14067356335637],[-29534668687474,-16333863678967],[-29534887171270,-16332037303774],[-29534610561068,-16334349567602],[-59168471584685,140738966607051],[-59168144055706,140737946295714],[-59168661005917,140739556636561],[-11356070835532,32692337730257],[-11355893082812,32692115314032],[-11356540064489,32692924859856]]
NORMAL=[[5,1],[338,-99],[47,-14],[239,-70],[5,7],[703,1023],[235,342],[629,-177],[2349,-661],[48178449,-13558976],[6969,5831],[9045,7568],[1433,1199],[2053,1743],[32,27],[2755,2339],[491,32],[307,20],[399,26],[861,103],[209,25],[1187,142],[3056,981],[595,191],[1003,322],[1235,987],[2221,1775],[4,3]]
HEADS=[[21],[4,12],[0,12],[4,12],[2,14],[9,14],[7,14],[5,12],[5,12],[4,12],[17,27],[17,27],[17,26],[17,27],[0,17],[17,27],[7,22],[7,22],[7,23],[7,23],[7,23],[7,23],[2,18],[2],[2,17],[11,21],[11,21],[14,21]]
A_DUAL=[0,2,0,0,0,0,2,2,3,2,3,2,1,0,0,0,2,0,0,0,0,0,0,0,3,1,0,2,1,1,0,2,0,0,2,2,0,2,0,0,2,1,1,1,0,1,3,0,1,2,2,1,0,6]
SMALL=json.loads(r'''[{"n":6,"k":3,"iteration":1,"P":[[19,1,360],[-2,-8,65],[5,0,30],[-5,18,352],[-2,4,19],[-20,-4,421]],"caps":[["77806363/8763698","55896227/4633410","1586373493/8850223"],["462583559/8381103","-1707740928/3857465","-1750081994/7115071"],["202431641/9581472","336341321/9827895","-470254222/6217221"],["383294282/6944621","-2343337237/5293179","-1256330962/5107841"],["-76973667/4945618","84764377/9170518","171202210/1587873"],["23512328/2648133","39218591/3251170","1732398237/9664697"],["-47837813/2753625","93801214/8664119","1114354005/9535984"]],"primal":["1/3","1/3","1/3","2/3","0","1/3"],"dual":["1","1","0","0","0","0","0"],"W":"2"},{"n":7,"k":3,"iteration":302,"P":[[12,16,9],[-1,1,-5],[8,4,19],[19,-12,19],[11,9,-9],[-14,-15,17],[14,2,-17]],"caps":[["31979657/9651334","-19349473/9987283","-95019488/6842055"],["228163329/5353888","-327219284/9089447","-1003404598/6049847"],["-11862411/7117067","97908083/7530814","-152782243/7767728"],["-122221635/6837193","13540953/2642183","1058675243/7481273"],["-5519263/8977745","-13646574/4889015","-27727311/9858139"],["-7858801/9638792","-5521861/9840511","8751843/8002801"],["52331579/7019152","5550807/3684370","-347868736/3326627"],["-60506879/3385172","26894144/5248069","1020626517/7213208"],["-164006516/9175701","25461334/4967979","930565261/6577017"]],"primal":["1/4","1/2","1/4","1/4","1/4","0","1/4"],"dual":["1/2","1/4","1/4","1/4","0","0","0","0","1/2"],"W":"7/4"}]''')
def add(p,q):return tuple(a+b for a,b in zip(p,q))
def sub(p,q):return tuple(a-b for a,b in zip(p,q))
def sc(p,s):return tuple(a*s for a in p)
def dot(p,q):return sum(a*b for a,b in zip(p,q))
def norm(p):return dot(p,p)
def bit(i):return 1<<i
def has(mask,i):return bool(mask&bit(i))
def fstr(x):return str(Q(x))
def residual(p,C):
    a,b,c=C
    return p[0]-a*p[1]-dot(b,p[2:])-c
def capmask(P,C):
    rr=[residual(p,C)for p in P]
    assert all(rr)
    return sum(bit(i) for i,r in enumerate(rr)if r<0)
def row(p):
    d=lcm(*(Q(x).denominator for x in p))
    a=tuple(int(Q(x)*d)for x in p)
    return a,d,norm(a)
def margin(u,v):
    a,d,N=u
    b,f,M=v
    return 2*d*dot(a,b)-N*f
def cap(a,b,c):return Q(a),tuple(map(Q,b)),Q(c)
def check(P,C,x,y,name):
    n=len(P);m=len(C);d=len(P[0]);P=[tuple(map(Q,p))for p in P]
    assert d>=2 and n>=3 and len(set(P))==n
    assert all(len(p)==d for p in P)
    assert all(len(H[1])==d-2 for H in C)
    x=list(map(Q,x));y=list(map(Q,y))
    W=sum(x)
    assert W==sum(y) and W>=1 and min(x+y)>=0
    allp=(1<<n)-1
    masks=[capmask(P,H)for H in C]
    assert all(M!=allp for M in masks)
    for M in masks:assert sum(x[i]for i in range(n)if not has(M,i))>=1
    for i in range(n):assert sum(y[j]for j,M in enumerate(masks)if not has(M,i))<=1
    for i,j in combinations(range(n),2):assert any(has(M,i) and has(M,j)for M in masks)
    # Brute abstract K for modest systems (EGSW28 only up to 3).
    abs_cover=[sum(bit(j)for j,M in enumerate(masks)if not has(M,i))for i in range(n)]
    abstractK=None
    for k in range(1,n+1 if n<=12 else 4):
        if any((lambda ids: __import__('functools').reduce(int.__or__,(abs_cover[i]for i in ids),0))(ids)==(1<<m)-1 for ids in combinations(range(n),k)):
            abstractK=k;break
    nu=[v/W for v in y];theta=1-1/W;h=min(theta,Q(1,2))
    intervals=[(min(C[j][0]for j,M in enumerate(masks)if has(M,i)),max(C[j][0]for j,M in enumerate(masks)if has(M,i)))for i in range(n)]
    lo=max(a for a,b in intervals);hi=min(b for a,b in intervals);assert lo<=hi
    # Discrete weighted median, clamp to interval.
    vals=sorted(set(H[0]for H in C))
    med=next(a for a in vals if sum(nu[j]for j,H in enumerate(C)if H[0]<=a)>=Q(1,2))
    t=min(hi,max(lo,med))
    left=sum(nu[j]for j,H in enumerate(C)if H[0]<t)
    right=sum(nu[j]for j,H in enumerate(C)if H[0]>t)
    tie=1-left-right
    assert left+tie>=h and right+tie>=h
    split=max(Q(0),h-left)
    assert split<=tie and left+split<=1-h
    todo=split;variants=[];muv=[];vm=[];orig=[];partial=0
    Xmax=max(abs(p[1])for p in P)
    for j,(a,b,c)in enumerate(C):
        eps=min(Q(1,4),min(abs(residual(p,C[j]))for p in P)/(4*(1+Xmax)))
        if a!=t:eps=min(eps,abs(a-t)/2)
        assert eps>0
        Cneg=(a-eps,b,c);Cpos=(a+eps,b,c)
        assert capmask(P,Cneg)==capmask(P,Cpos)==masks[j]
        if a==t:
            mass=min(nu[j],todo);todo-=mass
            partial+=int(0<mass<nu[j])
        else:mass=nu[j]
        variants.extend([(a-eps-t,b,c),(a+eps-t,b,c)])
        muv.extend([mass,nu[j]-mass]);vm.extend([masks[j]]*2);orig.extend([j]*2)
    assert todo==0 and sum(muv)==1
    # Every original cap weight recovered and every p has both physical probe signs.
    for j in range(m):assert sum(muv[k]for k in range(2*m)if orig[k]==j)==nu[j]
    for i in range(n):
        assert all(any(has(M,i)and sign*H[0]>0 for H,M in zip(variants,vm))for sign in(-1,1))
    side=[sum(v for H,v in zip(variants,muv)if sign*H[0]>0)for sign in(-1,1)]
    assert min(side)>=h and sum(side)==1
    if W>=2:assert side==[Q(1,2)]*2
    P=[(p[0]-t*p[1],*p[1:])for p in P]
    for H,M in zip(variants,vm):assert capmask(P,H)==M
    # M stretch chosen using L1 upper on Euclidean transverse norm.
    B=max(sum(map(abs,H[1]))for H in variants)
    stretch=1+8*(1+B)/min(abs(H[0])for H in variants)
    bound=max(Q(1),max(abs(p[0])+sum(map(abs,p[1:]))for p in P),max(abs(H[2])for H in variants))
    eta=1/(32*(1+bound))
    U=[]
    for p in P:
        v=(1+eta*p[0],eta*p[1]/stretch,*(eta*z for z in p[2:]))
        U.append(sc(v,1/norm(v)))
    T=[];Tmask=[];Tsign=[];Tnu=[];lookup={}
    for H,M,v in zip(variants,vm,muv):
        a,b,c=H;u=sc((Q(1),-stretch*a,*(-z for z in b)),1/(2*(1+eta*c)))
        s=1 if a>0 else -1
        if u in lookup:
            j=lookup[u];assert Tmask[j]==M and Tsign[j]==s
            Tnu[j]+=v
        else:
            lookup[u]=len(T);T.append(u);Tmask.append(M);Tsign.append(s);Tnu.append(v)
    assert len(set(U+T))==len(U+T)
    assert sum(Tnu)==1
    Z=U+T;rows=list(map(row,Z));N=len(Z);allz=(1<<N)-1
    shortest=[min((j for j,s in enumerate(Tsign)if s==sign),key=lambda j:norm(T[j])) for sign in(-1,1)]
    shortset={n+j for j in shortest}
    covers=[];stats=dict(UU=0,UT=0,TU=0,TT=0,opposite=0,shortest=0,pairs=0,hyperbolic=0)
    minpos=None
    for i,u in enumerate(rows):
        M=0
        for j,v in enumerate(rows):
            q=margin(u,v)
            if q>0:
                M|=bit(j)
                # Exact ratio Euclidean margin / squared norm product.
                pnum=q*v[1];pden=u[2]*v[2]
                if minpos is None or pnum*minpos[1]<minpos[0]*pden:minpos=(pnum,pden)
            if i<n and j<n:
                assert q>0;stats["UU"]+=1
            elif i<n:
                assert (q<0 if has(Tmask[j-n],i)else q>0);stats["UT"]+=1
            elif j<n:
                assert q<0;stats["TU"]+=1
            else:
                stats["TT"]+=1
                if Tsign[i-n]!=Tsign[j-n]:
                    assert q<0;stats["opposite"]+=1
                elif i in shortset:
                    assert q>0;stats["shortest"]+=1
        covers.append(M)
    for i,j in combinations(range(N),2):
        assert covers[i]|covers[j]!=allz;stats["pairs"]+=1
    assert covers[0]|covers[n+shortest[0]]|covers[n+shortest[1]]==allz
    # Verify both actual primal upper bounds (not assuming stronger K argument).
    xp=x+[Q(0)]*len(T);xq=[z/W for z in x]+[Q(0)]*len(T)
    for j in shortest:xq[n+j]=1-1/W
    for xx in (xp,xq):
        pos=[(i,z)for i,z in enumerate(xx)if z]
        assert all(sum(z for i,z in pos if has(covers[i],j))>=1 for j in range(N))
    wp=min(sum(xp),sum(xq));g=min(W,Q(2));z=1-g/W
    yy=[z]+[Q(0)]*(n-1)+[g*q for q in Tnu]
    assert sum(yy)==wp
    pos=[(j,v)for j,v in enumerate(yy)if v]
    assert all(sum(v for j,v in pos if has(covers[i],j))<=1 for i in range(N))
    # All ordered relations also preserved in hyperbolic small-ball comparison.
    assert minpos
    maxnorm=max(Q(r[2],r[1]**2)for r in rows)
    s=min(Q(1,2),1/(1+maxnorm),Q(*minpos)/2)
    assert s>0 and all(s*s*Q(r[2],r[1]**2)<1 for r in rows)
    ss=s*s
    for i,u in enumerate(rows):
        for j,v in enumerate(rows):
            hyper=margin(u,v)*v[1]*ss.denominator>ss.numerator*u[2]*v[2]
            assert hyper==has(covers[i],j);stats["hyperbolic"]+=1
    import hashlib
    digest=hashlib.sha256(repr(Z).encode()).hexdigest()
    return dict(name=name,d=d,support=n,inputCaps=m,variants=len(T),sites=N,abstractK=abstractK,physicalK=3,W=fstr(W),price=fstr(wp),lo=fstr(lo),hi=fstr(hi),median=fstr(med),clamped=fstr(t),tie=fstr(tie),split=fstr(split),partial=partial,side=list(map(fstr,side)),dualExtra=fstr(z),shortest=shortest,checks=stats,digest=digest)
def eginput():
    P=[(Q(x+42000000000000),Q(y))for x,y in RAW]
    arcs=[(i,j)for i,Z in enumerate(HEADS)for j in Z]
    critical={tuple(sorted(e)):k for k,e in enumerate(arcs)}
    C=[];dual=[]
    for i,j in combinations(range(28),2):
        p,q=P[i],P[j]
        if (i,j)in critical:
            k=critical[i,j];h,l=arcs[k];p=P[h];v=NORMAL[h]
            s=norm(sub(P[l],p))/(2*dot(v,sub(P[l],p)))
            c=add(p,sc(v,s));r=norm(sub(p,c));ds=[norm(sub(v,c))-r for v in P]
            assert sum(x==0 for x in ds)==2 and sum(x<0 for x in ds)==5
            r+=min(x for x in ds if x>0)/2
            dual.append(Q(A_DUAL[k],42))
        else:
            o=sc(add(p,q),Q(1,2));a,b=sub(q,p);v=(-b,a)
            L=[(norm(sub(z,o))-norm(sub(p,o)),2*dot(v,sub(z,p)))for z in P]
            vals=sorted(set(a/b for a,b in L if b))
            probes=[vals[0]-1]+[(a+b)/2 for a,b in zip(vals,vals[1:])]+[vals[-1]+1]if vals else[Q(0)]
            for u in probes:
                ds=[a-b*u for a,b in L]
                if sum(x<=0 for x in ds)<=6:
                    c=add(o,sc(v,u));r=norm(sub(p,c))+min(x for x in ds if x>0)/2
                    break
            else:raise AssertionError("no small disk")
            dual.append(Q(0))
        C.append(cap(2*c[0],[2*c[1]],r-norm(c)))
    Z=[(norm(p),*p)for p in P]
    assert max(capmask(Z,H).bit_count()for H in C)==7
    return Z,C,[Q(1,21)]*28,dual
def cap_tetra():
    # Coordinates (z,x,y); exact 6 pair traces, all initially positive x slopes
    P=[(0,0,0),(0,4,0),(0,0,4),(-1,1,1)]
    C=[cap(0,[-2],Q(1,2)),cap(-2,[0],Q(1,2)),cap(2,[2],-7),
       cap(Q(-1,2),[Q(-1,2)],Q(1,2)),cap(Q(1,2),[Q(-1,2)],Q(-1,2)),
       cap(0,[Q(1,2)],Q(-1,2))]
    assert set(capmask(P,H).bit_count()for H in C)=={2}
    # Make slopes all positive by common affine shear.
    P=[(p[0]+3*p[1],p[1],p[2])for p in P];C=[(a+3,b,c)for a,b,c in C]
    return P,C,[Q(1,2)]*4,[Q(1,3)]*6
def concave(n,d,alltied=False):
    # Parabolic concave stock: all singleton complements; abstract K=W=n;
    # alltied in d>=3 uses x=0 and y=i so every x-slope is identical.
    if alltied:
        P=[(-i*i,0,i,*([0]*(d-3)))for i in range(n)]
        C=[cap(0,[-2*i,*([0]*(d-3))],Q(i*i)-Q(1,2))for i in range(n)]
    else:
        P=[(-i*i,i,*([0]*(d-2)))for i in range(n)]
        C=[cap(-2*i,[0]*(d-2),Q(i*i)-Q(1,2))for i in range(n)]
    assert all(capmask(P,H)==((1<<n)-1)^bit(j)for j,H in enumerate(C))
    return P,C,[Q(1)]*n,[Q(1)]*n
def run():
    banks=[]
    for name,inp in [("tetra with common singleton interval",cap_tetra()),("all-tied singleton-complements (partial dual atom split)",concave(3,3,True)),("2D singleton-complements",concave(5,2)),("5D singleton-complements",concave(7,5))]:
        banks.append(check(*inp,name))
    for obj in SMALL:
        P=[(p[2],p[0],p[1])for p in obj["P"]]
        C=[cap(a,[b],c)for a,b,c in obj["caps"]]
        banks.append(check(P,C,obj["primal"],obj["dual"],"independent rational random n="+str(obj["n"])))
    banks.append(check(*eginput(),"EGSW28 m=1 arbitrary pair disk inputs; no old probe rows"))
    stats={k:sum(B["checks"][k]for B in banks)for k in banks[0]["checks"]}
    assert any(B["W"]=="2"for B in banks)
    assert any(Q(B["W"])<Q(3,2)for B in banks)
    assert any(Q(B["W"])>2 for B in banks)
    assert any(B["partial"]for B in banks)
    return dict(banks=banks,totals=stats)
if __name__=="__main__":print(json.dumps(run(),sort_keys=True,indent=2))
