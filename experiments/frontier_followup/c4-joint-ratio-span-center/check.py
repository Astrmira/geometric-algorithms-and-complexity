"""Exact finite controls for the joint ellipse bounds; Python 3.10+ stdlib."""
from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product


def check_partition(w, width, stats):
    """Outer pieces charged to first/last; inner cuts at repeats."""
    cuts = [0]
    ends = {i for i,a in enumerate(w) if a not in w[:i] or a not in w[i+1:]}
    for h,i in enumerate(sorted(ends), 1):
        if h % width == 0:
            cuts.append(i+1)
    if cuts[-1] != len(w):
        cuts.append(len(w))
    assert len(cuts)-1 <= 2*len(set(w))//width+1
    local = set()
    for i,j in zip(cuts,cuts[1:]):
        piece = w[i:j]
        alphabet = set(piece)
        assert len(alphabet) <= 2*width
        blocks, seen = 1, set()
        for pos in range(i,j):
            a = w[pos]
            if a in seen:
                assert pos-1 in ends
                blocks += 1
                seen = set()
            seen.add(a)
        assert blocks <= 2*len(alphabet)+1
        stats['inner blocks'] += blocks
        for left,right in product(range(2),repeat=2):
            cls = {a for a in alphabet
                   if (a in w[:i]) == left and (a in w[j:]) == right}
            seq = [a for a in piece if a in cls]
            flat = [a for h,a in enumerate(seq) if not h or seq[h-1]!=a]
            assert len(seq)-len(flat) <= blocks-1
            stats['duplicate cost'] += len(seq)-len(flat)
            if left and right:
                assert len(flat) <= len(cls)
            elif left or right:
                assert len(flat) <= 2*len(cls)
            else:
                assert not local.intersection(cls)
                local |= cls


def words():
    # Restricted-growth naming, no adjacent repeats.  Prune on the first
    # forbidden alternating projection; check all surviving prefixes.
    totals, extrema = Counter(), Counter()
    stats = Counter()

    def visit(w, m, runs):
        n = len(w)
        totals[m] += 1
        cliques = {(a,) for a in range(m)}
        edges = {pair for pair, (k, _) in runs.items() if k == 4}
        for k in range(2, m + 1):
            for T in combinations(range(m), k):
                if all(pair in edges for pair in combinations(T, 2)):
                    cliques.add(T)
        om = max(map(len, cliques))
        extrema[m, om] = max(extrema[m, om], n)
        left = set()
        formation = 0
        for i in range(n):
            here = set()
            right = Counter(w[i:])
            for a in w[i:]:
                right[a] -= 1
                if not right[a]:
                    del right[a]
                here.add(a)
                mid = tuple(sorted((left & here).intersection(right)))
                assert not mid or mid in cliques
                formation = max(formation,len(mid))
                if len(mid) >= 2:
                    # Three permutations induced by any such interval
                    # have a forced reversal in the middle.
                    for u,v in combinations(mid,2):
                        assert (w.index(u)<w.index(v)) == (w[::-1].index(u)>w[::-1].index(v))
                        assert (w.index(u)<w.index(v)) != (w.index(u,i)<w.index(v,i))
                stats['intervals'] += 1
                stats['nontrivial middle'] += (len(mid) >= 2)
            left.add(w[i])
        assert formation <= om
        check_partition(w, max(1, formation), stats)
        stats['formation < clique'] += max(1,formation) < om
        if m == 6 and n >= 11:
            return
        for a in range(min(m+1, 6)):
            if a == w[-1] or (a == 5 and n >= 11):
                continue
            new = runs.copy()
            for b in range(max(a+1, m)):
                if a == b:
                    continue
                key = min(a,b), max(a,b)
                # When a is fresh, the older b's projection was b.
                k, last = runs.get(key, (1,b))
                k += (a != last)
                if k == 5:
                    break
                new[key] = (k,a)
            else:
                visit(w+(a,), max(m, a+1), new)

    visit((0,), 1, {})
    assert all(extrema[i,1] == 2*i-1 for i in range(1, 7))
    print('DS words (n letters: counts), complete n<=5; n=6 length<=11',
          dict(sorted(totals.items())))
    print('length maxima (alphabet, clique)', dict(sorted(extrema.items())))
    print('charge checks', dict(sorted(stats.items())))


def nu(u):
    return (u & -u).bit_length()-1


