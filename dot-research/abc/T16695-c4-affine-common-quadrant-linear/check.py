from fractions import Fraction as F
from itertools import product, combinations
import random,json
rng=random.Random(90125)
stats={"physical_pairs":0,"coordinate_orders":0,"strict_private_sites":0,"safe_private_sites":0,"both_private_lists":0,"three_run_safe_lists":0,"second_derivative_contrasts":0,"word_tests":0,"splicing_tests":0,"charged_gaps":0}

def ellipse_value(e,x,y):
    h,t,a,b=e
    return ((x-h)/a)**2+((y-t)/b)**2-1
def make(a,b,delta,rr):
    u=2*rr/(1+rr*rr); v=(1-rr*rr)/(1+rr*rr)
    assert u*u+v*v==1
    h=-a*u;t=-b*v+delta
    assert h<=0 and t<0 and ellipse_value((h,t,a,b),0,0)<0
    return h,t,a,b

def right_extent(e):
    h,t,a,b=e
    l=F(0);u=h+a
    assert ellipse_value(e,l,0)<0 and ellipse_value(e,u,0)>=0
    for _ in range(75):
        x=(l+u)/2
        if ellipse_value(e,x,0)<0:l=x
        else:u=x
    return l

def upper(e,x):
    if ellipse_value(e,x,0)>=0:return (F(0),F(0))
    l=F(0);u=e[1]+e[3]
    assert u>0 and ellipse_value(e,x,u)>=0
    for _ in range(75):
        y=(l+u)/2
        if ellipse_value(e,x,y)<0:l=y
        else:u=y
    return l,u

def compressed(w):
    out=[]
    for a in w:
        if not out or out[-1]!=a:out.append(a)
    return out

# Rational axes on exact affine laws, including both fixed-axis slopes
# and the full range of inner slopes with both axes growing/shrinking.
def check_order(X,Y):
    K=[e[3]/e[2]**2 for e in (X,Y)]
    M=max(K)/min(K)
    assert 2/M<=F(1,8)**2
    assert M*M*(1-F(7,8)**2)**3>1
    stats["second_derivative_contrasts"]+=1
    ext=[right_extent(e) for e in (X,Y)]
    maxx=max(ext);minx=min(ext)
    xs={F(0),*ext}
    for bnd in (maxx,minx):xs.update(bnd*F(j,24) for j in range(25))
    xs.update(minx/F(2**j) for j in range(1,12))
    safe=[]
    for x in sorted(xs):
        h0=upper(X,x);h1=upper(Y,x)
        if h0[0]>h1[1]:lab=0; y=(h0[0]+h1[1])/2
        elif h1[0]>h0[1]:lab=1;y=(h1[0]+h0[1])/2
        else:continue
        e=(X,Y)[lab];f=(Y,X)[lab]
        assert y>0 and ellipse_value(e,x,y)<0 and ellipse_value(f,x,y)>0
        stats["strict_private_sites"]+=1
        h,t,a,b=e
        if 0<=x-h<=F(3,4)*a:
            safe.append(lab);stats["safe_private_sites"]+=1
    if len(set(safe))==2:stats["both_private_lists"]+=1
    cs=compressed(safe)
    assert len(cs)<=3
    if len(cs)==3:stats["three_run_safe_lists"]+=1
    stats["coordinate_orders"]+=1

def swap(e):
    h,t,a,b=e
    return t,h,b,a

for p,q in ((1,-1),(3,-1),(1,-3),(3,1),(-1,-3),(1,0),(0,-1)):
    lam=F(p+q,p-q)
    assert -3<lam<3
    for rep in range(12):
        z=F(160+rng.randrange(1,13))
        a,b=z**p,z**q
        mn=min(b,F(1))
        d1=mn*F(1+rng.randrange(8),50)
        d2=mn*F(1+rng.randrange(8),50)
        E=make(a,b,d1,F(rng.randrange(0,12),25))
        G=make(F(1),F(1),d2,F(rng.randrange(0,12),25))
        check_order(E,G)
        check_order(swap(E),swap(G))
        stats["physical_pairs"]+=1

# Deliberate two-crossing examples: three safe private runs are possible.
# Wider E has small slope v at origin; F initially flat and more curved.
for z in (16,20,30,50,80):
    z=F(z);a=z;b=1/z
    r=F(1,3) # u=3/5, v_norm=4/5
    v=F(3,4)*b/a
    dE=b/8;dF=dE-v*v/8
    E=make(a,b,dE,r);G=make(F(1),F(1),dF,F(0))
    w=[]
    for x in (F(0),v,3*v):
        e,f=upper(E,x),upper(G,x)
        if e[0]>f[1]:lab=0;y=(e[0]+f[1])/2
        else:
            assert f[0]>e[1]
            lab=1;y=(f[0]+e[1])/2
        P=(E,G)[lab];Q=(G,E)[lab]
        assert ellipse_value(P,x,y)<0 and ellipse_value(Q,x,y)>0
        assert 0<=x-P[0]<=F(3,4)*P[2]
        w.append(lab)
        stats["strict_private_sites"]+=1;stats["safe_private_sites"]+=1
    assert w==[0,1,0]
    stats["three_run_safe_lists"]+=1;stats["both_private_lists"]+=1

def groups4():
    # all set partitions of 4 alphabet labels in restricted-growth form
    def rec(z):
        if len(z)==4:yield z;return
        for a in range(max(z,default=-1)+2):
            yield from rec(z+(a,))
    return list(rec((0,)))
parts=groups4()
def check_word(w,part):
    w=compressed(w)
    # Verify every cross-group pair forbids ABAB orientation.
    for a,b in combinations(set(w),2):
        if part[a]!=part[b] and len(compressed(c for c in w if c in (a,b)))>=4:
            return
    proj=0;charged=set()
    for g in set(part):
        ids=[i for i,a in enumerate(w) if part[a]==g]
        seq=[w[i] for i in ids]
        proj+=len(compressed(seq))
        for a,b in zip(ids,ids[1:]):
            if w[a]!=w[b]:continue
            assert b>a+1
            ext=w[a+1]
            assert part[ext]!=g
            assert w.index(ext)==a+1 and max(i for i,c in enumerate(w) if c==ext)<b
            assert ext not in charged
            charged.add(ext)
    assert len(w)-proj==len(charged)
    assert len(w)<=proj+len(set(w))
    stats["splicing_tests"]+=1;stats["charged_gaps"]+=len(charged)

# Exact finite word controls, no assumed DS3 condition for splicing itself.
for m in range(1,8):
    for w in product(range(4),repeat=m):
        if any(a==b for a,b in zip(w,w[1:])):continue
        stats["word_tests"]+=1
        for part in parts:
            check_word(w,part)
for _ in range(1000):
    w=[rng.randrange(4) for _ in range(rng.randrange(8,50))]
    stats["word_tests"]+=1
    check_word(w,rng.choice(parts))
print(json.dumps(stats,sort_keys=True))
