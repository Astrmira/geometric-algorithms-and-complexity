"""Rational interval and counting controls for clipped-wins.md, Python 3.9+."""
from fractions import Fraction as Q
from itertools import product
from equal_tangent import box, p


def add(x, y):
    return tuple(a+b for a, b in zip(x, y))


def sub(x, y):
    return tuple(a-b for a, b in zip(x, y))


def mul(c, x):
    return tuple(c*a for a in x)


def dot(x, y):
    return sum(a*b for a, b in zip(x, y))


def sq(x):
    return dot(x, x)


def cap(x):
    return box(1-sq(x)).sqrt()


def score(r, w, v):
    return r*cap(mul(1/r, sub(w, v)))


def xi(r, w, v0):
    return mul(1/r, sub(w, v0))


def slope(x):
    return mul(1/cap(x), x)


def error(v0, u, ref, actual):
    # Compare exact score to chart (5). Origin-dependent intercepts kept.
    r0, w0 = ref
    r, w = actual
    x0, x = xi(r0, w0, v0), xi(r, w, v0)
    delta_p = sub(slope(x), slope(x0))
    # D xi / D p = S(xi) (Id - xi xi^t)
    dxi = mul(cap(x0), sub(delta_p, mul(dot(x0, delta_p), x0)))
    x1 = sub(x0, mul(1/r0, u))
    differential = r0*dot(sub(slope(x0), slope(x1)), dxi)
    value = r0*(cap(x1)-cap(x0))
    return score(r, w, add(v0, u))-r*cap(x)-value-differential


def charts():
    n = bad = raw = 0
    r0 = Q(5, 4)
    for A, D, l, k, sign in product(
            (p(-1), p(-13)), (p(-1), p(-12)), (8, 16), (0, 6), (-1, 1)):
        L, K = p(-l), p(k)
        s = L/K
        v0, w0 = (D/4096, -D/8192), (A/8192, A/4096)
        ref = (r0, w0)
        for B in (Q(0), A*A*s*s, A/32):
            # Choose clearance so that max(sqrt(J-1),W-1)=1/s^2.
            eta = max((A*D)**2*s**4, B*D*D*s*s)
            assert eta > p(-150)
            r = r0+B
            w = add(w0, (sign*A*L/8, A*L/16))
            u = (D*L/8, sign*D*L/16)
            rough = error(v0, u, ref, (r, w))
            bad += rough.a > eta or rough.b < -eta
            # Primal: refine radius and slope but not the point coordinate.
            rp = r0+B/(128*K*K)
            xp = add(xi(*ref, v0), (sign*A*L/(128*K*K), A*L/(256*K*K)))
            wp = add(v0, mul(rp, xp))
            assert sq(wp) <= (A/1024)**2
            e = error(v0, u, ref, (rp, wp))
            assert -eta/4 < e.a <= e.b < eta/4
            # Dual: refine the query and reanchor p, keep the entire width B.
            v1 = add(v0, (D*L/8, -D*L/16))
            q = sub(xi(r, w, v1), xi(*ref, v1))
            shift = sub(xi(r, w, v1), xi(r, w, v0))
            centered_shift = add(shift, mul(1/r0, sub(v1, v0)))
            assert sq(centered_shift) <= (B*D*L)**2
            raw += sq(shift) > (A*L)**2
            assert sq(q) <= (A*L)**2
            e = error(v1, mul(1/(128*K*K), u), ref, (r, w))
            assert -eta/4 < e.a <= e.b < eta/4
            n += 1
    assert raw and bad
    print(f"local affine errors: {n} primal and {n} dual PASS; "
          f"{bad} coarse errors > clearance; {raw} raw shifts > AL")


def pulls():
    n = bad = 0
    for A, D, j, sign in product(
            (p(-2), p(-16)), (p(-1), p(-15)), (6, 14), (-1, 1)):
        L = p(-j)
        r0, r = Q(1), Q(1)+A/4
        lam = r0/r
        v = (D/4096, -D/8192)
        v0 = add(v, (sign*D*L/32, -D*L/32))
        w = (A/8192, -A/8192)
        a = add(mul(lam, w), mul(1-lam, v))
        base = add(mul(lam, w), mul(1-lam, v0))
        assert sq(sub(a, base)) <= (A*L)**2
        for u in ((-D/8192, D/4096), add(v, (D/8192, Q(0))),
                  add(v, (-D/8192, Q(0)))):
            before = score(r, w, v)-score(r, w, u)
            after = score(r0, a, v)-score(r0, a, u)
            naive = score(r0, mul(lam, w), v)-score(r0, mul(lam, w), u)
            assert after.a > before.b
            bad += naive.b < before.a
            n += 1
    assert bad
    print(f"pulling: {n} strict improvements PASS; {bad} naive losses")


def depth():
    # Keep the first two hits in the clipped bin. Add k outside hits.
    # Check full-witness half-sampling and its failure without depth control.
    for k in range(11):
        full = (1 << (k+2))-1
        clip = 3
        good = local = 0
        for sample in range(full+1):
            good += sample & full == 1
            local += sample & clip == 1
        assert good == 1 and local == 2**k
    print(f"full-depth conditioning PASS; clip-only overcount up to {local}x")


def budgets():
    checked = gain = match = 0
    for a in range(1, 41):
        for b in range(a+1):
            for c in range(a+1):
                # Units: exponents in tenths. Use four times those units.
                old = 2*(a+max(b, c))
                new = 2*a+max(b, 2*c)
                assert new <= old
                gain += new <= 40 < old
                if 2*c >= b:
                    assert new == 2*(a+c)
                    match += 1
                checked += 1
    assert gain
    print(f"exponent grid: {checked} PASS; {gain} new linear; "
          f"{match} matching dual span exponents")


if __name__ == "__main__":
    charts()
    pulls()
    depth()
    budgets()
