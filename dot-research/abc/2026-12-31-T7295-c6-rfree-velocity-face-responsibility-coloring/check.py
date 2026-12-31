#!/usr/bin/env python3
# Exact rational one-step cluster substitution and two-level sphere control.
from itertools import combinations
from fractions import Fraction as F
from math import gcd,lcm
import random,json

def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(a,b):return tuple(a*x for x in b)
def sub(a,b):return add(a,mul(-1,b))
def det(A):
    # fraction-free exact integer determinant
    A=[list(r) for r in A];n=len(A);s=1;den=1
    for k in range(n-1):
        t=next((i for i in range(k,n) if A[i][k]),None)
        if t is None:return 0
        if t!=k:A[t],A[k]=A[k],A[t];s=-s
        a=A[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                z=A[i][j]*a-A[i][k]*A[k][j]
                assert z%den==0
                A[i][j]=z//den
        den=a
    return s*A[-1][-1]

def integerrow(r):
    d=lcm(*(F(x).denominator for x in r))
    R=tuple(int(d*x) for x in r);g=gcd(*R) or 1
    return tuple(x//g for x in R)

def cofactor(R):
    m=len(R[0])
    return tuple((-1)**i*det([r[:i]+r[i+1:] for r in R]) for i in range(m))

def facets(P,d):
    R=[integerrow((F(1),)+tuple(p)) for p in P]
    n=len(P);res={};powers=0
    if n<=d:return res,0
    assert any(det([R[i] for i in J]) for J in combinations(range(n),d+1))
    for I in combinations(range(n),d):
        c=cofactor([R[i] for i in I])
        if not any(c):continue
        s=[dot(c,r) for r in R];powers+=n-d
        if min(s)<0<max(s):continue
        if max(s)==0:c=mul(-1,c);s=mul(-1,s)
        if max(s)<=0:continue
        J=tuple(i for i,x in enumerate(s) if x==0)
        res[J]=mul(-1,c[1:]) # outward normal
    return res,powers

def sphere(z):
    z=tuple(map(F,z));h=dot(z,z);return tuple(2*x/(1+h) for x in z)+(F(1-h,1+h),)
def house(p):
    e=(F(0),F(0),F(0),F(1)); v=sub(e,p); h=dot(v,v)
    if not h:return tuple(tuple(F(i==j) for j in range(4)) for i in range(4))
    H=tuple(tuple(F(i==j)-2*v[i]*v[j]/h for j in range(4)) for i in range(4))
    assert all(dot(H[i],H[j])==int(i==j) for i in range(4) for j in range(4))
    assert tuple(r[3] for r in H)==p
    return H
def act(H,p):return tuple(dot(r,p) for r in H)
def to_stereo(p):
    assert p[3]!=-1
    return mul(F(1,1+p[3]),p[:3])
def gp(P,d):
    return len(P)<=d or all(det([integerrow((1,)+tuple(P[i])) for i in J]) for J in combinations(range(len(P)),d+1))

def make_macro(n,seed):
    R=random.Random(seed)
    while True:
        P=[]
        while len(P)<n:
            x=sphere(tuple(R.randint(-4,4) for _ in range(3)))
            if x not in P:P.append(x)
        if gp(P,4):return P


def arank(P):
    if not P:return -1
    if len(P)==1:return 0
    D=[sub(p,P[0]) for p in P[1:]]
    for k in range(min(len(D),len(P[0])),0,-1):
        if any(det([integerrow(tuple(D[i][j] for j in J)) for i in I])
               for I in combinations(range(len(D)),k) for J in combinations(range(len(P[0])),k)):
            return k
    return 0

def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])

