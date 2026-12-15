"""Finite exact controls for bracketed-depth.md. Standard library only."""
from fractions import Fraction as Q
from itertools import product, combinations
from math import isqrt


def exponents():
    # Exponents base J, dropping fixed constants. p=AD, e=BD/A.
    count = 0
    for eps in (Q(1, 1000), Q(1, 16), Q(3, 25)):
        m = eps/64
        for h in (Q(1), Q(6, 5), Q(2), Q(7)):
            p = 1-h
            for d in (-eps/2, -eps, Q(-1, 8), Q(-1, 4)):
                low = -Q(1, 2)-d
                assert low <= d <= -32*m
                for w in (Q(0), -d, -2*d):
                    e = w-h
                    assert e <= 2*low and w+2*d <= 0 and w <= Q(1, 2)
                    for u in (low, (low+d)/2, d):
                        delta = -Q(1, 2)-u
                        assert low <= delta <= d
                        assert e+u <= delta  # query displacement
                        assert 1+2*(u+delta) == 0
                        for L in (delta, (delta+d)/2, d, d+m):
                            top = max(2*m+2*d-h-2*u, e+2*u)
                            assert -h <= top <= 2*m+2*d+2*L
                            assert top+h <= 2*m+2*d-2*low
                            if top >= u+L-8*m:
                                assert u <= L
                            # Terms paid by the two-sided trap.
                            F = max(u+L-8*m, p+2*(u+L), e+2*L, e+2*u)
                            assert F <= u+L-8*m
                            assert 5*m+F < u+L-m and 6*m+F-u < L
                            # Each depth bin cancels against winner separation.
                            for V in (-h, (top-h)/2, top):
                                loss = max(V, p+2*(u+L), e+2*L, e+2*u)
                                assert (loss-V)/2-u-L <= Q(1, 2)
                            assert 6*m+Q(1, 2) < h/2-d
                            count += 1
    print(f"scale tuples (both pull losses and depth bins): {count} PASS")


def norm2(v):
    return sum(x*x for x in v)


def minus(a, b):
    return tuple(x-y for x, y in zip(a, b))


