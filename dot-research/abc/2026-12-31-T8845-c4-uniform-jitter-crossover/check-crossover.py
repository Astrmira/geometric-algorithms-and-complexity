# Exact cyclic physical controls for uniform crossover.
from fractions import Fraction as F
from itertools import combinations
from random import Random
rng=Random(58177)
C=dict(deterministic_stocks=0,deterministic_cells=0,deterministic_packed=0,
       narrow_cells=0,short_triples=0,refined_grid_pairs=0,
       subcritical_annulus_pairs=0,subcritical_bins=0,
       supercritical_phase_pairs=0,supercritical_bins=0)

def physical(xi):
    n=len(xi);P=F(n);X=[F(i)+v for i,v in enumerate(xi)]
    pts=sorted((x%P,i) for i,x in enumerate(X))
    assert len({x for x,i in pts})==n
    V={};rank={}
    for k,(x,i) in enumerate(pts):
        p,ip=pts[k-1] if k else (pts[-1][0]-P,pts[-1][1])
        r,ir=pts[k+1] if k<n-1 else (pts[0][0]+P,pts[0][1])
        assert p<x<r
        inds=[]
        for y,j in [(p,ip),(x,i),(r,ir)]:
            off=(y-X[j])/P;assert off.denominator==1
            inds.append(j+n*int(off))
        V[i]=((p+x)/2,(r+x)/2,p,r,tuple(inds));rank[i]=k
    return P,V,rank
def allowed(i,j,R,n):return (R[i]-R[j])%n not in (0,1,n-1)
def arc(i,j,V,P):
    l,r,*_=V[i];a,b,*_=V[j]
    return ((l+a)%P,r+b-l-a)
def contains(a,x,P):return 0<(x-a[0])%P<a[1]
def disjoint(arcs,P):
    if not arcs:return True
    arcs=sorted(arcs)
    return all(a+w<=b for (a,w),(b,v) in zip(arcs,arcs[1:])) and arcs[-1][0]+arcs[-1][1]<=arcs[0][0]+P

