"""Integer and rational checks of the interpolation lemma in note 59."""

from fractions import Fraction as Q
from itertools import combinations
from math import comb, isqrt, lcm, prod


def require(h, msg):
    if not h:
        raise ArithmeticError(msg)


def ceil_sqrt(q):
    scale = 10**9
    num = q.numerator*scale**2
    return Q(1+isqrt((num-1)//q.denominator), scale)


def check(n, k, low, sizes, factors):
    t = len(sizes)
    require(t and 2*t < n-k+1 and 0 <= low < k, "level")
    require(len(set(sizes)) == t and min(sizes) > k and max(sizes) <= n, "nodes")
    for s, f in zip(sizes, factors, strict=True):
        require(f > 0 and f*f*comb(s, low) >= comb(k-1, low), "extension bound")
    coeff = [prod(Q(a-low, a-b) for a in sizes if a != b) for b in sizes]
    for j in range(t):
        require(sum(x*z**j for x, z in zip(coeff, sizes)) == low**j, "interpolation")
    cost = [abs(x)*f for x, f in zip(coeff, factors)]
    L = sum(cost)
    require(L*L < k-low, "insufficient slack")
    weights = {low: Q(1)}
    weights.update({s: L*c/(s-k) for s, c in zip(sizes, cost)})
    mean = sum(s*p for s, p in weights.items()) / sum(weights.values())
    require((mean-k)*sum(weights.values()) == low-k+L*L < 0, "objective")
    print(f"n={n}, k={k}, degree={2*t}, strict feasible objective={float(mean):.9f}")
    return weights


def check_psd(matrix):
    """Exact symmetric elimination on a positive multiple of the matrix."""
    common = lcm(*(e.denominator for row in matrix for e in row))
    H = [[int(e*common) for e in row] for row in matrix]
    prev = 1
    for i, row in enumerate(H):
        pivot = row[i]
        require(pivot >= 0, "negative principal pivot")
        if pivot == 0:
            require(not any(row[i:]), "nonzero entry at a null pivot")
            continue
        for j in range(i+1, len(H)):
            for h in range(j, len(H)):
                v, r = divmod(pivot*H[j][h]-H[j][i]*row[h], prev)
                require(r == 0, "non-integral elimination")
                H[j][h] = H[h][j] = v
        prev = pivot


def small(n, k, low, sizes):
    r = [ceil_sqrt(Q(comb(k-1, low), comb(s, low))) for s in sizes]
    weights = check(n, k, low, sizes, r)
    t = len(sizes)
    moments = [sum(p*comb(s, j) for s, p in weights.items())/comb(n, j)
               for j in range(2*t+1)]
    # Every demand is equivalent by a permutation of the n indices.
    e = (1 << (n-k+1))-1
    ids = [sum(1 << x for x in A) for j in range(t) for A in combinations(range(n), j)]

    def entry(T):
        inside = (T & e).bit_count()
        h = T.bit_count()
        return (inside-1)*moments[h] + (n-k+1-inside)*moments[h+1]

    check_psd([[entry(a | b) for a in ids] for b in ids])
    print(f"  exact PSD check of the {len(ids)} by {len(ids)} localizing matrix")


def large(n, k):
    if k < 64:
        t = isqrt(n//(128*(k+1)))
        sizes = [(k+1)*(1+128*j*j) for j in range(t)]
        check(n, k, 0, sizes, [Q(1)]*t)
        return
    low, m = k//2, (k+31)//32
    b = isqrt((n-low)*k)//256
    js = range(m, b+1)
    sizes = [low+(65536*j*j)//k for j in js]
    require((1024*len(js))**2 >= n*k >= (256*len(js))**2, "level range")
    check(n, k, low, sizes, [Q(m, 8*j)**low for j in js])


if __name__ == "__main__":
    small(7, 3, 2, (4, 7))
    small(11, 4, 3, (5, 8, 11))
    for n, k in ((65536, 2), (65536, 63), (32768, 64), (65539, 65),
                 (128001, 119), (1048576, 127), (1048576, 512)):
        large(n, k)
