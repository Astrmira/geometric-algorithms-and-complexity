# Exact controls for the near-uniform angular perturbation staircase.
from fractions import Fraction as F
from itertools import combinations
from random import Random
from math import gcd

rng=Random(91372)
C=dict(relax_cycles=0,small_stocks=0,full_pair_queries=0,full_relax_checks=0,
       resonance_stocks=0,basis_residues=0,independent_basis_sums=0,
       physical_cells=0,short_cells=0,direct_resonance_queries=0,
       repeated_cells=0,repeated_packing_windows=0)

def ceil(x):return -((-x.numerator)//x.denominator)

def G(x,t):return max(x+1+t,ceil(x+t)+t)

def rho(t):
    return F(1) if not t else 1+F(1,int(1/t))

def coeff(delta):return 1/rho(1-2*delta)

def check_relax(t):
    x=F(0);seen={};i=0
    while x%1 not in seen:
        seen[x%1]=(x,i);x=G(x,t);i+=1
    y,j=seen[x%1]
    assert (x-y)/(i-j)==rho(t)
    C['relax_cycles']+=1

def physical(xi,H):
    n=len(xi);P=n*H
    xs=[i*H+v for i,v in enumerate(xi)]
    assert all(a<b for a,b in zip(xs,xs[1:])) and xs[-1]<xs[0]+P
    assert all(v%2==0 for v in xs)
    b=[((xs[i-1] if i else xs[-1]-P)+x)//2 for i,x in enumerate(xs)]
    assert all(b[i]<b[i+1] for i in range(n-1)) and b[-1]<b[0]+P
    shift=b[0];B=[a-shift for a in b]
    return P,b,B,shift

def fast(B,P,x):
    n=len(B)
    def b(j):u,v=divmod(j,n);return u*P+B[v]
    k,u=divmod(x,P);j=n;best=None
    for i in range(n):
        z=u-B[i]
        while b(j-1)>=z:j-=1
        v=j
        while (v-i)%n in (0,1,n-1):v+=1
        r=b(i+1)+b(v+1)+k*P
        if best is None or r<best:best=r
    return best

def all_arcs(B,P):
    n=len(B);ext=B+[P]
    return [((B[i]+B[j])%P,ext[i+1]+ext[j+1]-B[i]-B[j])
            for i,j in combinations(range(n),2) if j-i not in (1,n-1)]

def f_full(A,P,x):
    return min(x+(l-x)%P+w for l,w in A)

def cycle(f,P):
    seen={};x=0;i=0
    while x%P not in seen:
        seen[x%P]=(x,i);x=f(x);i+=1
    y,j=seen[x%P];p=(x-y)//P;q=i-j
    assert x-y==p*P and p>0
    return F(q,p)

# Small all-pair bank compares both exact successor and scalar comparison.
ts=[F(1),F(3,4),F(501,1000),F(1,2),F(499,1000),F(2,5),
    F(334,1000),F(1,3),F(333,1000),F(1,4),F(249,1000),
    F(1,7),F(2,15),F(1,31),F(0)]
for t in ts:
    check_relax(t);delta=(1-t)/2;H=4*delta.denominator
    D=int(delta*H);assert D%2==0
    for n in range(4,13):
        for rep in range(5):
            while True:
                xi=[2*rng.randrange(-D//2,D//2+1) for _ in range(n)]
                if all(H+xi[(i+1)%n]-xi[i]>0 for i in range(n)):break
            P,b,B,shift=physical(xi,H);A=all_arcs(B,P)
            for l,w in A:assert w>=2*(H-D)
            probes={a for l,w in A for a in (l,(l+w)%P,(l+w//2)%P)}
            probes.update(rng.randrange(-P,2*P) for _ in range(4))
            for z in probes:
                r=fast(B,P,z)
                assert r==f_full(A,P,z)
                # Undo the boundary normalization for the universal G formula.
                assert F(r+2*shift,H)>=G(F(z+2*shift,H),t)
            v=cycle(lambda x:f_full(A,P,x),P)
            assert v<=n*coeff(delta)
            if delta<F(1,4):assert v==F(n,2)
            C['small_stocks']+=1;C['full_pair_queries']+=len(probes)
            C['full_relax_checks']+=len(probes)

# Fixed explicit separated additive basis, with an independent full sum-set check.
K=17;B1={0,1,3};B2={8,9,11};A=set(range(K))-B1-B2
R={}
for c,BB in enumerate((B1,B2)):
    for s in range(K):
        R[c,s]=next((a,b) for a in A for b in BB if (a+b)%K==s)

def basis(d):
    L=8*d+1;M=6*d+1;m=K*M;N=L*m;S=[]
    for t in range(m):
        u,r=divmod(t,K)
        X=d+u if r in A else d if r in B1 else 7*d
        S.append(t*L+X)
    assert min([y-x for x,y in zip(S,S[1:])]+[S[0]+N-S[-1]])>=2*d+1
    seen=bytearray(N)
    for a,b in combinations(S,2):seen[(a+b)%N]=1
    assert all(seen)
    C['independent_basis_sums']+=len(S)*(len(S)-1)//2
    def representation(s):
        s1,s0=divmod(s%N,L);carry=int(s0<4*d);z=s0+carry*L
        c=int(z>8*d);XB=7*d if c else d
        u=z-XB-d;k=(s1-carry)%m;k1,k0=divmod(k,K)
        r,rp=R[c,k0];v=(k1-u-(r+rp-k0)//K)%M
        i=K*u+r;j=K*v+rp
        assert i!=j and (S[i]+S[j])%N==s%N
        return S[i],S[j]
    for s in range(N):representation(s)
    C['basis_residues']+=N
    return N,S,representation

def template(k,d=None):
    # k=0 denotes limiting threshold δ=1/2.
    d=d or max(2,2*k);N,S,rep=basis(d);H=4*k if k else 4
    extreme=2*(k-1) if k else 2
    W=4*k+4 if k else 4
    xi=[0]*N;used=set();short={}
    for j in range(k or 1):
        for a in S:
            i=(a+3*j)%N
            for v,x in [((i-1)%N,extreme),(i,4*j-extreme if k else 0),
                        ((i+1)%N,-extreme)]:
                assert v not in used;used.add(v);xi[v]=x
            short[i]=j
    def shortrep(j,s):
        a,b=rep((s-6*j)%N)
        a=(a+3*j)%N;b=(b+3*j)%N
        assert short[a]==short[b]==j and a!=b and (a+b)%N==s%N
        return a,b
    P,b,B,shift=physical(xi,H);ext=b+[b[0]+P]
    for i in range(N):
        assert ext[i+1]-b[i]>=W//2
        if i in short:
            j=short[i]
            assert ext[i+1]-b[i]==W//2
            assert b[i]==H*i-H//2+2*j if k else b[i]==H*i-1
    C['physical_cells']+=N;C['short_cells']+=len(short)
    # Every phase and residue has an actual nonadjacent short pair.
    for j in range(k or 1):
        for s in range(N):
            a,i=shortrep(j,s)
            assert (a-i)%N not in (0,1,N-1)
            assert (b[a]+b[i])%P==(H*(s-1)+(4*j if k else 2))%P
    for j in range(k or 1):
        for s in [0,N-1]+[rng.randrange(N) for _ in range(4)]:
            x=(H*(s-1)+(4*j if k else 2)-2*shift)%P
            assert fast(B,P,x)==x+W
            C['direct_resonance_queries']+=1
    C['resonance_stocks']+=1
    print("resonance",k,"n",N,"short",len(short),"fractional",F(N*H,W),
          "coefficient",F(H,W))
    return N,H,W,xi,shortrep

# Explicit actual stocks for resonances k=2,3,4,5 and δ=1/2.
templates={}
for k in [2,3,4,5,0]:
    templates[k]=template(k)

# Extend the fixed complete template to unrelated size, and verify the
# promised actual nonwrapping disjoint packing point-by-point.
for k,Bcount,rem in [(2,11,73),(3,9,123),(0,12,37)]:
    N,H,W,xi,rep=templates[k];n=Bcount*N+rem
    shifts=xi*Bcount+[0]*rem
    P,b,BN,offset=physical(shifts,H)
    ext=b+[b[0]+P];assert min(ext[i+1]-b[i] for i in range(n))>=W//2
    first=H*(3*N-1)+(0 if k else 2)
    end=H*((Bcount-1)*N-1)+(0 if k else 2)
    count=(end-first)//W;last=None
    for t in range(count):
        l=first+t*W
        if k:
            z,phase=divmod(l,H);assert phase%4==0
            typ=phase//4;s=z+1
        else:
            z,phase=divmod(l,H);assert phase==2
            typ=0;s=z+1
        s1,s0=divmod(s,N);assert 3<=s1<=Bcount-2
        a,c=rep(typ,s0);carry=(a+c-s0)//N;assert carry in (0,1)
        vtot=s1-carry;u=max(1,vtot-(Bcount-2));v=vtot-u
        assert 1<=u<=Bcount-2 and 1<=v<=Bcount-2
        i=a+u*N;j=c+v*N
        assert i+j==s and (i-j)%n not in (0,1,n-1)
        lo=b[i]+b[j];hi=ext[i+1]+ext[j+1]
        assert lo==l and hi==l+W and 0<=lo<hi<P
        if last is not None:assert last<=lo
        last=hi
    assert count>=F(n*H,W)-F(5*N*H,W)-1
    C['repeated_cells']+=n;C['repeated_packing_windows']+=count
    print("truncated stock k",k,"n",n,"explicit disjoint physical windows",count,
          "upper fractional",F(n*H,W))

# Compact five-type boundary witness, with actual full-list checks.
for r in [3,4,5,7]:
    H=4;xi=[-1,-1,-1,1,1]*r
    # Add a common rotation by 1 to keep all point coordinates even.
    # Relative angular perturbations remain ±1/4 about this rotated grid.
    xi=[v+1 for v in xi]
    P,b,B,shift=physical(xi,H)
    A=all_arcs(B,P)
    assert cycle(lambda x:f_full(A,P,x),P)==3*r
print("Exact controls:",C)
print("MATCH")
