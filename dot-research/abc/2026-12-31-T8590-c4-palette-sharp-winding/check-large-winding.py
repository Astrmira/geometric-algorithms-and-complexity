# Exact deterministic large-winding physical circle control.
from itertools import combinations
from math import gcd
from fractions import Fraction as F
from random import Random

K=17;B1={0,1,3};B2={8,9,11};A=set(range(K))-B1-B2
reps={}
for c,B in enumerate([B1,B2]):
    for s in range(K):
        z=[(r,v) for r in A for v in B if (r+v)%K==s]
        assert z
        reps[c,s]=min(z)

def stock(d):
    L=8*d+1;M=6*d+1;m=K*M;Q=L*m
    S=[]
    for t in range(m):
        u,r=divmod(t,K)
        X=d+u if r in A else d if r in B1 else 7*d
        S.append(t*L+X)
    gap=min([y-x for x,y in zip(S,S[1:])]+[S[0]+Q-S[-1]])
    assert gap>=2*d+1
    return L,M,m,Q,S

def representation(d,L,M,m,Q,S,s):
    s1,s0=divmod(s,L);carry=int(s0<4*d);z=s0+carry*L
    assert 4*d<=z<=12*d
    c=int(z>8*d);XB=7*d if c else d
    u=z-XB-d;assert 0<=u<M
    k=(s1-carry)%m;k1,k0=divmod(k,K)
    r,rp=reps[c,k0];cy=(r+rp-k0)//K
    assert cy in (0,1)
    v=(k1-u-cy)%M;t=K*u+r;tp=K*v+rp
    assert t!=tp and (S[t]+S[tp])%Q==s

def physical(d,Q,S):
    # P=4Q in doubled boundary coordinates: all exact physical angles.
    P=4*Q
    pts=sorted(((4*s+h)%P,r,i) for i,s in enumerate(S)
               for h,r in [(0,'C'),(-2*d,'L'),(2*d,'R')])
    n=len(pts);assert len({x for x,r,i in pts})==n
    V=[];B=[]
    for i,(x,r,j) in enumerate(pts):
        prev=pts[i-1][0] if i else pts[-1][0]-P
        nxt=pts[i+1][0] if i<n-1 else pts[0][0]+P
        assert (prev+x)%2==(nxt+x)%2==0
        l=(prev+x)//2;u=(nxt+x)//2;w=u-l
        assert w>=2*d
        if r=='C':
            assert l==x-d and u==x+d
        else:assert w>=3*d+2
        V.append((l,w));B.append(l)
    assert all(V[i][0]+V[i][1]==V[i+1][0] for i in range(n-1))
    assert V[-1][0]+V[-1][1]==V[0][0]+P
    shift=B[0];B=[b-shift for b in B]
    return P,pts,V,B,shift

def successor(B,P,x):
    n=len(B)
    def b(j):u,v=divmod(j,n);return u*P+B[v]
    k,u=divmod(x,P);j=n;best=None
    for i in range(n):
        threshold=u-B[i]
        while b(j-1)>=threshold:j-=1
        v=j
        while (v-i)%n in (0,1,n-1):v+=1
        z=b(i+1)+b(v+1)+k*P
        if best is None or z<best:best=z
    return best

def lattice_hits(l,w,period,step,phase):
    # Count lifted grid incidences in a proper open arc of integer endpoints.
    # Lattice phase is integer on the doubled P grid. Handles wrap by lift.
    assert period%step==0 and 0<w<period
    lo=l;hi=l+w
    return (hi-1-phase)//step-(lo-phase)//step

counts=dict(stocks=0,anchors=0,residues=0,independent_center_sums=0,
            actual_cells=0,complete_pair_incidence_checks=0,exact_map_queries=0,
            explicit_cycle_steps=0)
