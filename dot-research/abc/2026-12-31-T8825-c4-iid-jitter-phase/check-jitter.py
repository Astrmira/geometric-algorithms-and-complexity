# Exact rational physical-neighbor/matching/packing controls.
# These controls are not statistical proof of the asymptotic rate.
from fractions import Fraction as F
from itertools import combinations
from random import Random
from math import ceil
rng=Random(78231)
C=dict(static_stocks=0,static_cells=0,critical_short_cells=0,
       critical_grid_pairs=0,close_triple_witnesses=0,matching_banks=0,
       independent_pair_opportunities=0,critical_annulus_pairs=0,
       critical_disjoint_bins=0,supercritical_good_centers=0,
       supercritical_bin_pairs=0,supercritical_disjoint_bins=0,
       resampling_checks=0,local_pattern_pairs=0)

def physical(xi):
    n=len(xi);P=F(n)
    X=[F(i)+v for i,v in enumerate(xi)]
    pts=sorted((x%P,i) for i,x in enumerate(X))
    assert len({x for x,i in pts})==n
    cells={};rank={}
    for k,(x,i) in enumerate(pts):
        prev,ip=pts[k-1] if k else (pts[-1][0]-P,pts[-1][1])
        nxt,inn=pts[k+1] if k<n-1 else (pts[0][0]+P,pts[0][1])
        assert prev<x<nxt
        labels=[]
        for v,j in [(prev,ip),(x,i),(nxt,inn)]:
            r=(v-X[j])/P;assert r.denominator==1
            labels.append(j+n*int(r))
        cells[i]=((prev+x)/2,(nxt+x)/2,prev,nxt,tuple(labels))
        rank[i]=k
    return P,cells,rank

def allowed(i,j,rank,P):
    return (rank[i]-rank[j])%int(P) not in (0,1,int(P)-1)

def arc(i,j,cells,P):
    l,r,*_=cells[i];a,b,*_=cells[j]
    return ((l+a)%P,r+b-l-a)

def contains(a,x,P):return 0<(x-a[0])%P<a[1]
def disjoint(A,P):
    A=sorted(A);return all(a+w<=b for (a,w),(b,v) in zip(A,A[1:])) and A[-1][0]+A[-1][1]<=A[0][0]+P

def short_anchor(cell):
    l,r,L,R,inds=cell
    assert r-l<F(1,2) and max(inds)-min(inds)==2
    s=min(inds)+1;assert L<=s<=R and s-2*(r-l)<=l<r<=s+2*(r-l)
    return s

def hit_geometric(l,w,s,P):
    h=F(1)
    while h>w:h/=2
    assert h<=w<2*h
    return any(contains((l,w),F(s)+j*h/2,P) for j in range(-8,9))

def cycspan(vals,n):
    vs=sorted(x%n for x in vals)
    gaps=[b-a for a,b in zip(vs,vs[1:])]+[vs[0]+n-vs[-1]]
    return n-max(gaps)

