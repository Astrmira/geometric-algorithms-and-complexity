#!/usr/bin/env python3
"""Exact actual-score control, no floating or log arithmetic."""
from fractions import Fraction as F
from collections import defaultdict
from math import gcd, ceil
from itertools import combinations
import random
rng=random.Random(903204)
E2=[(j,k) for j in range(3) for k in range(3-j)]
def powL(L,t): return F(L)**t
def floorlog(L,r):
    assert r>0
    t=0
    if r>=1:
        while powL(L,t+1)<=r: t+=1
    else:
        while powL(L,t)>r: t-=1
    assert powL(L,t)<=r<powL(L,t+1)
    return t
def frame(e,d=2):
    j,k=e
    if k==0: return ((1,0),(0,-1))
    if j==0: return ((0,1),(-1,0))
    if j+k==d: return ((1,-1),(1,1))
    return ((1,0),(0,1))
def dot(a,b): return a[0]*b[0]+a[1]*b[1]
def diff(a,b): return (a[0]-b[0],a[1]-b[1])
def uv(p,w,n):
    de=w[0]*n[1]-w[1]*n[0]
    return F(p[0]*n[1]-p[1]*n[0],de),F(w[0]*p[1]-w[1]*p[0],de)
def normdir(e):
    a,b=e
    g=gcd(abs(a),abs(b));a//=g;b//=g
    if a<0 or (a==0 and b<0): a,b=-a,-b
    return (a,b)
def parorder(d,p):return -d[1]*p[0]+d[0]*p[1]
def intervals(ids,truth):
    blocks=[];cur=[]
    for i in ids:
        if i in truth: cur.append(i)
        elif cur: blocks.append(set(cur));cur=[]
    if cur: blocks.append(set(cur))
    return blocks
def test_rows():
    samples=[]
    # Equal or repeated coordinate layers, highly correlated and full grids.
    for L in (2,3,8,64):
        P=[(p,q) for p in range(-4,5) for q in range(-5,5)]
        samples.append((L,P))
        samples.append((L,[(p,q) for p in range(-8,9) for q in range(-10,11) if abs(q-p)<=1]))
        samples.append((L,[(p,-2*p+d) for p in range(-7,8) for d in (-1,0,1,2)]))
        samples.append((L,sorted(rng.sample([(p,q) for p in range(-9,10) for q in range(-9,10)],120))))
    return samples
def metrics(L,P):
    # Independent rational coefficients, signed/degenerate quadratic polynomials, actual SPD ellipses.
    for i in range(14):
        C={e:F(rng.choice([-7,-3,-2,0,1,2,5,7]))*powL(L,rng.randrange(-5,6)) for e in E2}
        yield C,i%2==0,0
    for i in range(10):
        cx,cy=(powL(L,t) for t in rng.choice(P))
        a,d,b=rng.choice([(3,2,1),(9,2,-3),(17,3,5),(1,1,0),(7,11,-7)])
        assert a*d>b*b
        x,y=(powL(L,t) for t in rng.choice(P))
        r=a*(x-cx)**2+2*b*(x-cx)*(y-cy)+d*(y-cy)**2
        if r==0:r=F(1)
        if i%3:r*=F(3,2) if i%2 else F(2,3)
        C={(2,0):F(a),(1,1):F(2*b),(0,2):F(d),(1,0):-2*a*cx-2*b*cy,(0,1):-2*b*cx-2*d*cy,(0,0):a*cx*cx+2*b*cx*cy+d*cy*cy-r}
        yield C,i%2==0,1
    # Coefficients forcing same-direction exact equality and cancellation on grid lines.
    for t in (-3,-1,0,2,4):
        yield {(2,0):F(1),(1,1):-2*powL(L,t),(0,2):powL(L,2*t)},True,2
        yield {(1,0):F(1),(0,1):-powL(L,t),(0,0):F(0)},False,2