rng=Random(18237)
for d in [2,3,4,5,7,11,17,19,31]:
    L,M,m,Q,S=stock(d)
    for s in range(Q):representation(d,L,M,m,Q,S,s)
    # Independent exhaustive sum occupancy of the actual centers.
    seen=bytearray(Q)
    for a,b in combinations(S,2):seen[(a+b)%Q]=1
    assert all(seen)
    counts['independent_center_sums']+=m*(m-1)//2
    P,pts,V,B,shift=physical(d,Q,S);n=len(pts)
    # Full physical coverage checked directly for smaller d; for all d
    # the independently reconstructed actual cells give the all-pair width
    # inequality used by the proof, not an assumption about guard widths.
    if d<=5:
        for i,j in combinations(range(n),2):
            if j-i in (1,n-1):continue
            l=V[i][0]+V[j][0];w=V[i][1]+V[j][1]
            assert w>=4*d and w<P
            assert lattice_hits(2*l,2*w,2*P,8,1)>=d
            counts['complete_pair_incidence_checks']+=1
    G=gcd(Q,d);q=Q//G;p=d//G
    assert G==gcd(d,K) and gcd(p,q)==1
    # Exact map query from true sorted physical endpoints, independent of
    # claiming that all other pair windows have long-enough width.
    for s in [0,1,Q-2,Q-1]+[rng.randrange(Q) for _ in range(32)]:
        x=(4*s+2*d-2*shift)%P
        assert successor(B,P,x)==x+4*d
        counts['exact_map_queries']+=1
    # Direct cyclic arithmetic orbit: every period step visited, net winding.
    vis=bytearray(Q);s=0
    for t in range(q):
        assert not vis[s];vis[s]=1;s=(s+d)%Q
    assert s==0 and sum(vis)==q and q*d==p*Q
    counts['explicit_cycle_steps']+=q
    frac=F(Q,d);E=(Q+d-1)//d;nu=Q//d
    assert frac==F(q,p)
    # Explicit integer packing of equispaced actual center arcs: cyclic gap
    # at least d, so all length d/Q open arcs pairwise disjoint.
    assert Q-(nu-1)*d>=d
    counts['stocks']+=1;counts['anchors']+=m;counts['residues']+=Q
    counts['actual_cells']+=n
    print("d",d,"n",n,"Q",Q,"fractional",frac,"integer E",E,"packing",nu,
          "reduced winding",p,"period",q)
print("Exact control totals:",counts)


# Compact non-half-integer control on an entirely independent fixed stock.
g=[1,2,2,2,3,4,1,1,1,5]
D=sum(g);P=2*D;pts=[];x=0
for v in g:pts.append(x);x+=v
B=[pts[i-1]+pts[i] if i else pts[-1]-D for i in range(len(g))]
shift=B[0];B=[z-shift for z in B];n=len(B);ext=B+[P]
arcs=[]
for i,j in combinations(range(n),2):
    if j-i in (1,n-1):continue
    l=B[i]+B[j];r=ext[i+1]+ext[j+1]
    arcs.append((l%P,r-l))
assert len(arcs)==35
cycle=[0,7,14,23,31,42,47,53,60,70,79,87,93,99,109,116,124,132]
witness=[]
for x,z in zip(cycle,cycle[1:]):
    r,l=min((x+(a-x)%P+w,x+(a-x)%P) for a,w in arcs)
    assert r==z==successor(B,P,x)
    witness.append((l%P,r-l))
assert len({x%P for x in cycle[:-1]})==17 and cycle[-1]==3*P
def contains(a,u):return 0<(u-a[0])%P<a[1]
dirs=[(F(x)-F(1,2))%P for x in cycle[1:]]
assert all(sum(contains(a,u) for u in dirs)>=3 for a in arcs)
assert max(sum(contains(a,F(j,2)) for a in witness) for j in range(2*P))==3
def exact_stab(arcs):
    best=len(arcs)
    for z in range(2*P):
        u=F(z,2);rest=[]
        for l,w in arcs:
            if contains((l,w),u):continue
            a=(l-u)%P;assert a+w<=P
            rest.append((a+w,a))
        rest.sort();last=-1;k=1
        for r,l in rest:
            if l>=last:last=r;k+=1
        best=min(best,k)
    return best
def exact_pack(arcs):
    best=0
    for u in range(P):
        rest=[]
        for l,w in arcs:
            a=(l-u)%P
            if a+w<=P:rest.append((a+w,a))
        rest.sort();last=-1;k=0
        for r,l in rest:
            if l>=last:last=r;k+=1
        best=max(best,k)
    return best
assert exact_stab(arcs)==6 and exact_pack(arcs)==5
print("Small stock n=10: 35 pair arcs; p=3 q=17; F=17/3 E=6 nu=5")
print("MATCH")
