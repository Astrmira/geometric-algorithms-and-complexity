from itertools import combinations

def cuts(edges,n):
    return max((sum(i<a<=j for i,j in edges) for a in range(1,n)),default=0)

def stable_sets(edges,n):
    fm=[(1<<i)|(1<<j) for i,j in edges]
    return [mask for mask in range(1<<n)
            if all(mask & edge != edge for edge in fm)]

def ceiling(H):
    s=1
    while ((s+1)**2)//4<=H:s+=1
    return s

total=0
for n in range(1,7):
    pairs=list(combinations(range(n),2))
    best=[100]*(n+1)
    for incidence in range(1<<len(pairs)):
        edges=[p for i,p in enumerate(pairs) if incidence>>i&1]
        H=cuts(edges,n)
        S=stable_sets(edges,n)
        alpha=max(x.bit_count() for x in S)
        S=set(S)
        def chi(mask):
            if mask in memo:return memo[mask]
            bit=mask&-mask
            j=mask
            best=n
            while j:
                if j&bit and j in S:
                    best=min(best,1+chi(mask^j))
                j=(j-1)&mask
            memo[mask]=best
            return best
        memo={0:0}
        assert chi((1<<n)-1)<=ceiling(H)
        assert alpha>=(n+ceiling(H)-1)//ceiling(H)
        for r in range(alpha,n+1):best[r]=min(best[r],H)
        total+=1
    assert best[1:]==[((n+r-1)//r)**2//4 for r in range(1,n+1)]
    print("n",n,"minimum ordered loads",best[1:])
print("all graphs",total)

from random import Random
rng=Random(2311)
leafs=[(i,j) for i in range(3) for j in range(4)]
sizes={p: 5+((p[0]+2*p[1])%4) for p in leafs}
def chain(k):
    indices=sorted(rng.sample(range(k),rng.randint(2,k)))
    return set(zip(indices,indices[1:]))
menus={}
for p,q in combinations(leafs,2):
    d=int(p[0]==q[0])
    # One genuinely partner-dependent chain on each endpoint, asymmetric
    # independently chosen, with an inherited label order on that endpoint.
    menus[p,q,d]=chain(sizes[p]),chain(sizes[q])
allpairs={p:[set(),set()] for p in leafs}
for (p,q,d),(U,V) in menus.items():
    allpairs[p][d].update(U)
    allpairs[q][d].update(V)
chosen={}
for p,(U,V) in allpairs.items():
    h=cuts(U,sizes[p])+cuts(V,sizes[p])
    x=max(stable_sets(U|V,sizes[p]),key=int.bit_count)
    assert x.bit_count()>=(sizes[p]+ceiling(h)-1)//ceiling(h)
    chosen[p]=x
tetrahedra=0
for (p,q,d),(U,V) in menus.items():
    for i,j in U:
        for a,b in V:
            tetrahedra+=1
            assert not (chosen[p]>>i&chosen[p]>>j&chosen[q]>>a&chosen[q]>>b&1)
print("asymmetric fixture",len(leafs),"leaves",tetrahedra,"witnesses",
      sum(x.bit_count() for x in chosen.values()),"retained labels")
