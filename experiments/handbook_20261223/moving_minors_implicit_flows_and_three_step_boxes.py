"""以有理数核对移动子式、隐式导数、外推和三步参数的分格。"""

from fractions import Fraction as Q
from itertools import combinations, permutations, product
from math import factorial


def determinant(a):
    n = len(a)
    total = 0
    for perm in permutations(range(n)):
        sign = (-1)**sum(i > j for i, j in combinations(perm, 2))
        for k, j in enumerate(perm):
            sign *= a[k][j]
        total += sign
    return total


def check_cofactors():
    count = 0
    for near in (0, Q(1, 10**40)):
        for x in (Q(-2), Q(-1, 2), Q(0), Q(3, 5), Q(7)):
            rows = [[1, s, b, x*x + (1-x)*s + 3*x*b + near*s*b]
                    for s, b in product(range(3), repeat=2)]
            for idx in combinations(range(len(rows)), 3):
                a = [rows[i] for i in idx]
                c = [(-1)**(3+j)*determinant([r[:j]+r[j+1:] for r in a])
                     for j in range(4)]
                for r in rows:
                    val = sum(v*w for v, w in zip(c, r))
                    assert val == determinant(a + [r])
                    if not near:
                        assert not val
                    count += 1
    return count


def add(*polys):
    result = {}
    for f in polys:
        for a, t in f.items():
            result[a] = result.get(a, 0) + t
    return {a: t for a, t in result.items() if t}


def scale(f, c):
    return {a: c*t for a, t in f.items() if c*t}


def multiply(*polys):
    result = {(0, 0, 0): Q(1)}
    for f in polys:
        out = {}
        for (i, j, k), v in result.items():
            for (l, a, b), w in f.items():
                z = i+l, j+a, k+b
                out[z] = out.get(z, 0) + v*w
        result = {z: v for z, v in out.items() if v}
    return result


def deriv(f, k):
    out = {}
    for a, t in f.items():
        if a[k]:
            b = list(a)
            b[k] -= 1
            out[tuple(b)] = t*a[k]
    return out


def check_derivatives():
    one = {(0, 0, 0): Q(1)}
    x = {(1, 0, 0): Q(1)}
    w = {(0, 1, 0): Q(1)}
    u = {(0, 0, 1): Q(1)}
    poly = add(multiply(x, x, x), scale(x, -3), one)
    tangent = deriv(poly, 0)
    factor = add(u, scale(w, -1), poly, scale(tangent, -1))

    def base(f):
        return add(deriv(f, 0), multiply(u, deriv(f, 1)))

    def val(f, t):
        y, z = t**3-3*t+1, 3*t*t-3
        return sum(c*t**i*y**j*z**k for (i, j, k), c in f.items())

    count = 0
    for gap in (Q(1), Q(1, 10**37)):
        h = multiply(factor, add(factor, scale(add(one, x), -gap)))
        a, c = deriv(h, 2), base(h)
        aa, ac = multiply(a, a), multiply(a, c)
        change = add(multiply(c, deriv(a, 2)), scale(multiply(a, base(a)), -1))
        f, b, g = u, 0, tangent
        centers = [Q(-2), Q(0), Q(2, 5), Q(3)]
        jets = {t: [val(poly, t)] for t in centers}
        for j in range(1, 5):
            for t in centers:
                assert not val(h, t) and val(a, t)
                z = val(f, t)/val(a, t)**b
                assert z == val(g, t)
                jets[t].append(z/factorial(j))
                count += 1
            if j != 4:
                f = add(multiply(aa, base(f)), scale(multiply(ac, deriv(f, 2)), -1),
                        scale(multiply(change, f), b))
                b, g = b+2, deriv(g, 0)
        for t, jet in jets.items():
            for xi in (Q(0), Q(1, 13), Q(1), Q(11)):
                assert sum(v*(xi-t)**j for j, v in enumerate(jet)) == val(poly, xi)
                count += 1
    return count


def check_paths():
    count = 0
    for n in (2, 4, 8):
        m = n**3
        r = n**2
        assert r**3 == m**2
        assert m**2*r == n**8 and m**3//n == n**8
    for xp, yp, t, s, xq, xr in product(range(3), range(3), range(-2, 3),
                                         range(-2, 3), range(4), range(3)):
        if t == s:
            continue
        b = yp-xp*t+(t-s)*xq
        yr = b+xr*s
        assert Q(yr-yp+xp*t-xr*s, t-s) == xq
        for h in (Q(1, 100), Q(-1, 100)):
            tt, ss = t+h, s-h
            x2 = (yr-yp+xp*tt-xr*ss)/(tt-ss)
            assert (x2-xq)*(tt-ss) == h*(xp+xr-2*xq)
            count += 1
    return count


if __name__ == "__main__":
    print(f"移动余子式 {check_cofactors()} 组，导数与外推 {check_derivatives()} 组，"
          f"路径参数 {check_paths()} 组，全部通过。")
