"""Exact finite checks for the three-cap bound; no LP solver or floats."""
from collections import Counter
from fractions import Fraction as F
from itertools import combinations as comb
from random import Random


def edges(S):
    return {frozenset(e) for e in comb(S, 2)}


def sub(a, b):
    return tuple(x-y for x,y in zip(a,b))


def triple(u,v,w):
    a,b,c = u
    d,e,f = v
    g,h,i = w
    return a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)


def inspect(P, counts):
    # A strict trace determines a full-dimensional pointed cone of
    # homogeneous affine coefficients; on an extreme ray exactly three
    # labels tie, and arbitrary strict tie choices are realizable.
    S = frozenset(range(len(P)))
    N = len(S)
    cap = [set() for _ in range(4)]
    HE = {r:set() for r in [None,*S]}
    for i,j,k in comb(S,3):
        T = frozenset((i,j,k))
        U,V = sub(P[j],P[i]),sub(P[k],P[i])
        sg = {l:triple(U,V,sub(P[l],P[i])) for l in S-T}
        assert all(sg.values())
        for sign in [1,-1]:
            top = frozenset(l for l in sg if sign*sg[l] > 0)
            if len(top)>3: continue
            for m in range(4-len(top)):
                cap[len(top)+m].update(top.union(t) for t in comb(T,m))
            if not top:
                for r in (S-T)|{None}: HE[r].update(edges(T))
            elif len(top)==1: HE[next(iter(top))].update(edges(T))
    H = {r:frozenset().union(*HE[r]) for r in HE}
    assert all(len(HE[r]) == 3*len(H[r])-6 for r in H)
    B = H[None]
    assert B == frozenset().union(*cap[1])
    M = cap[2].union(*(edges(t) for t in cap[3]))
    # D1 counts hull edges seen after at most one deletion.
    D1 = set().union(*HE.values())
    assert D1<=M
    counts['M3>D1'] += int(M!=D1)
    A = {p:{i for i in B if p in H[i]} for p in S-B}
    critical = {frozenset((p,i)) for p in A for i in A[p]}
    assert critical|HE[None] == cap[2]
    pool = Counter(cap[2])
    for i in B:
        pool.update(HE[i]-cap[2])
    assert sum(pool.values()) == 6*len(B)-18+sum(5*len(A[p])-len(A[p])**2 for p in A)
    assert set(pool)<=M
    demand, refunds = set(), Counter()
    for p in A:
        a = len(A[p])
        D = {t-{p} for t in cap[3] if p in t and not t.intersection(A[p])}
        V = frozenset().union(*D)
        assert a <= 3 and len(V) <= (6,4,2,0)[a]
        counts['a='+str(a)] += 1
        possible = {frozenset((p,x)) for x in V}
        assert possible<=M
        unpaid = possible-set(pool)
        demand.update(unpaid)
        assert len(unpaid) <= (6,2,1,0)[a]
        if D:
            counts['nonempty_graph_a='+str(a)] += 1
        for i in A[p]:
            assert all(any(frozenset((p,x)) in HE[i] for x in d) for d in D)
        if a==2 and unpaid:
            credit, = possible-unpaid
            refunds[credit] += 1
            counts['refunds'] += 1
    assert demand == M-set(pool)
    assert all(v==1 and pool[e]>=2 for e,v in refunds.items())
    assert len(M) <= 6*N-18
    counts['sets'] += 1
    counts['tight'] += int(len(M)==6*N-18)
    return len(M)


def moment():
    p = lambda b:(1-b)**13*(1+13*b)-F(13,20)
    lo = F(87505673352437212,10**18)
    hi = lo+F(1,10**18)
    assert p(F(7,80)) > p(lo) > 0 > p(hi)
    assert 3*(1-lo)<F(2737482979943,10**12)
    print('depth root in',lo,hi,'gap < 2.737482979943')


def equality_check():
    # EGSW Table 4. Each subsequent step stacks near a degree-3
    # vertex, splitting the projected directions around one edge.
    P = [(-3,-3,-2),(-2,-3,-3),(-3,-2,-3),(-3,0,3),(3,-3,0),
         (0,3,-3),(-2,-1,2),(2,-2,-1),(-1,2,-2)]
    counts = Counter()
    assert inspect(P,counts)==36
    for l in range(6,13):
        v = P[l]
        B = set()
        for j,k in comb(P,2):
            if v in (j,k): continue
            signs = [triple(sub(j,v),sub(k,v),sub(t,v))
                     for t in P if t not in (v,j,k)]
            if min(signs)>0 or max(signs)<0:
                B.update([j,k])
        assert len(B)==3
        a,b,c = [sub(q,v) for q in sorted(B)]
        ratios = sorted(F(triple(a,sub(t,v),c),triple(a,b,sub(t,v)))
                        for t in P if t!=v and t not in B)
        m = len(ratios)//2
        f,g = ratios[m-1:m+1]
        y,z = f.numerator+g.numerator, f.denominator+g.denominator
        t = 1 if l<10 else 2
        x = (t*max(y,z))//10+1
        d = max(x,y,z)*100**t
        P = [tuple(d*q for q in u) for u in P]
        P.append(tuple(d*s-x*i+y*j+z*k for s,i,j,k in zip(v,a,b,c)))
        assert inspect(P,counts)==6*len(P)-18
    assert counts['tight']==8 and not counts['M3>D1']
    print('tight convex examples n=9..16 verified, M3(16)=78')


def main():
    moment()
    equality_check()
    counts = Counter()
    for n in [11,12,16,24]:
        m = inspect([(i,i*i,i**3) for i in range(n)],counts)
        print('moment curve', n, m, 'bound',6*n-18)
    rng = Random(7816)
    for z in range(600):
        n = 11 + z%7
        P = [tuple(rng.randint(-10**6,10**6) for _ in range(3)) for _ in range(n)]
        inspect(P,counts)
    assert counts['refunds'] and counts['M3>D1']
    print('exact checks',dict(sorted(counts.items())))


if __name__ == '__main__':
    main()