def incidence_load(F,k,cap):
    adj=[[] for _ in range(k)]
    for f,J in enumerate(F):
        for j in J:adj[j].append(f)
    cp=[j for j in range(k) for _ in range(max(0,len(adj[j])-cap))]
    match={}
    def augment(c,seen):
        for f in adj[cp[c]]:
            if f in seen:continue
            seen.add(f)
            if f not in match or augment(match[f],seen):
                match[f]=c;return True
        return False
    for c in range(len(cp)):
        if not augment(c,set()):return None
    exempt=[cp[match[f]] if f in match else J[0] for f,J in enumerate(F)]
    load=[sum(v in J and exempt[f]!=v for f,J in enumerate(F)) for v in range(k)]
    assert max(load,default=0)<=cap
    return exempt,load

def check_hall(F,k,small):
    F_=__import__('fractions').Fraction
    rng=random.Random(k+71); best=0;num=0
    masks=list(range(1<<k)) if small else [rng.getrandbits(k) for _ in range(3000)]
    masks.extend([0,(1<<k)-1])
    ff=[sum(1<<i for i in J) for J in F]
    for s in masks:
        L=sum(max(0,(t&s).bit_count()-1) for t in ff)
        assert L<=24*s.bit_count()
        best=max(best,F_(L,max(1,s.bit_count())))
        num+=1
    return num,str(best)

def classify(V):
    d=arank(V);k=len(V)
    E=set(); Fnorm={}
    if d==3:
        Fnorm,_=facets(V,3)
        ff=list(Fnorm)
        for J,K in combinations(ff,2):
            I=tuple(sorted(set(J)&set(K)))
            if len(I)>=2:
                assert len(I)==2, "interior edge labels excluded"
                E.add(I)
        e=incidence_load(ff,k,24);assert e is not None
        optimal=next(t for t in range(25) if incidence_load(ff,k,t) is not None)
        exempt,load=incidence_load(ff,k,optimal)
        charged=[[] for _ in V]
        for f,J in enumerate(ff):
            for j in J:
                if exempt[f]!=j:charged[j].append(Fnorm[J])
        return E,charged,ff,optimal
    if d==2:
        P0=V[0]
        a,b=next((sub(p,P0),sub(q,P0)) for p,q in combinations(V[1:],2) if any(cross(sub(p,P0),sub(q,P0))))
        n=cross(a,b); axes=next((i,j) for i,j in combinations(range(3),2) if a[i]*b[j]-a[j]*b[i])
        X=[(p[axes[0]],p[axes[1]]) for p in V]
        for i,j in combinations(range(k),2):
            x,y=X[i],X[j]
            z=[(y[0]-x[0])*(v[1]-x[1])-(y[1]-x[1])*(v[0]-x[0]) for v in X]
            if min(z)<0<max(z):continue
            assert sum(t==0 for t in z)==2,"interior polygon-edge labels excluded"
            E.add((i,j))
        return E,[[n,mul(-1,n)] for _ in V],[],2
    assert k<=2
    return set(combinations(range(k),2)),[[] for _ in V],[],0

def local_color(k,E):
    remaining=set(range(k));order=[]
    while remaining:
        i=min(remaining,key=lambda i:(sum(i in e and set(e)<=remaining for e in E),i))
        d=sum(i in e and set(e)<=remaining for e in E);assert d<=5
        order.append(i);remaining.remove(i)
    C={}
    for i in reversed(order):
        used={C[j] for e in E if i in e for j in e if j in C}
        C[i]=next(c for c in range(6) if c not in used)
    assert all(C[i]!=C[j] for i,j in E)
    return C