def root_bounds(a):
    # Outward dyadic interval, no floating point.
    den = 2**180
    lower = isqrt(a.numerator * den**2 // a.denominator)
    return Q(lower, den), Q(lower+1, den)


def pullback():
    def cap2(r, v):
        return r*r-norm2(v)
    count = 0
    for r0, gap, w, a, dx in product(
        (Q(1), Q(7, 4)), (Q(1, 8), Q(1, 2**12), Q(1, 2**32)),
        [(Q(1, 64), Q(0)), (Q(-1, 64), Q(1, 512))],
        [(Q(1, 32), Q(1, 64)), (Q(0), Q(0))],
        [(Q(1, 128), Q(-1, 256)), (Q(-1, 2**30), Q(1, 2**34))]):
        r = r0+gap
        x = tuple((r0*t+gap*s)/r for t, s in zip(w, a))
        v = minus(a, dx)
        rem = tuple(gap*t/r for t in minus(w, a))
        assert cap2(r0, minus(x, a))*r*r == cap2(r, minus(w, a))*r0*r0
        assert cap2(gap, rem)*r*r == cap2(r, minus(w, a))*gap*gap
        true = root_bounds(cap2(r, minus(w, v)))
        pulled = root_bounds(cap2(r0, minus(x, v)))
        common = root_bounds(cap2(gap, rem))
        lo = true[0]-pulled[1]-common[1]
        hi = true[1]-pulled[0]-common[0]
        assert 0 < lo <= hi <= 2*gap*norm2(dx)
        count += 1
    print(f"point-specific pulls, exact cap intervals: {count} PASS")


def opposite():
    # Project two opposed one-sided inequalities through an interposed
    # pair of witnesses. No small transverse component assumption.
    count = 0
    for M, slope, radius, mult, a, b, flip in product(
        (16, 128), (Q(3, 2), Q(-2), Q(0)), (1, 3), (1, 7),
        (1, 2, 7), (1, 5), (-1, 1)):
        f = Q(1, M**10)
        y = (flip*radius*slope+f, flip*radius)
        z = (-flip*mult*radius*slope-2*f, -flip*mult*radius)
        pos = (Q(a, M), -Q(a, M)*slope+f/2)
        neg = (-Q(b, M), Q(b, M)*slope-f/2)

        def dot(s, v):
            return sum(c*x for c, x in zip(s, v))

        U = M*M*f
        assert all(dot(s, v) <= U for s, v in product((pos, neg), (y, z)))
        weight = -Q(z[1], y[1]-z[1])
        assert min(weight, 1-weight) >= Q(1, M*M)
        avg = tuple(weight*t+(1-weight)*s for t, s in zip(y, z))
        assert avg[1] == 0 and abs(avg[0]) <= M*U
        for s in (pos, neg):
            assert abs(dot(s, avg)) <= M*U
            for v in (y, z):
                assert abs(dot(s, v)) <= 2*M**3*U
        count += 1
    # Without bracketing two upper bounds do not control absolute size.
    bad = [dot(s, v) for s, v in product(((1, -1), (-1, -1)),
                                          ((0, 1), (0, 2)))]
    assert all(t <= 0 for t in bad) and max(abs(t) for t in bad) == 2
    print(f"opposite-witness eliminations: {count} PASS; same-side control fails as expected")


def clusters():
    total = bad_count = 0
    for spread in (1, 2, 8):
        points = [(i, (i*i+3*i) % spread) for i in range(62)]
        points += [(2**22, 1), (-2**22, -1)]
        def dist(a, b):
            return norm2(minus(a, b))
        u, v = max(combinations(points, 2), key=lambda pair: dist(*pair))
        diam2 = dist(u, v)
        failures = {False: [], True: []}
        for x in points:
            z = max((u, v), key=lambda p: dist(x, p))
            assert 4*dist(x, z) >= diam2
            side = z[1] > x[1]
            can = [y for y in points if y != x
                   and ((y[1] <= x[1]) if side else (y[1] >= x[1]))
                   and 32768**2*dist(x, y) < diam2]
            if not can:
                failures[side].append(x)
                bad_count += 1
                continue
            y = can[0]
            L = 1 << ((dist(x, y).bit_length()-1)//2)
            assert L*L <= dist(x, y) < 4*L*L
            assert (8192*L)**2 < dist(x, z)
            assert (y[1]-x[1])*(z[1]-x[1]) <= 0
            total += 1
        for row in failures.values():
            assert all(32768**2*dist(x, y) >= diam2 for x, y in combinations(row, 2))
    assert total > 100 and bad_count > 0
    print(f"cluster triples: {total} PASS; separated exceptions: {bad_count}")


def depth():
    # Exact tangent envelope for f_a(t) = t² + 2at - a².
    # At position a its gap to b is (a-b)²; winning derivative is 4a.
    checked = 0
    for s in range(4, 13):
        step = Q(1, 2**s)
        V = step**2
        pts = [i*step for i in range(2**s+1)]
        for k in (1, 2, 4, 8):
            for power in (0, 3, 6, 9):
                F = (2**power)*V
                radius = k*F
                hits = sum(min(abs(t-Q(j, k)) for j in range(k)) <= radius for t in pts)
                length = min(Q(1), 2*k*radius)
                assert max(0, hits-k)**2 * V <= length
                assert 2*k*radius/V == 2*k*k*(F/V)
                checked += 1
    print(f"convex depth/interval cancellation: {checked} PASS")


def transported():
    # Exact rational directions on the spherical cap.
    def sphere(a, b):
        r = a*a+b*b
        return (2*a/(1+r), 2*b/(1+r)), (1-r)/(1+r)

    def matvec(m, v):
        return tuple(sum(a*b for a, b in zip(row, v)) for row in m)

    def dot(a, b):
        return sum(x*y for x, y in zip(a, b))

    count = sign_changes = 0
    for a, b, dx, dy, scale in product(
            (Q(1, 32), Q(-1, 64)), (Q(1, 64), Q(1, 128)),
            (Q(-1, 256), Q(1, 512)), (Q(0), Q(-1, 2**21), Q(1, 1024)),
            (Q(1), Q(1, 256))):
        s, c = sphere(a, b)
        u, d = sphere(a+dx*scale, b+dy*scale)
        assert norm2(s)+c*c == norm2(u)+d*d == 1
        # Jacobian of p(s)=s/S(s) and its inverse.
        J = [[Q(i == j)/c+s[i]*s[j]/(c**3) for j in range(2)] for i in range(2)]
        T = [[c*(Q(i == j)-s[i]*s[j]) for j in range(2)] for i in range(2)]
        for e in ((1, 0), (0, 1)):
            assert matvec(T, matvec(J, e)) == e
        # Radius 1, label at 0. Delta is the raw displacement,
        # zp the difference of the absolute transported coordinates.
        delta = tuple((t-v)/scale for t, v in zip(s, u))
        zp = tuple((t/c-v/d)/scale for t, v in zip(s, u))
        psi = matvec(T, zp)
        assert norm2(minus(psi, delta)) <= 4*scale**2*norm2(delta)**2
        for slope in ((1, -5), (Q(1, 17), 9)):
            assert dot(slope, psi) == dot(matvec(T, slope), zp)
        sign_changes += delta[1]*zp[1] < 0
        count += 1
    assert sign_changes > 0
    print(f"transported chart: {count} PASS; raw sign flips: {sign_changes}")


def endpoint():
    count = 0
    for sigma, d in product((Q(1, 100), Q(1, 4), Q(1), Q(3)),
                            (Q(0), Q(-1, 64), Q(-1, 4))):
        m = min(1, sigma)/128
        h, p = 1+sigma, -sigma
        low = -Q(1, 2)-d
        for w in (0, -d, -2*d):
            e = w-h
            assert e <= 1-h+2*low
            for u in (low, (low+d)/2, d):
                delta = -Q(1, 2)-u
                for L in (delta, (delta+d)/2, min(0, d+m)):
                    top = max(2*m+2*d-h-2*u, e+2*u)
                    assert top-2*L <= -126*m
                    assert max(p+2*u+2*L, e+2*L, e+2*u) <= u+L-8*m
                    assert 6*m+Q(1, 2) < h/2
                    count += 1
    print(f"shrinking product endpoint powers: {count} PASS")


if __name__ == "__main__":
    exponents()
    pullback()
    opposite()
    clusters()
    depth()
    transported()
    endpoint()