# Actual deterministic stock construction at multiple amplitudes and sizes,
# including filler labels for n not divisible by three.
for n in [30,31,61,98,120,151]:
    m=n//3
    for E in [F(1,500),F(1,5000),F(1,500000),F(1,50000000),F(0)]:
        L=0;h=F(1,100);hs=[]
        while len(hs)<m and h>=2*E:hs.append(h);h/=16
        L=len(hs);assert L>=1
        colors=[]
        for k in range(L):
            count=m//L+int(k>=L-m%L)
            colors += [k]*count
        assert len(colors)==m
        xi=[F(0)]*n;centers=[]
        for i,color in enumerate(colors):
            h=hs[color];a=3*i+1;centers.append(a)
            xi[a-1]=1-h/2;xi[a]=3*h/2;xi[a+1]=-1+7*h/2
        assert max(map(abs,xi))<=1-E
        P,V,R=physical(xi);C['deterministic_stocks']+=1;C['deterministic_cells']+=n
        for i,a in enumerate(centers):
            h=hs[colors[i]]
            l,r,*_=V[a];assert (l-a-h/2)%P==0 and r-l==2*h
        req=[]
        for color in range(L//2):
            i=colors.index(color);a=centers[i];h=hs[color]
            for j,b in enumerate(centers):
                if colors[j]<L//2:continue
                assert allowed(a,b,R,n)
                A=arc(a,b,V,P);s=(a+b)%n;d=(A[0]-s)%P
                assert h/2<=d and d+A[1]<=5*h
                req.append(A)
        assert disjoint(req,P) and len(req)>=L//2*(m-m//2)
        C['deterministic_packed']+=len(req)

# Actual sorted short cells under varying freed widths; verify anchor-span
# claim and refine scale-dependent covering grid for every actual pair.
for eps in [F(0),F(1,1000),F(1,100),F(1,20),F(1,10)]:
    for n in [24,48,83]:
        for rep in range(8):
            d=1+eps
            while True:
                xi=[F(rng.randrange(-int(100000*d),int(100000*d)+1),100000)
                    for _ in range(n)]
                if len({(i+x)%n for i,x in enumerate(xi)})==n:break
            P,V,R=physical(xi);anchors={}
            for i,(l,r,L,U,labels) in V.items():
                w=r-l
                if w>=F(1,10):continue
                assert max(labels)-min(labels)==2 and len(set(labels))==3
                a=min(labels)+1;assert L<=a+eps and U>=a-eps
                assert a-eps-2*w<=l<r<=a+eps+2*w
                anchors[i]=a;C['narrow_cells']+=1
                for h in [F(1,20),F(1,10)]:
                    if w>=h:continue
                    pos=[j+xi[j%n] for j in labels]
                    assert max(pos)-min(pos)<2*h and abs(xi[a%n])<=eps+2*h
                    C['short_triples']+=1
            for i,j in combinations(range(n),2):
                if not allowed(i,j,R,n):continue
                A=arc(i,j,V,P);l,w=A
                if i not in anchors or j not in anchors:
                    # Uniform coarse mesh 1/20 below the wide cutoff.
                    x=F(l*20//1+1,20);assert contains(A,x,P)
                else:
                    s=anchors[i]+anchors[j];r=F(1)
                    while r>w:r/=2
                    assert r<=w<2*r
                    extent=ceil((2*eps+4*r)/(r/2))+1
                    assert any(contains(A,s+F(t)*r/2,P) for t in range(-extent,extent+1))
                C['refined_grid_pairs']+=1

# Subcritical actual motif radii, truncated by residual amplitude epsilon.
for eps in [F(0),F(1,10000),F(1,1000000),F(1,100000000)]:
    n=480;xi=[F(0)]*n;hs=[];h=F(1,200)
    while len(hs)<6 and h>=10*eps:hs.append(h);h/=16
    if not hs:continue
    centers={}
    for k,i in enumerate(range(0,n,4)):
        h=hs[k%len(hs)];centers[i]=h
        xi[(i-1)%n]=1-F(3,20)*h;xi[i]=F(21,20)*h;xi[(i+1)%n]=-1+F(61,20)*h
    assert max(map(abs,xi))<=1-eps
    P,V,R=physical(xi);bins={}
    for i,j in combinations(centers,2):
        if centers[i]!=centers[j]:continue
        h=centers[i];s=(i+j)%n
        A=arc(i,j,V,P);off=(A[0]-s)%P
        assert allowed(i,j,R,n) and F(7,10)*h<off and off+A[1]<F(43,10)*h
        bins[s,h]=A;C['subcritical_annulus_pairs']+=1
    assert disjoint(list(bins.values()),P);C['subcritical_bins']+=len(bins)

# Supercritical shrinkage of the freed phase interval: construct real
# isolated good triples at h << epsilon for unrelated small amplitudes.
for eps in [F(1,10),F(1,50),F(1,200),F(1,1000)]:
    n=700;h=eps/128;T=int(eps/(32*h));delta=1+eps;xi=[F(0)]*n
    centers={}
    for k,i in enumerate(range(6,n-6,15)):
        t=k%(2*T+1)-T;z=8*h*t;centers[i]=t
        xi[i-1]=1+z-h;xi[i]=z;xi[i+1]=-1+z+h
    assert max(map(abs,xi))<delta
    P,V,R=physical(xi);bins={}
    for i,t in centers.items():
        l,r,*_=V[i];anchor=i+8*h*t
        assert (l-anchor+h/2)%P==0 and r-l==h
    for (i,t),(j,u) in combinations(centers.items(),2):
        if abs(t+u)>T:continue
        assert allowed(i,j,R,n)
        A=arc(i,j,V,P);s=(i+j)%n;v=t+u;center=s+8*h*v
        d=(A[0]-center+P/2)%P-P/2
        assert -2*h<d and d+A[1]<2*h
        bins[s,v]=A;C['supercritical_phase_pairs']+=1
    assert disjoint(list(bins.values()),P)
    C['supercritical_bins']+=len(bins)

print("Exact crossover controls:",C)
print("MATCH")
