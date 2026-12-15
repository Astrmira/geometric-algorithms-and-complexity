"""Finite checks for dual-ordered.md; Python standard library only."""
from bisect import bisect_right
from fractions import Fraction as Q
from math import isqrt
from random import Random


def dyadic_list(a):
    """Every aligned block with a successor has width <= the next gap."""
    m = 1
    while m < len(a):
        for u in range(m, len(a), m):
            assert a[u-1]-a[u-m] <= a[u]-a[u-1]
        m *= 2


def extract(a):
    """Construct a witness whose length itself obeys (3)."""
    if len(a) == 1:
        return a, 0
    spine = []
    x = a
    while len(x) > 1:
        cut = bisect_right(x, (x[-1]+x[0])//2)
        left, right = x[:cut], x[cut:]
        spine.append(extract(right))
        x = left
    best = x
    turns = max(r for _, r in spine)+1
    for k in (0, 1):
        z = []
        for block, _ in reversed(spine[k::2]):
            m = len(block)
            z = z[:len(z)//m*m]+block
            dyadic_list(z)
        if z:
            prefix = z[:1 << (len(z).bit_length()-1)]
            if len(prefix) > len(best):
                best = prefix
    assert len(a) <= 17**turns * len(best)**2
    return best, turns


def tree_tests():
    N = 14
    for mask in range(1, 1 << N):
        extract([j for j in range(N) if (mask >> j) & 1])
    rng = Random(20261215)
    for size in (31, 64, 128, 513):
        for _ in range(16):
            a = [0]
            for j in range(1, size):
                a.append(a[-1]+2**rng.randrange(80))
            extract(a)
            extract([-v for v in a[::-1]])
    print("tree checks: nonempty subsets", 2**N-1, "irregular lists", 128)


def read(i, d, weights):
    return sum((i >> (d-j) & 1)*weights[j] for j in range(1, d+1))


def blocks(d):
    n = 1 << d
    for i in range(d+1):
        j = d-i
        for s in range(0, n, 2**i):
            for l in range(0, n, 2**j):
                yield i, j, s, l


def floor(x, scale):
    return x.numerator*scale//x.denominator


def sqrt(x, scale):
    return Q(isqrt(floor(x, scale**2)), scale)


def integer(x, scale):
    out = floor(x, scale)
    assert out == x*scale
    return out


def square_dist(a, b):
    return sum((x-y)**2 for x, y in zip(a, b))


def certify(tag, d, D, A, eta, pole, coords, balls, scale):
    n = 1 << d
    points = {k: tuple(floor(x, scale) for x in z) for k, z in coords.items()}
    anchor = tuple(integer(x, scale) for x in pole)
    assert len(set(points.values())) == n*n
    assert all(square_dist(pt, anchor) <= integer(D/2, scale)**2 for pt in points.values())
    total = hits = 0
    radii = set()
    for (i, j, s, l), (c, r) in balls.items():
        assert 1 <= r <= 2
        radii.add(r)
        center = tuple(floor(x, scale) for x in c)
        assert square_dist(center, (0, 0, 0)) <= integer(A/2, scale)**2
        lo, hi = integer(r-eta, scale)**2, integer(r+eta, scale)**2
        for (x, y), pt in points.items():
            hit = s <= x < s+2**i and l <= y < l+2**j
            dist = square_dist(center, pt)
            assert (dist <= lo if hit else dist >= hi)
            hits += hit
            total += 1
    assert hits == (d+1)*n*n and total == (d+1)*n**3
    print(tag, "depth", d, "radii", len(radii), "fraction bits", scale.bit_length()-1,
          "certified", total, "hits", hits)


def revolution(d, extra=0):
    A = Q(1, 8)
    D = Q(1, 4)
    R = Q(3, 2)
    shifts = [24*i + (extra if i else 0) for i in range(d+1)]
    m = [A/2**(6+k) for k in shifts]
    g = m[-1]
    eta = D**2*g/2**(256*d)
    scale = 2**(eta.denominator.bit_length()+8)
    e = [(9+k+1)//2 for k in shifts]
    L = [Q(1, 4**j) for j in e]
    assert all(l <= u < 4*l for u, l in zip(m, L))
    rho = D/64
    x = [rho*32**j/2**(e[d]-e[d-j]) for j in range(d+1)]
    y = [rho*32**(d-i)/2**(e[d]-e[0]) for i in range(d+1)]
    a = [read(s, d, x) for s in range(1 << d)]
    b = [read(t, d, y) for t in range(1 << d)]

    def phi(k, u, v):
        w = m[0]+k*(1-u*u)/(1+u*u)
        return w*(1-v*v)/(1+v*v), w*2*v/(1+v*v), k*2*u/(1+u*u)

    pts = {(s, t): phi(R, u, v) for s, u in enumerate(a) for t, v in enumerate(b)}
    balls = {}
    for i, j, s, l in blocks(d):
        alpha = L[i]*x[j]**2
        assert alpha == L[0]*y[i]**2
        balls[i, j, s, l] = phi(m[i]+alpha/4, a[s], b[l]), R-m[i]
    certify("revolution", d, D, A, eta, (R+m[0], 0, 0), pts, balls, scale)


def ordered(d, shape):
    n = 1 << d
    A, D, R = Q(1, 8), Q(1, 4), Q(3, 2)
    # For a dyadic ruler, gap at k is proportional to 4^valuation_2(k).
    # With a factor 2^1000 in mid-list, exterior and interior scales diverge.
    if shape == "ruler":
        gaps = [(j & -j)**2 for j in range(1, n)]
    elif shape == "lacunary":
        gaps = [2**(61*j) for j in range(n-1)]
    else:
        assert shape == "jump"
        gaps = [(j & -j)**2 * (2**1000 if j >= n//2 else 1) for j in range(1, n)]
    g = A/2**(6+sum(gaps).bit_length())
    rs = [R]
    for gap in gaps:
        rs.append(rs[-1]+g*gap)
    dyadic_list(rs)
    assert rs[-1]-rs[0] <= A/64
    eta = D**2*g/2**(256*d)
    scale = 2**(eta.denominator.bit_length()+8)
    work = 64*scale
    sig = D/2**(16*d)
    v = [Q(1, 2**(32*d+8*i)) for i in range(d+1)]
    x = [Q(1, 2**(8*j)) for j in range(d+1)]
    a = [read(s, d, x) for s in range(n)]
    V = [read(t, d, v) for t in range(n)]
    A2 = R**2+Q(1, 4)

    def root(linear, const):
        # Positive-branch root of A2*q^2+linear*q+const=0.
        return Q(floor((sqrt(linear**2-4*A2*const, work)-linear)/(2*A2), work), work)

    q, H = [Q(0)], [Q(0)]
    for t in range(1, n):
        w = (V[t]+V[t-1])/2
        qt = root(2*R**2-sig**2*w, R**2-rs[t]**2-sig**2*(H[-1]-q[-1]*w))
        assert (rs[t]-rs[t-1])/6 <= qt-q[-1] <= 3*(rs[t]-rs[t-1])
        H.append(H[-1]+(qt-q[-1])*w)
        q.append(qt)

    pts = {}
    for s in range(n):
        for t in range(n):
            G = q[t]*V[t]-H[t]
            c0 = a[s]**2+sig**2*V[t]**2-G
            lin = 1+2*sig**2*V[t]
            T = 2*c0/(lin+sqrt(lin**2-4*sig**2*(1+1/(4*R**2))*c0, work))
            pts[s, t] = (sig*a[s], sig**2*(T-V[t]), R-sig**2*T/(2*R))
    balls = {}
    for i, j, s, l in blocks(d):
        X, u = a[s], l+2**j-1
        p = max(g/6, q[u]-q[l])
        alpha = p*v[i]
        lam = alpha/x[j]**2
        c0 = R**2*(1-lam)**2+sig**2*lam**2*X**2-rs[u]**2
        c0 -= sig**2*(lam*X**2+H[u]-alpha/64)
        qt = root(2*R**2*(1-lam), c0)
        assert q[u] <= qt <= q[u]+8*lam
        c = sig*lam*X, -qt/2, R*(lam-qt)
        balls[i, j, s, l] = c, rs[u]
    certify(shape, d, D, A, eta, (0, 0, R), pts, balls, scale)


if __name__ == "__main__":
    tree_tests()
    for depth in range(1, 5):
        revolution(depth)
        ordered(depth, "ruler")
    revolution(3, 1511)
    ordered(4, "jump")
    ordered(4, "lacunary")
