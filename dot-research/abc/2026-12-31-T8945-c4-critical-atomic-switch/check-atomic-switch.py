# Exact atom sum and physical phase-reset controls, standard library.
from fractions import Fraction as F
from itertools import combinations
from math import lcm, gcd
from random import Random
rng=Random(31921)
C=dict(missing_stocks=0,missing_phase_centers=0,reset_orbit_steps=0,
       exact_cycle_caps=0,complete_stocks=0,physical_cells=0,
       phase_residue_representations=0,direct_min_map_queries=0)

def phys(xi):
    n=len(xi);h=2*lcm(*(x.denominator for x in xi));P=h*n
    X=[i*h+int(x*h) for i,x in enumerate(xi)]
    assert all(a<b for a,b in zip(X,X[1:])) and X[-1]<X[0]+P
    b=[((X[i-1] if i else X[-1]-P)+x)//2 for i,x in enumerate(X)]
    shift=b[0];B=[x-shift for x in b]
    return h,P,b,B,shift
def pair_table(B,P):
    n=len(B);ext=B+[P]
    return [((B[i]+B[j])%P,ext[i+1]+ext[j+1]-B[i]-B[j])
            for i,j in combinations(range(n),2) if j-i not in (1,n-1)]
def ffull(A,P,x):return min(x+(l-x)%P+w for l,w in A)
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
def cycle(f,P):
    seen={};x=0;i=0
    while x%P not in seen:
        seen[x%P]=(x,i);x=f(x);i+=1
    y,j=seen[x%P];return F(i-j,(x-y)//P)
def compare(x,k):
    a=x//1;u=x-a;t=F(1,k)
    return x+1+t if u<=1-t else a+2+t

# Exact missing-phase stocks, pure extreme atoms here (not asserted to
# have full support or attain the left lower).
for k in [4,5,6,7,8,9]:
    d=F(k-1,2*k);t=F(1,k);w=1+t
    atoms=[-d,d];sums={a+b for a in atoms for b in atoms}
    missing=[j for j in range(1,k-1) if 2*(F(j,k)-d) not in sums]
    assert missing
    j0=missing[0]
    for n in [5,8,13,21,32]:
        for rep in range(5):
            xi=[rng.choice(atoms) for i in range(n)]
            h,P,b,B,offset=phys(xi);A=pair_table(B,P)
            def f(x):return F(ffull(A,P,x*h-2*offset)+2*offset,h)
            surplus=min(f(s+F(j0,k))-(s+F(j0,k)+w) for s in range(n))
            assert surplus>0
            eps=min(t/2,surplus/2)
            C['missing_phase_centers']+=n
            x=t
            for m in range(n//gcd(n,k)):
                block=x
                for r in range(k-1):
                    u=x%1
                    z=x+w+eps if u==F(j0,k) else compare(x,k)
                    assert f(x)>=z;x=z
                    C['reset_orbit_steps']+=1
                assert x==block+k
            frac=cycle(lambda x:ffull(A,P,x),P)
            assert frac<=F(n*(k-1),k)
            C['missing_stocks']+=1;C['exact_cycle_caps']+=1

# Complete exact atom-phase controls from separated integer sum bases.
K=17;B1={0,1,3};B2={8,9,11};A0=set(range(K))-B1-B2
RR={(c,s):next((a,b) for a in A0 for b in BB if (a+b)%K==s)
    for c,BB in enumerate((B1,B2)) for s in range(K)}
def basis(d):
    L=8*d+1;M=6*d+1;m=K*M;N=L*m;S=[]
    for t in range(m):
        u,r=divmod(t,K);X=d+u if r in A0 else d if r in B1 else 7*d
        S.append(t*L+X)
    assert min([y-x for x,y in zip(S,S[1:])]+[S[0]+N-S[-1]])>=2*d+1
    def rep(s):
        s1,s0=divmod(s%N,L);car=int(s0<4*d);z=s0+car*L
        c=int(z>8*d);X=7*d if c else d
        u=z-X-d;k=(s1-car)%m;k1,k0=divmod(k,K)
        r,rp=RR[c,k0];v=(k1-u-(r+rp-k0)//K)%M
        i=K*u+r;j=K*v+rp
        assert i!=j and (S[i]+S[j])%N==s%N
        return S[i],S[j]
    return N,S,rep

for k,atoms in [(2,[F(-1,4),F(1,4)]),
                (3,[F(-1,3),F(1,3)]),
                (4,[F(-3,8),F(-1,8),F(3,8)]),
                (5,[F(-2,5),F(0),F(2,5)])]:
    d=F(k-1,2*k);w=1+F(1,k)
    reps=[]
    for j in range(k):
        reps.append(next((i,l) for i,a in enumerate(atoms) for l,b in enumerate(atoms)
                         if a+b==2*(F(j,k)-d)))
    n,S,rep=basis(2*len(atoms))
    xi=[F(0)]*n;ty={};used=set()
    for j,a in enumerate(atoms):
        for x in S:
            i=(x+3*j)%n;ty[i]=j
            for u,v in [((i-1)%n,d),(i,a),((i+1)%n,-d)]:
                assert u not in used;used.add(u);xi[u]=v
    h,P,b,B,offset=phys(xi);ext=b+[b[0]+P]
    C['physical_cells']+=n
    assert min(ext[i+1]-b[i] for i in range(n))==h*(1-d)
    for j,(g1,g2) in enumerate(reps):
        for s in range(n):
            i,l=rep((s-3*g1-3*g2)%n);i=(i+3*g1)%n;l=(l+3*g2)%n
            assert i!=l and (i-l)%n not in (0,1,n-1)
            assert ty[i]==g1 and ty[l]==g2
            start=b[i]+b[l];end=ext[i+1]+ext[l+1]
            assert (start-h*(s-1+F(j,k)))%P==0 and end-start==h*w
            C['phase_residue_representations']+=1
        for s in [0,n-1]+[rng.randrange(n) for _ in range(4)]:
            x=(h*(s-1+F(j,k))-2*offset)%P
            assert fast(B,P,x)==x+h*w
            C['direct_min_map_queries']+=1
    C['complete_stocks']+=1
    print("switch on k",k,"n",n,"atoms",atoms,"exact fractional",F(n*k,k+1))
print("Exact controls:",C)
print("MATCH")
