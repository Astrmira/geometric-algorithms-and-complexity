"""Exact controls for dual-triangles.md. Python 3.9+, standard library."""
from fractions import Fraction as Q
from itertools import product

K, M = 64, 4096


def quad(p):
    a, b = p
    # Hessian eigenvalues 1, 3.
    return a*a + a*b + b*b


def dif2(a, b):
    return sum((u-v)**2 for u, v in zip(a, b))


def affine(p, a, b):
    return tuple(u+a*v for u, v in zip(p, b))


def triangle(x, y, z, L, e, lam, phi=quad):
    points = x, y, z
    d2 = dif2(z, x)
    assert L**2 <= dif2(x, y) < 4*L**2 and d2 > (M*L)**2
    assert 2*(y[e]-x[e])**2 >= L**2
    assert all(abs(a) <= 1 for p in points for a in p)
    cut = x[e]+lam*(y[e]-x[e])
    assert (cut*8/L).denominator == 1
    theta = (z[e]-x[e])/(y[e]-x[e])
    us = []
    for r in (Q(0), Q(1, 4), Q(1, 2), Q(3, 4), Q(1)):
        s = r*K*L**2/d2
        w = (1-lam+s*(theta-1), lam-s*theta, s)
        assert min(w[:2]) >= Q(1, 8) and sum(w) == 1
        p = tuple(sum(b*a[j] for a, b in zip(points, w)) for j in range(2))
        assert p[e] == cut and dif2(p, x) <= 9*L**2
        u = sum(b*phi(a) for a, b in zip(points, w))-phi(p)
        if phi is quad:
            variance = sum(b*dif2(p, a) for a, b in zip(points, w))
            assert variance <= (4+5*K)*L**2
            assert variance/2 <= u <= 3*variance/2
        us.append(u)
    return us


def cuts():
    count = collinear = 0
    for j, e, slope, sign, orient, lam in product(
            (16, 20, 32, 60), (0, 1), (Q(-1), Q(-1, 2), Q(0), Q(1)),
            (-1, 1), (-1, 1), (Q(1, 4), Q(1, 2), Q(3, 4))):
        L = Q(1, 2**j)
        x = (Q(1, 8), Q(-1, 8))
        b = (sign, slope)[::1-2*e]
        y = affine(x, L, b)
        for i, v in enumerate((b, (slope, -sign)[::1-2*e], (1, 0), (0, 1))):
            z = affine(x, Q(orient, 8), v)
            u = triangle(x, y, z, L, e, lam)
            assert u[-1]-u[0] >= L**2
            count += 1
            collinear += i == 0
    print(f"two normals, both endpoint orders: {count} cuts PASS "
          f"(including {collinear} designated collinear)")


def mark_packing():
    # Each label wins on horizontal triples, at separate v values.
    # The competing lifted scores really have different slopes.
    total = 0
    for j, depth in product((18, 32), (0, 2, 4)):
        L = Q(1, 2**j)
        rw = 2**depth/L
        rh = 16*rw
        H, W = rh**2, rw**2
        v = [8*i/rh for i in range(10)]
        t = [Q(i, 8) for i in range(len(v))]

        def score(i, p):
            return H*(2*v[i]*p[1]-v[i]**2)+t[i]*quad(p)

        marks = []
        for i, a in enumerate(v):
            pts = [(Q(0), a), (L, a), (Q(1, 4), a)]
            for p in pts:
                for k in range(len(v)):
                    if k != i:
                        assert score(i, p) >= score(k, p)+1
            heights = triangle(*pts, L, 0, Q(1, 2))
            # On x=L/2 the lifted cut has arguments (rh*v, rw*u/L).
            # These scores are convex in (v,u) already. Continuity
            # gives all intervening heights since v is constant.
            h0 = heights[0]
            for m in range(2**depth):
                u = h0+2*m*L/rw
                assert h0 <= u <= heights[-1]
                for k in range(len(v)):
                    gap = H*(a-v[k])**2+(t[i]-t[k])*(quad((L/2, a))+u)
                    assert k == i or gap >= 1
                mark = (rh*a+(2*H*a+t[i]*(L/2+2*a))/rh, rw*u/L+t[i]*L/rw)
                assert all(dif2(mark, b) >= 4 for b in marks)
                marks.append(mark)
        total += len(marks)
    print(f"unit-gap labels with unequal lift slopes: {total} marks PASS")


def controls():
    # With zero curvature in the chord direction the argument breaks.
    L = Q(1, 2**20)
    x, y, z = (Q(0), Q(0)), (L, Q(0)), (Q(1, 8), Q(0))
    flat = triangle(x, y, z, L, 0, Q(1, 2), phi=lambda p: p[1]**2)
    assert set(flat) == {0}
    # A win on the graph at endpoints can become a loss if we forget
    # to lift the chord. Scores 0 vs 8*(phi(x)-L*x[0])/L^2+1.
    def gap(p):
        return 8*(quad(p)-L*p[0])/L**2+1
    assert min(gap(x), gap(y), gap(z)) == 1 and gap((L/2, Q(0))) == -1
    print("negative controls: flat lift has zero gain; projection loses PASS")


if __name__ == "__main__":
    cuts()
    mark_packing()
    controls()