# Independently reconstruct all physical sorted cells in static rational
# jitter banks. Critical grid control actually tests all pair requests.
for delta in [F(1),F(3,2),F(2),F(3)]:
    for n in [12,24,48,75]:
        for t in range(8):
            while True:
                xi=[F(rng.randrange(-int(10000*delta),int(10000*delta)+1),10000) for i in range(n)]
                if len({(i+x)%n for i,x in enumerate(xi)})==n:break
            P,V,rank=physical(xi);C['static_stocks']+=1;C['static_cells']+=n
            if delta==1:
                anchor={}
                for i,cell in V.items():
                    if cell[1]-cell[0]<F(1,2):
                        anchor[i]=short_anchor(cell);C['critical_short_cells']+=1
                for i,j in combinations(range(n),2):
                    if not allowed(i,j,rank,P):continue
                    a=arc(i,j,V,P)
                    if i in anchor and j in anchor:
                        assert hit_geometric(*a,anchor[i]+anchor[j],P)
                    else:
                        # Exact periodic mesh of spacing 1/4.
                        x=F(a[0]*4//1+1,4)
                        assert contains(a,x,P)
                    C['critical_grid_pairs']+=1
            else:
                for h in [F(1,10),F(1,5),F(2,5)]:
                    for i,cell in V.items():
                        if cell[1]-cell[0]>=h:continue
                        inds=cell[-1]
                        assert len({j%n for j in inds})==3
                        assert max(inds)-min(inds)<=2*delta+2*h
                        positions=[F(j)+xi[j%n] for j in inds]
                        assert max(positions)-min(positions)<2*h
                        C['close_triple_witnesses']+=1

# Combinatorial independent sum-residue matching banks.
def dist(i,j,n):return min((i-j)%n,(j-i)%n)
def match(n,s,R):
    pairs=[(i,(s-i)%n) for i in range(n) if i<(s-i)%n and dist(i,(s-i)%n,n)>2*R]
    used=set();bank=[]
    for i,j in pairs:
        N={(c+r)%n for c in (i,j) for r in range(-R,R+1)}
        assert len(N)==4*R+2
        if not used.intersection(N):bank.append((i,j));used.update(N)
    assert len(bank)*(8*R+2)>=len(pairs)
    assert len(used)==len(bank)*(4*R+2)
    return bank
for R in [1,2,4,6,9]:
    for n in [101,200,501]:
        for s in range(n):
            bank=match(n,s,R);C['matching_banks']+=1;C['independent_pair_opportunities']+=len(bank)

# Actual critical narrow triples at multiple geometric scales;
# enumerate every same-scale actual request, choose one per residue and
# scale, and check their genuine physical windows are disjoint.
n=384;xi=[F(0)]*n;chosen={};hs=[F(1,200*16**r) for r in range(5)]
for k,i in enumerate(range(0,n,4)):
    h=hs[k%len(hs)];chosen[i]=h
    xi[(i-1)%n]=1-F(3,20)*h;xi[i]=F(21,20)*h;xi[(i+1)%n]=-1+F(61,20)*h
P,V,rank=physical(xi);bins={}
for i,j in combinations(chosen,2):
    if chosen[i]!=chosen[j]:continue
    h=chosen[i];assert allowed(i,j,rank,P)
    a=arc(i,j,V,P);s=(i+j)%n
    off=(a[0]-s)%P
    assert F(7,10)*h<off and off+a[1]<F(43,10)*h
    assert (short_anchor(V[i])+short_anchor(V[j]))%n==s
    bins[s,h]=a;C['critical_annulus_pairs']+=1
assert disjoint(list(bins.values()),P);C['critical_disjoint_bins']+=len(bins)

# Supercritical isolated motifs and changed-bin bounds under actual resampling.
def good_pattern(xi,i,delta,h,a0,R):
    n=len(xi);T=int(a0/(8*h))
    if any(abs(xi[(i+r)%n])>F(1,10) for r in range(-R,R+1) if abs(r)>1):return None
    for t in range(-T,T+1):
        z=8*h*t
        if (abs(xi[(i-1)%n]-(1+z-h))<=h/10 and
            abs(xi[i]-z)<=h/10 and
            abs(xi[(i+1)%n]-(-1+z+h))<=h/10):
            return t
    return None
def occ(xi,delta,h,a0,R):
    n=len(xi);P,V,rank=physical(xi);T=int(a0/(8*h))
    good={i:t for i in range(n) if (t:=good_pattern(xi,i,delta,h,a0,R)) is not None}
    bins={}
    for i,t in good.items():
        l,r,L,Rpos,inds=V[i];s= i+8*h*t
        # lift midpoint near the actual motif anchor.
        q=(l-s+P/2)//P;l-=q*P;r-=q*P
        assert s-F(3,5)*h<=l<r<=s+F(3,5)*h
    for (i,t),(j,u) in combinations(good.items(),2):
        if dist(i,j,n)<=2*R or abs(t+u)>T:continue
        assert allowed(i,j,rank,P)
        a=arc(i,j,V,P);s=(i+j)%n;v=t+u;target=s+8*h*v
        delta0=(a[0]-target+P/2)%P-P/2
        assert -2*h<delta0 and delta0+a[1]<2*h
        bins[s,v]=a;C['supercritical_bin_pairs']+=1
    if bins:assert disjoint(list(bins.values()),P)
    return good,bins

for delta in [F(3,2),F(2),F(3)]:
    n=600;R=ceil(delta)+3;h=F(1,200);a0=min((delta-1)/4,F(1,10));T=int(a0/(8*h))
    xi=[F(0)]*n;design=[]
    for k,i in enumerate(range(R,n-R,2*R+3)):
        t=k%(2*T+1)-T;z=8*h*t;design.append(i)
        xi[i-1]=1+z-h;xi[i]=z;xi[i+1]=-1+z+h
    g,b=occ(xi,delta,h,a0,R);assert set(design)<=set(g)
    C['supercritical_good_centers']+=len(g);C['supercritical_disjoint_bins']+=len(b)
    # Replace one offset, recompute all true physical cells and occupancy.
    for t in range(28):
        i=(rng.choice(design)+rng.choice([-1,0,1,R]))%n if t<20 else rng.randrange(n)
        xnew=xi[:];xnew[i]=F(rng.randrange(-int(10000*delta),int(10000*delta)+1),10000)
        if len({(j+x)%n for j,x in enumerate(xnew)})<n:continue
        gg,bb=occ(xnew,delta,h,a0,R)
        changed={j for j in set(g)|set(gg) if g.get(j)!=gg.get(j)}
        assert all(dist(i,j,n)<=R for j in changed)
        assert len(set(b)^set(bb))<=len(changed)*(len(g)+len(gg))
        C['resampling_checks']+=1

# Interior tolerance patterns in both subcritical regimes, with actual
# neighborhood reconstruction under arbitrary offsets outside protected cells.
for delta in [F(3,10),F(9,25),F(2,5),F(3,4),F(7,8)]:
    n=120;R=1 if delta<F(1,2) else 2
    for t in range(50):
        s=rng.randrange(n);i,j=match(n,s,R)[0]
        xi=[F(rng.randrange(-int(10000*delta),int(10000*delta)+1),10000)
            for k in range(n)]
        a=delta*F(3,4);c=-a;b=F(rng.randrange(-9,10),10)*a
        if not (1+b-a>0 and 1+c-b>0):continue
        for k in [i,j]:
            xi[(k-1)%n]=a;xi[k]=b;xi[(k+1)%n]=c
            if R==2:xi[(k-2)%n]=xi[(k+2)%n]=F(0)
        if len({(j+x)%n for j,x in enumerate(xi)})<n:continue
        P,V,rank=physical(xi)
        for k in [i,j]:
            l,r,*_=V[k];assert (l-(k-F(1,2)+(a+b)/2))%P==0
            assert r-l==1+(c-a)/2
        assert allowed(i,j,rank,P)
        L,W=arc(i,j,V,P)
        assert L==(s-1+a+b)%P and W==2+c-a
        C['local_pattern_pairs']+=1

print("Exact physical controls:",C)
print("MATCH")
