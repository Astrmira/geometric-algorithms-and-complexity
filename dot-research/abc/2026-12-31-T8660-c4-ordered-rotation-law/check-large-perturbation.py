# Exact arithmetic control for the ordered large-perturbation rotation law.
from fractions import Fraction as F
from itertools import combinations
from math import lcm
from random import Random
rng=Random(11873)
C=dict(lp_queries=0,lp_vertices=0,return_checks=0,small_stocks=0,
       small_map_checks=0,template_cells=0,template_type_residues=0,
       template_queries=0,repeated_actual_windows=0,quadratic_pairs=0)

def H(x,w):
    a=x//1;u=x-a;beta=1-w
    if u<=beta/3:return a+2*u+w
    if u<=beta:return a+(u+1+w)/2
    return x+w

def T(x):
    a=x//1;u=x-a
    return a+(2*u if u<=F(1,3) else (1+u)/2)

def det(M):
    a,b,c=M
    return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
norms=[(1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1),
       (1,-1,0),(0,1,-1),(-1,-1,0)]
bases=[]
for ids in combinations(range(9),3):
    M=[norms[i] for i in ids];D=det(M)
    if not D:continue
    cols=[]
    for j in range(3):
        co=[]
        for k in range(3):
            A=[list(r) for r in M]
            for l in range(3):A[l][j]=int(l==k)
            co.append(F(det(A),D))
        cols.append(co)
    bases.append((ids,cols))
def lp(s,x,delta):
    # Independent exact vertex enumeration for the three-variable LP.
    rhs=[delta]*6+[F(1),F(1),F(s-1)-x];best=None
    for ids,A in bases:
        V=tuple(sum(c*rhs[i] for c,i in zip(row,ids)) for row in A)
        if all(sum(c*v for c,v in zip(row,V))<=r for row,r in zip(norms,rhs)):
            C['lp_vertices']+=1
            val=s+1+V[1]+V[2]
            term=(val,s,V)
            if best is None or term<best:best=term
    return best
def opt(x,delta):
    # Check integer labels around x, not using the branch formula.
    a=x//1
    z=min(v for s in range(a-2,a+4) if (v:=lp(s,x,delta)) is not None)
    C['lp_queries']+=1
    assert z[0]==H(x,2-2*delta)
    return z

for delta in [F(9,16),F(3,5),F(2,3),F(3,4),F(4,5),F(5,6),F(7,8),F(9,10)]:
    w=2-2*delta;beta=1-w
    for x in set([F(0),beta/3,beta,F(1),-beta/3]+[F(j,19) for j in range(19)]):
        opt(x,delta)
    lam=1/beta
    for z in set([F(0),F(1,3)]+[F(j,37) for j in range(37)]):
        u=beta*z;y=u;r=0
        while True:
            y=H(y,w);r+=1
            if y%1<beta:break
        expect=lam+T(z)
        assert r==expect//1 and y//1==r-1
        assert (y%1)/beta==expect%1
        C['return_checks']+=1

# Exact integral and half-integral induced rotation examples.
for m in [1,2,3,5,8]:
    lam=F(m)+F(1,3)
    for z in [F(j,97) for j in range(97)]:
        assert T(T(z)+lam)+lam==z+2*m+1
    for c in [F(2,3),F(3,4),F(1)]:
        lam=F(m)+c
        z=1-c
        assert T(z)+lam==z+m+1