def table(d, dual):
    """Return test sites, ellipses, and a cell-vs-label predicate.
    All coordinates are rationals; ratios here are horizontal / vertical."""
    N = 1 << d
    labels = [(i,a,b) for i in range(d+1)
              for a in range(0, N >> i, 2)
              for b in range(0, 1 << i, 2)]
    cells = list(product(range(N), repeat=2))
    assert len(labels)*4 == (d+3)*N

    def inc(cell, lab):
        x, y = cell
        i, a, b = lab
        return (x >> i, y >> (d-i)) == (a,b)

    if dual:
        X = [sum(2*8**i*((u >> i) & 1) for i in range(d)) for u in range(N)]
        Y = [sum(2*8**i*((u >> i) & 1) for i in range(d)) for u in range(N)]
        pts = [(X[x],Y[y]) for x,y in cells]
        ell = [(X[a << i],Y[b << (d-i)],8**i,8**(d-i)) for i,a,b in labels]
        assert len({F(a,b) for _,_,a,b in ell}) == d+1
        assert all(F(1, 8**d) <= F(a,b) <= 8**d for _,_,a,b in ell)
        return pts, ell, [[inc(c,l) for l in labels] for c in cells]

    G = [16*8**i for i in range(d+1)]
    A, Z = [F(1)], [0]
    for j in range(1,N):
        Z.append(Z[-1] + G[nu(j)])
        A.append(A[-1] + F(1, 1 << (G[d-nu(j)]//4)))
    for j in range(d+1):
        for u in range(0,N,1 << j):
            assert 6*(Z[u+(1 << j)-1] - Z[u]) < G[j]
    B = [F(1 << z) for z in Z]
    ell = [(A[a], B[t]**2, 1, B[t]**2) for a,t in cells]
    pts = []
    for i,a,b in labels:
        j = d-i
        u, w, z = a << i, b << j, ((b+1) << j)-1
        Y = B[w] / (1 << (G[j]//2))
        pts.append((A[u]-Y/(4*B[z]), Y*Y))
    assert len({F(a,b) for _,_,a,b in ell}) == N
    assert all(F(1, 4**(G[-1]//6+1)) < F(a,b) <= 1 for _,_,a,b in ell)
    return pts, ell, [[inc(c,l) for c in cells] for l in labels]


def blocks():
    for d in range(1,4):
        for dual in (False, True):
            pts, ell, truth = table(d, dual)
            assert len(set(pts)) == len(pts)
            assert len(set(ell)) == len(ell)
            H = 1 + max([abs(y) for _,y in pts]+[abs(y)+b for _,y,_,b in ell])
            # Vertical replication preserves the center budget, horizontal
            # replication need not. Compute the contrast with a large shift.
            W = 1+max(abs(x) for x,_,_,_ in ell)
            X = {x for x,_,_,_ in ell}
            assert len(X) <= (1 << d)
            assert len({x+3*copy*W for x in X for copy in range(3)}) == 3*len(X)
            triples = [(x,y+3*copy*H,copy,i) for i,(x,y) in enumerate(pts)
                       for copy in range(3)]
            queries = [(h,k+3*copy*H,a,b,copy,j) for j,(h,k,a,b) in enumerate(ell)
                       for copy in range(3)]
            assert {q[0] for q in queries} == X
            signs = 0
            for x,y,g,i in triples:
                for h,k,a,b,f,j in queries:
                    z = (x-h)**2*b*b+(y-k)**2*a*a-(a*b)**2
                    assert z and (z < 0) == (g == f and truth[i][j])
                    signs += 1
            cells = truth if dual else list(zip(*truth))
            masks = [sum(1 << i for i,v in enumerate(row) if v) for row in cells]
            M, N = len(cells[0]), 1 << d
            heavy = [v for v in masks if N*v.bit_count() > M]
            ruled_out = 0
            for buy in range(1 << M):
                if 2*buy.bit_count() < M:
                    assert any(not (v & buy) for v in heavy)
                    ruled_out += 1
            print('dual' if dual else 'primal', 'd', d, 'signs',signs,
                  'ratios', len({F(a,b) for _,_,a,b in ell}),
                  'x centers',len(X),'small purchases excluded',ruled_out)


def guard():
    # Same x-center need not exclude ABAB on a whole turn.
    E = [(2,1),(1,2)]
    turns = [(3,0),(0,3),(-3,0),(0,-3)]  # twice the tested point
    w = [tuple(i for i,(a,b) in enumerate(E)
               if x*x*b*b+y*y*a*a < 4*a*a*b*b) for x,y in turns]
    assert w == [(0,),(1,),(0,),(1,)]
    print('whole-turn negative control', w)


if __name__ == '__main__':
    assert __debug__, 'do not disable assertions'
    words()
    guard()
    blocks()
