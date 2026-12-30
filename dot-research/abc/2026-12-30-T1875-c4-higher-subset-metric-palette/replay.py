from itertools import combinations
from math import comb, factorial
from random import Random
from fractions import Fraction

def det(a):
    a=[list(r) for r in a]; n=len(a); prev=1; sign=1
    for k in range(n-1):
        pivot=next((j for j in range(k,n) if a[j][k]),None)
        if pivot is None:return 0
        if pivot!=k:a[k],a[pivot]=a[pivot],a[k];sign=-sign
        z=a[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                v=a[i][j]*z-a[i][k]*a[k][j]
                assert v%prev==0
                a[i][j]=v//prev
            a[i][k]=0
        prev=z
    return sign*a[-1][-1]

def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def affdet(points):return det([sub(p,points[0]) for p in points[1:]])
def isforest(edges,n):
    par=list(range(n))
    def find(i):
        while par[i]!=i:i=par[i]
        return i
    for i,j in edges:
        a,b=find(i),find(j)
        if a==b:return False
        par[a]=b
    return True

def verify_core(core):
    n=len(core);d=len(core[0]); es=list(combinations(range(n),2));count=0;mindet=None
    for ee in combinations(es,d):
        if not isforest(ee,n):continue
        z=abs(det([sub(core[j],core[i]) for i,j in ee]));assert z
        count+=1;mindet=z if mindet is None else min(mindet,z)
    for p in combinations(core,d+1):assert affdet(p)
    return count,mindet

def run(d,n,seed):
    rng=Random(seed)
    if d==2:
        xx=[(2*n*n+1)*i+i*i for i in range(1,n+1)]
        core=[(x,x*x) for x in xx]
    else:
        core=[tuple(rng.randrange(1,10**7) for _ in range(d)) for _ in range(n)]
    trees,mindet=verify_core(core)
    M=max(abs(a-b) for p in core for q in core for a,b in zip(p,q));C=2*(d+1)**3
    delta=Fraction(1,2*d*factorial(d)*M**(d-1)*C)
    assert d*factorial(d)*M**(d-1)*C*delta==Fraction(1,2)
    # Offset grid of rational vectors within the specified perturbation ball.
    H=10**5; L=4*d*(d+1)*H;S=delta.denominator*L
    P=[tuple(x*S for x in p) for p in core]; guardcount=0; affchecks=comb(n,d+1)
    gnom=[tuple(int(j==k) for j in range(d)) for k in range(d)]+[(-1,)*d]
    for p in core:
        for g in gnom:
            while True:
                off=tuple(rng.randrange(-H,H+1) for _ in range(d))
                assert 4*(d+1)**2*dot(off,off)<L*L
                G=tuple(gj*L+oj for gj,oj in zip(g,off)); assert dot(G,G)<(d+1)**2*L*L
                q=tuple(x*S+gj for x,gj in zip(p,G))
                if all(affdet(old+(q,)) for old in combinations(P,d)): break
            affchecks+=comb(len(P),d);P.append(q);guardcount+=1
    N=len(P);assert N==(d+2)*n and affchecks==comb(N,d+1)
    # All actual positive-definite metric witnesses, exact integer power signs.
    pairs=powers=0; minmargin=None
    for i,j in combinations(range(N),2):
        a,b=P[i],P[j];w=sub(b,a);W=dot(w,w); vals=[]
        for k,p in enumerate(P):
            if k in (i,j):continue
            v=tuple(2*x-y-z for x,y,z in zip(p,a,b)); V=dot(v,v);t=dot(w,v)
            num=W*V-t*t;assert num>0  # no third collinear
            vals.append((V,t,num))
        tau=min(Fraction(1,2),Fraction(min(q[2] for q in vals),4*W*W));A,B=tau.numerator,tau.denominator
        assert 0<2*A<=B
        # rho^2=tau W/(2 S^2); endpoints powers strict by factor2.
        for V,t,num in vals:
            mar=B*W*V-(B-A)*t*t-2*A*W*W;assert mar>0
            minmargin=mar if minmargin is None else min(minmargin,mar);powers+=1
        pairs+=1
    assert pairs==comb(N,2) and powers==pairs*(N-2)
    print(f'd={d} core={n} N={N} forests={trees} min_det={mindet} guards={guardcount} affine={affchecks} pairs={pairs} outsider_powers={powers} lower_shapes={(comb(n,2)+comb(d,2)-1)//comb(d,2)} delta_bits={delta.denominator.bit_length()} scale_bits={S.bit_length()} maxcoord_bits={max(abs(q).bit_length() for p in P for q in p)} min_integer_margin_bits={minmargin.bit_length()} PASS',flush=True)

for d,n in [(2,4),(2,8),(2,12),(3,4),(3,6),(4,5)]:run(d,n,20261230+d*100+n)