def whole(name,M,V,power,physical=None,must_face=False):
    m=len(M);H=[house(p) for p in M];A,_=facets(M,4)
    assert all(len(J)==4 for J in A)
    Hedges={tuple(sorted((i,(i+1)%m))) for i in range(m)}
    assert all(any(set(e)<=set(J) for e in Hedges) for J in A)
    labels=[(i,j) for i,v in enumerate(V) for j in range(len(v))]
    forbid={};colors={};Elocal=set();hall=0;max_load=0;face_maps=0
    for i,v in enumerate(V):
        E,C,ff,load=classify(v)
        if ff:
            num,best=check_hall(ff,len(v),len(v)<=13);hall+=num
        max_load=max(max_load,load)
        c=local_color(len(v),E)
        Elocal|={((i,a),(i,b)) for a,b in E}
        h={j for j in range(m) if tuple(sorted((i,j))) in Hedges}
        allnorm={tuple(w) for L in C for w in L}
        maps={}
        for w in allnorm:
            u=act(H[i],tuple(map(F,w))+(F(0),))
            assert dot(u,M[i])==0 and any(u)
            ratios={j:dot(u,M[j])/(1-dot(M[i],M[j])) for j in range(m) if j!=i}
            lam=max(ratios.values());J={j for j,t in ratios.items() if t==lam}
            n=add(u,mul(lam,M[i]))
            assert len(J)<=3 and all(dot(n,M[i])>=dot(n,p) for p in M)
            assert {j for j,p in enumerate(M) if dot(n,p)==dot(n,M[i])}=={i}|J
            assert any({i}|J<=set(F0) for F0 in A)
            maps[w]=J;face_maps+=1
        for j,L in enumerate(C):
            s=set(h)
            for w in L:s|=maps[tuple(w)]
            assert i not in s and len(s)<=2+72
            forbid[i,j]=s;colors[i,j]=c[j]
    den=2**power
    P=[]
    for z,(i,j) in enumerate(labels):
        w=add(V[i][j],mul(F(1,den),(F(j*j+1),F((j+1)**3),F((j+2)**4))))
        p=act(H[i],sphere(mul(F(1,den),w))) if physical is None else physical[z]
        assert dot(p,p)==1;P.append(p)
    assert len(set(P))==len(P)
    Q,powers=facets(P,4)
    multi=[];face_only=0
    for J in Q:
        L=tuple(labels[i] for i in J);I={i for i,j in L}
        if len(I)<2:continue
        multi.append(L)
        local=any(e in Elocal for e in combinations(L,2))
        mac=any(set(e)<=I for e in Hedges)
        charged=any(bool(forbid[a]&I) for a in L)
        assert local or mac or charged
        if charged and not local and not mac:face_only+=1
    if must_face:assert face_only>0
    # Full exhaustive macro activations and six common local colors,
    # completely independent of the structural coverage classification.
    retained=[0]*len(labels);checks=0
    for mask in range(1<<m):
        Aset={i for i in range(m) if mask>>i&1}
        for color in range(6):
            good={a for a in labels if a[0] in Aset and not(forbid[a]&Aset) and colors[a]==color}
            assert all(not set(L)<=good for L in multi)
            checks+=len(multi)
            for j,a in enumerate(labels):
                if a in good:retained[j]+=1
    assert all(t==2**(m-1-len(forbid[a])) for a,t in zip(labels,retained))
    print(json.dumps(dict(bank=name,macro=m,labels=len(P),physical_facets=len(Q),
          cross_facets=len(multi),face_only=face_only,normal_maps=face_maps,
          hall_subsets=hall,max_responsibility_load=max_load,physical_outsiders=powers,
          activation_checks=checks,min_retained_activation_color_pairs=min(retained),
          max_forbidden=max(map(len,forbid.values()))),sort_keys=True))

# Rational cyclic4 macro, sparse degree-two edge transversal.
M=[sphere((F(i,8),F(i,8)**2,F(i,8)**3)) for i in range(1,9)]
A,_=facets(M,4);HH=[house(p) for p in M]
J=next(J for J in A if J==(0,1,3,4))
nn=act(HH[0],A[J])[:3]
i0=next(i for i,x in enumerate(nn) if x)
vs=[]
for j in range(3):
    if j==i0:continue
    v=[F(0)]*3;v[j]=F(1);v[i0]=-F(nn[j],nn[i0]);vs.append(tuple(v))
v3=tuple(F(int(i==i0),nn[i0]) for i in range(3))
def ring(ts):
    r=[((1-t*t)/(1+t*t),2*t/(1+t*t)) for t in ts]
    return r+[(F(-1),F(0))]