def pieces(L,P,C,closed,d):
    C={e:c for e,c in C.items() if c}; E=sorted(C); m=len(E)
    scores=[sum((c*powL(L,dot(e,p)) for e,c in C.items()),F(0)) for p in P]
    true={i for i,z in enumerate(scores) if z<0 or (closed and z==0)}
    if not C:
        return true,[(true,None)] if true else [],0,0,0
    A=max(2,m-1); allpieces=[]; all_dom=set(); tie_union=set(); maxlines=0; tielines=0
    for e in E:
        B=[(diff(e,f),floorlog(L,F(A)*abs(C[f]/C[e]))+1) for f in E if f!=e]
        direct={i for i,p in enumerate(P) if all(dot(l,p)>=h for l,h in B)}
        exact={i for i,p in enumerate(P) if all(abs(C[e]*powL(L,dot(e,p)))>A*abs(C[f]*powL(L,dot(f,p))) for f in E if f!=e)}
        assert direct==exact
        assert not(all_dom&direct)
        all_dom|=direct
        assert direct<=true if C[e]<0 else not(direct&true)
        if C[e]>0:continue
        w,n=frame(e,d); uvp=[uv(p,w,n) for p in P]
        low=[];up=[];horizontal=[]
        for l,h in B:
            a,b=dot(l,w),dot(l,n)
            if b==0:horizontal.append((a,h))
            elif b>0:low.append((F(-a,b),F(h,b)))
            else:up.append((F(-a,b),F(h,b)))
        if d==2:assert not up
        union=set()
        for bot in low or [None]:
          for top in up or [None]:
            # Horizontal projection conditions define an interval, including
            # which of all lower and upper graph lines is extremal.
            horizontal_ok=[]
            for i,(u,v) in enumerate(uvp):
                if not all(a*u>=h for a,h in horizontal):continue
                if bot is not None and not all(bot[0]*u+bot[1]>=a*u+b for a,b in low):continue
                if top is not None and not all(top[0]*u+top[1]<=a*u+b for a,b in up):continue
                horizontal_ok.append(i)
            if horizontal_ok:
                U=[uvp[i][0] for i in horizontal_ok]
                assert set(horizontal_ok)=={i for i,(u,v) in enumerate(uvp) if min(U)<=u<=max(U)}
            ids={i for i in horizontal_ok if (bot is None or uvp[i][1]>=bot[0]*uvp[i][0]+bot[1]) and (top is None or uvp[i][1]<=top[0]*uvp[i][0]+top[1])}
            if ids:
                assert ids<=direct
                allpieces.append((ids,('dom',w,n,bot,top)))
                union|=ids
        assert union==direct
    # Every label where there is no dominant magnitude is in one of these
    # exact query-dependent line fibers; include only the true intervals.
    for e,f in combinations(E,2):
        D=diff(e,f);DN=normdir(D)
        groups=defaultdict(list)
        for i,p in enumerate(P):
            r=abs(C[e]/C[f])*powL(L,dot(D,p))
            if F(1,A)<=r<=A:
                groups[dot(DN,p)].append(i)
        # Every near band can meet boundedly many exact projection levels;
        # integer width bound is computed without logarithm.
        assert len(groups)<=floorlog(L,F(A*A))+1
        if L>A*A:assert len(groups)<=1
        maxlines=max(maxlines,len(groups));tielines+=len(groups)
        for k,ids in groups.items():
            # Exact equal projection: the band contains every stock label on line.
            assert set(ids)=={i for i,p in enumerate(P) if dot(DN,p)==k}
            tie_union.update(ids)
            ids.sort(key=lambda i:parorder(DN,P[i]))
            blocks=intervals(ids,true)
            assert len(blocks)<=2*m-1
            allpieces.extend((block,('line',DN,k)) for block in blocks)
    assert set(range(len(P)))<=all_dom|tie_union
    union=set().union(*(ids for ids,key in allpieces)) if allpieces else set()
    assert union==true
    return true,allpieces,tielines,maxlines,len(scores)
def make_ranknet(P,desc,r):
    if desc is None:return set(range(len(P)))
    if desc[0]=='line':
        _,d,k=desc
        N=set()
        groups=defaultdict(list)
        for i,p in enumerate(P):groups[dot(d,p)].append(i)
        for ids in groups.values():
            ids.sort(key=lambda i:parorder(d,P[i]))
            N.update(ids[r-1::r])
        return N
    _,w,n,bot,top=desc
    assert top is None # conic boundary domain
    slope=bot[0] if bot is not None else F(0)
    uvp=[uv(p,w,n) for p in P]
    ids=sorted(range(len(P)),key=lambda i:(uvp[i][0],i))
    if r<4:return set(ids)
    h=(r-1)//3
    N=set()
    for j in range(0,len(ids),h):
        block=ids[j:j+h]
        N.add(max(block,key=lambda i:uvp[i][1]-slope*uvp[i][0]))
    return N
def mixed_tests(L,P,d):
    for h in range(10):
        C={(j,k):F(rng.choice([-3,-1,0,1,2,7]))*powL(L,rng.randrange(-4,5)) for j in range(d+1) for k in range(d+1-j)}
        yield C,h%2==0
nb=nellipse=nforced=score=lines=maxline=maxpiece=heavy=0
mixed=mixscore=mixline=mixpiece=0
for L,P in test_rows():
    for C,closed,typ in metrics(L,P):
        T,ps,nl,ml,ns=pieces(L,P,C,closed,2)
        nb+=1;nellipse+=typ==1;nforced+=typ==2;score+=ns;lines+=nl;maxline=max(maxline,ml);maxpiece=max(maxpiece,len(ps))
        for r in (4,7,11):
            cache={};UN=set()
            for ids,key in ps:
                if key not in cache:cache[key]=make_ranknet(P,key,r)
                UN.update(cache[key])
                if len(ids)>=r:
                    assert ids&cache[key]
                    heavy+=1
            if len(T)>len(ps)*(r-1):assert T&UN
    for d in (3,4):
        for C,closed in mixed_tests(L,P,d):
            T,ps,nl,ml,ns=pieces(L,P,C,closed,d)
            mixed+=1;mixscore+=ns;mixline+=nl;mixpiece=max(mixpiece,len(ps))
print("exact physical conic tests",nb,"actual SPD ellipses",nellipse,"forced cancellation tests",nforced,"actual score signs",score)
print("actual near-tie line fibers",lines,"maximum near-compare fiber count",maxline,"maximum true pieces",maxpiece,"exact heavy 3-sided/line net tests",heavy)
print("exact degree3/4 mixed polynomial tests",mixed,"actual score signs",mixscore,"near-tie line fibers",mixline,"maximum true pieces",mixpiece)
# Independent lower: given n=r*k points on y=1 power line, one strict disk
# per consecutive block; real squared score witnesses exactly those blocks.
lower=0
for L in (2,64):
  for r,k in ((5,1),(8,3),(11,4)):
    P=[(powL(L,j),F(1)) for j in range(r*k)]
    for a in range(r):
      j=a*k;l=P[j][0];rr=P[j+k-1][0]
      cx=(l+rr)/2
      rad=(rr-l)/2+F(1,10)
      T={i for i,(x,y) in enumerate(P) if (x-cx)**2+(y-1)**2<rad**2}
      assert T==set(range(j,j+k));lower+=len(P)
print("exact disjoint heavy disk lower score checks",lower)
print("PASS directionally separated log-stock physical decomposition")