def physical(xi,Hscale):
    n=len(xi);P=n*Hscale;xs=[i*Hscale+v for i,v in enumerate(xi)]
    assert all(a<b for a,b in zip(xs,xs[1:])) and xs[-1]<xs[0]+P
    assert all((xs[i]+(xs[i-1] if i else xs[-1]-P))%2==0 for i in range(n))
    b=[((xs[i-1] if i else xs[-1]-P)+x)//2 for i,x in enumerate(xs)]
    shift=b[0];B=[x-shift for x in b]
    return P,b,B,shift

def full(B,P):
    n=len(B);ext=B+[P]
    return [((B[i]+B[j])%P,ext[i+1]+ext[j+1]-B[i]-B[j])
            for i,j in combinations(range(n),2) if j-i not in (1,n-1)]

def full_f(A,P,x):return min(x+(l-x)%P+w for l,w in A)

def fast_f(B,P,x):
    n=len(B)
    def b(j):u,v=divmod(j,n);return u*P+B[v]
    k,u=divmod(x,P);j=n;ans=None
    for i in range(n):
        t=u-B[i]
        while b(j-1)>=t:j-=1
        v=j
        while (v-i)%n in (0,1,n-1):v+=1
        r=b(i+1)+b(v+1)+k*P
        if ans is None or r<ans:ans=r
    return ans

def cycle(f,P):
    x=0;seen={};i=0
    while x%P not in seen:
        seen[x%P]=(x,i);x=f(x);i+=1
    y,j=seen[x%P];p=(x-y)//P;q=i-j
    return F(q,p)

for delta in [F(9,16),F(3,5),F(2,3),F(3,4),F(4,5),F(5,6),F(7,8),F(9,10)]:
    h=4*delta.denominator;D=int(delta*h);w=2-2*delta
    for n in range(4,13):
        for _ in range(5):
            while True:
                xi=[2*rng.randrange(-D//2,D//2+1) for i in range(n)]
                if all(h+xi[(i+1)%n]-xi[i]>0 for i in range(n)):break
            P,b,B,shift=physical(xi,h);A=full(B,P)
            probes={u for l,v in A for u in (l,(l+v)%P,(l+v//2)%P)}
            probes.update(rng.randrange(-P,2*P) for i in range(8))
            for x in probes:
                y=fast_f(B,P,x)
                assert y==full_f(A,P,x)
                assert F(y+2*shift,h)>=H(F(x+2*shift,h),w)
            frac=cycle(lambda x:full_f(A,P,x),P)
            # Exact known induced rotation examples λ integer or m+1/3.
            lam=1/(1-w);m=lam//1;c=lam%1
            if c==0 or c>=F(2,3) or c==F(1,3):
                rv=F(m) if c==0 else F(m+1) if c>=F(2,3) else F(m)+F(1,2)
                assert frac<=F(n)*rv/(rv-1)
            C['small_stocks']+=1;C['small_map_checks']+=len(probes)

# Explicit same-type sum-basis approximation templates.
K0=17;B1={0,1,3};B2={8,9,11};A0=set(range(K0))-B1-B2
RR={(c,s):next((a,b) for a in A0 for b in BB if (a+b)%K0==s)
    for c,BB in enumerate((B1,B2)) for s in range(K0)}
def basis(d):
    L=8*d+1;M=6*d+1;m=K0*M;N=L*m;S=[]
    for t in range(m):
        u,r=divmod(t,K0);X=d+u if r in A0 else d if r in B1 else 7*d
        S.append(t*L+X)
    assert min([y-x for x,y in zip(S,S[1:])]+[S[0]+N-S[-1]])>=2*d+1
    def rep(s):
        s1,s0=divmod(s%N,L);car=int(s0<4*d);z=s0+car*L
        c=int(z>8*d);X=7*d if c else d
        u=z-X-d;k=(s1-car)%m;k1,k0=divmod(k,K0)
        r,rp=RR[c,k0];v=(k1-u-(r+rp-k0)//K0)%M
        i=K0*u+r;j=K0*v+rp
        assert i!=j and (S[i]+S[j])%N==s%N
        return S[i],S[j]
    return N,S,rep

def approximation(delta,K,Mreps):
    w=2-2*delta
    # A finite net along the 1-D minimizing trajectory (enough for this
    # independent control), scaled to ensure strictly positive gaps.
    eta=F(1,4*K);contraction=1-eta/2
    types=[];labels=[]
    for j in range(K):
        u=F(j,K);r,s,V=opt(u,delta)
        V=tuple(v*contraction for v in V)
        assert max(map(abs,V))<delta and V[1]-V[0]>-1 and V[2]-V[1]>-1
        types.append(V);labels.append(s)
    h=2*lcm(K,eta.denominator,*[v.denominator for z in types for v in z])
    step=h//K;slack=int(eta*h);assert F(slack,h)==eta and step*K==h
    types=[tuple(int(v*h) for v in z) for z in types]
    N,S,rep=basis(2*K);xi=[0]*N;used=set();ty={}
    for j,(a,b,c) in enumerate(types):
        for i0 in S:
            i=(i0+4*j)%N
            for x,v in [((i-1)%N,a),(i,b),((i+1)%N,c)]:
                assert x not in used;used.add(x);xi[x]=v
            ty[i]=j
    def pr(j,s):
        a,b=rep((s-8*j)%N);a=(a+4*j)%N;b=(b+4*j)%N
        assert ty[a]==ty[b]==j and a!=b and (a+b)%N==s%N
        return a,b
    P,b,B,shift=physical(xi,h);ext=b+[b[0]+P]
    for j,(a0,b0,c0) in enumerate(types):
        for s in range(N):
            i,k=pr(j,s)
            assert (i-k)%N not in (0,1,N-1)
            assert (b[i]+b[k])%P==(h*(s-1)+a0+b0)%P
            assert ext[i+1]+ext[k+1]-b[i]-b[k]==2*h+c0-a0
    C['template_type_residues']+=K*N;C['template_cells']+=N
    # A later actual template window is always available by sampling the
    # relaxation at the next phase after a positive slack.
    err=2*(eta+F(1,K))+eta
    def candidate(x):
        q=(x+slack+step-1)//step;s0,j=divmod(q,K)
        s=s0+labels[j];a,b,c=types[j]
        l=h*(s-1)+a+b;r=h*(s+1)+b+c
        assert l>=x and F(r,h)<=H(F(x,h),w)+err
        return r,l,j,s
    for t in range(10):
        x=rng.randrange(P);r,l,j,s=candidate(x+2*shift)
        z=fast_f(B,P,x)+2*shift
        assert z<=r and F(z,h)>=H(F(x+2*shift,h),w)
        C['template_queries']+=1
    print("approximation delta",delta,"K",K,"template n",N,"sandwich error",err)
    # Repeat the exact type assignments on a non-template modulus. Verify
    # a long actual packing produced by the same endpoint candidates.
    count=Mreps;n=count*N+19;x=3*N*h;end=((count-1)*N-2)*h;packing=0
    def off(i):return xi[i%N] if 0<=i<count*N else 0
    while x<end:
        r,l,j,s=candidate(x)
        if r>end:break
        s1,s0=divmod(s,N);assert 3<=s1<=count-2
        a,b=pr(j,s0);carry=(a+b-s0)//N
        vtot=s1-carry;u=max(1,vtot-(count-2));v=vtot-u
        assert 1<=u<=count-2 and 1<=v<=count-2
        i=a+u*N;k=b+v*N
        assert i+k==s and (i-k)%n not in (0,1,n-1)
        def bound(t):return (2*t-1)*h//2+(off(t-1)+off(t))//2
        lo=bound(i)+bound(k);hi=bound(i+1)+bound(k+1)
        assert lo==l and hi==r and x<=lo<hi<=end<n*h
        packing+=1;x=r
    assert packing>0;C['repeated_actual_windows']+=packing
    print("approximation repeated n",n,"actual disjoint pair windows",packing)

# One coarse and one refined type net; all coordinates rational.
approximation(F(3,4),4,6)
approximation(F(7,8),6,5)

# One-spacing threshold: actual distinct point locations and disjoint pair arcs.
for m in [4,7,11,20,40]:
    n=3*m;R=32;den=1000*R**(m-1);P=2*den*n
    # α=3/2; scale so boundary and Cartesian label offsets are integers.
    pts=[]
    for i in range(m):
        a=2*den*3*i;h=R**(m-1-i)
        for role,x,label in [('L',a-h,3*i-1),('C',a+3*h,3*i),('R',a+7*h,3*i+1)]:
            assert abs(x-2*den*label)<=2*den
            pts.append((x%P,role,i))
    pts.sort();selected={}
    for i,(x,r,j) in enumerate(pts):
        prev=pts[i-1][0] if i else pts[-1][0]-P
        nxt=pts[i+1][0] if i<n-1 else pts[0][0]+P
        assert prev<x<nxt
        if r=='C':
            selected[j]=(F(prev+x,2),F(nxt+x,2))
    arcs=[]
    for i,j in combinations(range(m),2):
        a,b=selected[i];c,d=selected[j]
        arcs.append(((a+c)%P,b+d-a-c))
    arcs.sort()
    assert all(a+w<=b for (a,w),(b,v) in zip(arcs,arcs[1:]))
    assert arcs[-1][0]+arcs[-1][1]<=arcs[0][0]+P
    C['quadratic_pairs']+=len(arcs)
print("Exact controls:",C)
print("MATCH")