rr=ring([F(-2),F(-1),F(-1,2),F(0),F(1,2),F(1),F(2)])
base=[add(add(mul(a,vs[0]),mul(b,vs[1])),v3) for a,b in rr]+[v3]
rng=random.Random(939)
rest=[[tuple(F(rng.randrange(-3,4)) for _ in range(3)) for j in range(2)] for i in range(7)]
assert all(len(set(v))==2 for v in rest)
whole("large-pyramidal-velocity-facet",M,[base+[mul(-1,v3)]]+rest,90)
whole("whole-plane-velocity-tie",M,[base]+rest,90)

# Large genuine 3D velocity hull with high vertex degree and a labelled
# nonvertex in a many-sided face; matching demand is nontrivial.
rr2=ring([F(i,7) for i in range(-24,25)])
V2=[(a,b,F(0)) for a,b in rr2]+[(F(0),F(0),F(0)),(F(0),F(0),F(1))]
FF,_=facets(V2,3)
e=incidence_load(list(FF),len(V2),24);assert e is not None
opt=next(t for t in range(25) if incidence_load(list(FF),len(V2),t) is not None)
_,L=incidence_load(list(FF),len(V2),opt);nc,best=check_hall(list(FF),len(V2),False)
print(json.dumps(dict(bank="high-degree-pyramid-hall",labels=len(V2),actual_velocity_facets=len(FF),
     max_velocity_facet_labels=max(map(len,FF)),max_original_face_incidence=max(sum(i in J for J in FF) for i in range(len(V2))),
     optimum_max_responsibility=opt,max_assigned_load=max(L),hall_subsets=nc,max_sampled_hall_ratio=best),sort_keys=True))


# Deliberately necessary charged-face obstruction: exact cross facet has
# three pairwise nonadjacent ring labels in one velocity facet and one
# non-neighbor macro under the degree-two macro edge transversal.
p=M[0];j=3
NN=[n for J,n in A.items() if {0,j}<=set(J)]
n=tuple(sum(t[i] for t in NN) for i in range(4))
h=dot(n,p);assert {i for i,p0 in enumerate(M) if dot(n,p0)==h}=={0,j}
tangent=sub(n,mul(h,p));v=act(HH[0],tangent)[:3]
assert dot(n,tangent)>0
i0=next(i for i,x in enumerate(v) if x);vs=[]
for jj in range(3):
    if jj==i0:continue
    b=[F(0)]*3;b[jj]=F(1);b[i0]=-F(v[jj],v[i0]);vs.append(tuple(b))
W=[add(mul(a,vs[0]),mul(b,vs[1])) for a,b in rr]+[(F(0),F(0),F(0))]
VV=[W+[mul(-1,v)]]+[[(F(0),F(0),F(0))] for _ in range(7)]
eps=F(1,2**120)
center=mul(h/dot(n,n),n);rad2=1-dot(center,center);assert rad2>0
target={0,2,4};leaf=[]
for i in range(len(VV[0])):
    w=VV[0][i]
    if i in target:
        wa=act(HH[0],w+(F(0),));s=eps*eps*dot(wa,wa)/rad2
        x=add(center,add(mul((1-s)/(1+s),sub(p,center)),mul(2*eps/(1+s),wa)))
    elif i<len(W):
        delta=(h*dot(w,w)-1)/dot(n,tangent)
        x=act(HH[0],sphere(add(mul(eps,w),mul(eps*eps*delta,v))))
    else:x=act(HH[0],sphere(mul(eps,w)))
    assert dot(x,x)==1;leaf.append(x)
P=leaf+M[1:]
chosen=target|{len(leaf)+j-1}
assert {i for i,q in enumerate(P) if dot(n,q)==h}==chosen
assert all(dot(n,q)<h for i,q in enumerate(P) if i not in chosen)
assert arank([P[i] for i in sorted(chosen)])==3
E,_,_,_=classify(VV[0]);assert not any(set(e)<=target for e in E)
whole("charged-face-alone-strict-witness",M,VV,120,physical=P,must_face=True)
