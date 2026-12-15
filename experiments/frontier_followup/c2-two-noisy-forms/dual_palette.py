"""Exact physical margins for the two dual-palette constructions."""
from fractions import Fraction as Q
from math import isqrt


def bits(s, d):
    return [(s >> j) & 1 for j in reversed(range(d))]


def blocks(d, even):
    n = 1 << d
    for i in range(d + 1):
        j = d - i
        for x0 in range(0, n, 2**(i+even)):
            for w in range(0, n, 2**(j+even)):
                yield i, j, x0, w


def radfloor(r, H):
    assert r > 0
    return isqrt(r.numerator*H*H//r.denominator)


def exact(r, H):
    assert (r*H).denominator == 1
    return int(r*H)


def dist2(x, y):
    return sum((u-v)**2 for u, v in zip(x, y))


def short(d, copies=1):
    n, L = 2**d, Q(1, 8**d)
    M = 2**((copies-1).bit_length())
    sig = L**8/(2**16*M**4)
    D = A = (8 if copies == 1 else 16*M)*sig
    eta = (D*A)**2
    h = eta/D**2
    H = 8*eta.denominator
    r0 = Q(3, 2)
    origin = (0, 0, 0)
    north = (0, 0, exact(r0, H))
    a = [sum(Q(k, 8**j) for j, k in enumerate(bits(s, d), 1)) for s in range(n)]
    queries = {}
    for s, x in enumerate(a):
        for t, y in enumerate(a):
            z = radfloor(r0*r0 - sig**2*(x*x+L*L*y*y) + sig**3*L*L*y*y, H)
            pt = (exact(sig*x, H), exact(sig*L*y, H), z)
            assert dist2(pt, north) <= exact(D/2, H)**2
            queries[s, t] = pt
    step = exact(16*sig, H)
    # Difference of copy indices covers all possible cross distances.
    palette = set()
    checks = hits = 0
    for i, j, x0, w in blocks(d, 0):
        X, Y = a[x0], a[w]
        lam = sig / 8**(4*i)
        mu = sig+lam
        alpha = sig * L**2 / 8**(2*i)
        assert alpha == lam / 8**(2*j)
        r = r0*(1-lam)
        assert 1 <= r <= 2
        palette.add(r)
        bias = lam*X*X+L*L*mu*Y*Y-alpha/4
        u, v = sig*lam*X, sig*L*mu*Y
        z = exact(r0, H)-radfloor(r*r-u*u-v*v+sig**2*bias, H)
        c = (exact(u, H), exact(v, H), z)
        assert dist2(c, origin) <= exact(A/2, H)**2
        lo, hi = exact(r-eta, H)**2, exact(r+eta, H)**2
        for (s, t), pt in queries.items():
            hit = x0 <= s < x0+2**i and w <= t < w+2**j
            value = dist2(c, pt)
            assert (value <= lo if hit else value >= hi)
            hits += hit
            checks += 1
            for off in range(1-copies, copies):
                if off:
                    other = (c[0]+off*step, c[1], c[2])
                    assert dist2(pt, other) >= hi
                    checks += 1
    p = sorted(palette)
    assert len(p) == d+1 and p[-1]-p[0] <= A
    assert all(y-x >= h for x, y in zip(p, p[1:]))
    assert checks == (2*copies-1)*(d+1)*n**3 and hits == (d+1)*n*n
    print("short depth", d, "copies", copies, "radii", len(p), "scale bits", H.bit_length()-1,
          "certified", checks, "hits", hits)


def interval(x, H):
    v = x.numerator*H//x.denominator
    return v, v+1


def distances(x, y):
    lo = hi = 0
    for (a, b), (u, v) in zip(x, y):
        l, r = a-v, b-u
        hi += max(abs(l), abs(r))**2
        if l*r > 0:
            lo += min(abs(l), abs(r))**2
    return lo, hi


def prescribed(d, e, extra):
    n, T = 2**d, 8**d
    assert len(extra) == n and extra[0] == 0
    assert all(y-x >= 5 for x, y in zip(extra, extra[1:]))
    D, A = Q(1, 2**10), Q(1, 2**6)
    sig = D/2**(32*T)
    offsets = [A/2**(64*T+p) for p in extra]
    eta = D**2*offsets[-1]/2**(100*T)
    H = 2**(eta.denominator.bit_length()+12)
    r0 = Q(3, 2)
    anchor = exact(r0, H)
    origin = [(0, 0)]*3
    north = [(0, 0), (0, 0), (anchor, anchor)]
    B = [2**(18*sum(b*8**(d-k-1) for k, b in enumerate(bits(t, d)))) for t in range(n)]
    S = [Q(1, 2**(4*8**k)) for k in range(d+1)]
    a = [1+2*sum(b*S[k+1] for k, b in enumerate(bits(s, d))) for s in range(n)]
    C = 4*2**(16*T)
    queries = {}
    for s, x in enumerate(a):
        for t, b in enumerate(B):
            V = Q(1, C*b*b)
            G = offsets[t]*V/12
            U = -e*x*x-V
            xx, yy = sig*x, sig**2*U
            z = radfloor(r0*r0-xx*xx-yy*yy+sig**2*G, H)
            pt = (interval(xx, H), interval(yy, H), (z, z+1))
            assert distances(pt, north)[1] <= exact(D/2, H)**2
            queries[s, t] = pt
    total = hits = early = 0
    for i, j, x0, w in blocks(d, 1):
        X, Y = a[x0]-S[j]**3/4, B[w]*S[j]**2
        W = C*Y*Y
        lam = offsets[w]/(r0*(W+e))
        q = W*lam
        assert e*(offsets[w]/r0-q) == lam
        r = r0-e*offsets[w]
        assert 1 <= r <= 2
        u, v = sig*lam*X, -q/2
        z = anchor-radfloor(r*r-u*u-v*v+sig**2*lam*X*X, H)
        c = (interval(u, H), interval(v, H), (z-1, z))
        assert distances(c, origin)[1] <= exact(A/2, H)**2
        inner, outer = exact(r-eta, H)**2, exact(r+eta, H)**2
        for (s, t), pt in queries.items():
            hit = x0 <= s < x0+2**i and w <= t < w+2**j
            lo, hi = distances(pt, c)
            assert (hi <= inner if hit else lo >= outer)
            total += 1
            hits += hit
            early += t < w
    assert total == (d+3)*n**3//4 and hits == (d+3)*n*n//4
    print("prescribed depth", d, "sign", e, "ratio bits", extra[-1],
          "certified", total, "hits", hits, "early misses", early)


if __name__ == "__main__":
    for depth in range(1, 6):
        short(depth)
    short(1, 9)
    short(2, 5)
    short(3, 3)
    for sign in (-1, 1):
        prescribed(1, sign, [0, 5])
        prescribed(2, sign, [0, 5, 64, 1013])
        prescribed(3, sign, [0, 5, 10, 18, 320, 784, 900, 2097])
