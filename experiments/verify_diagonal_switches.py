"""Exact checks for the diagonal switches, unit balls and navigation blocks."""

from fractions import Fraction as F
from itertools import product
from math import lcm

from verify_navigation_blocks import D, H, RADIUS, RHO, WORDS, dot, frame, partition, require


def digit(x, i):
    return 1 if (x >> i) & 1 else -1


def xx(s, k, first=0):
    return sum(digit(s, i)*16**i for i in range(first, k))


def yy(t, k, single):
    return sum((F(digit(t, i), 16**i) for i in range(int(single), k)), F(0))


def labels(k, width, single):
    for i in range(int(single), k):
        for s, t in product(range(width >> (i+1)), range(0, 2**i, 1+single)):
            yield i, s, t


def address(i, s, t, single):
    return i, s >> (i+1), t % 2**i & ~int(single)


def hit(label, s, t, single=False):
    i = label[0]
    return (label == address(i, s, t, single) and digit(s, i) == digit(t, i)
            and (not single or digit(s, i) < 0))


def paths(k, width, single):
    ls = {v: j for j, v in enumerate(labels(k, width, single))}
    traces = {(s, t): tuple(j for v, j in ls.items() if hit(v, s, t, single))
              for s in range(width) for t in range(2**k)}
    for marked in range(2**len(ls)):
        count = [0]*len(ls)
        for s in range(width):
            t = 0
            for i in range(int(single), k):
                j = ls.get(address(i, s, t, single))
                flip = (marked >> j) & 1 if j is not None else 0
                t |= (((s >> i) & 1) ^ flip) << i
            for j in traces[s, t]:
                count[j] += 1
        require(all(c == 2-2*((marked >> j) & 1) for j, c in enumerate(count)),
                "not a double cover")
    return 2**len(ls)


def terms(k, label, single):
    i, s, t = label
    u, v = xx(s << (i+1), k, i+1), yy(t, i, single)
    g = 16**(2*i)
    if single:
        u -= 16**i
        v -= F(1, 16**i)
        return -2*u, u*u+g*g*v*v-g, (-2*g*g*v, g*g)
    return -2*u+g*v, u*u+g*g*v*v-g*u*v-2*g, (-2*g*g*v+g*u, g*g, -g)


def unitsite(h, g, a, t, u):
    return (h**5*g, *(h**7*x for x in u), h**11*a/4, h**10*(h*h*t-g*g)/2)


def unitcenter(h, y, z, w, v):
    q = 1+h*h*y*y
    d = h*h*w-(h**4*z*z+dot(v, v))/4
    m = 1+h**10*d/2
    return (-h**7*z/2, *(-h**5*x/2 for x in v), -2*h*y*m/q, -(1-h*h*y*y)*m/q)


def integers(p):
    den = lcm(*(v.denominator for v in p))
    return den, tuple(int(den*v) for v in p)


def balls(k, width, types):
    h = F(1, 16**(6*k+2))
    data = {}
    for j, single in enumerate(types):
        for row in labels(k, width, single):
            xcoef, const, features = terms(k, row, single)
            coeffs = [features if i == j else (0,)*(3-one) for i, one in enumerate(types)]
            a, _, neg = coeffs[0]
            u = [xcoef] + [z for q in coeffs[1:] for z in q]
            data[j, row] = integers(unitsite(
                h, F(-neg, 2), F(a, 2), F(const, 2), [F(z, 2) for z in u]))
    require(len(set(data.values())) == len(data), "two coincident rows")
    count = strips = 0
    for s in range(width):
        x = xx(s, k)
        for ts in product(*(range(0, 2**k, 1+single) for single in types)):
            ys = [yy(t, k, single) for t, single in zip(ts, types)]
            v = [x]
            for y, one in zip(ys[1:], types[1:]):
                v.extend((y, y*y) if one else (y, y*y, x*y))
            c = unitcenter(h, ys[0], -x*ys[0], F(x*x, 2), v)
            d, b = integers(c)
            require(16*(sum(i*i for i in b[:-1])+(b[-1]+d)**2) < d*d, "center")
            for (j, row), (e, a) in data.items():
                p = sum((i*d-vv*e)**2 for i, vv in zip(a, b, strict=True))-(d*e)**2
                target = hit(row, s, ts[j], types[j])
                require(p and (p < 0) == target, "unit ball")
                count += 1
                if len(types) == 1:
                    i, r, t = row
                    g = F(3*16**(2*i), 2)
                    offset = xx(r << (i+1), k, i+1)-g*yy(t, i, False)
                    power = (x-ys[0]*g-offset)**2-16**(2*i)
                    require(power and (power < 0) == target, "transposed strip")
                    strips += 1
    return count, strips


def navigation():
    # Two tangent blocks, three free coordinates in each, D=14.
    k = 2
    n, C = 2**k, 16**k
    eta = F(1, D**40*H**4*C**2)
    scale = D**120*H**12*C**10
    step = 2**(scale.bit_length()+16)
    words = list(zip(*(partition(col, H) for col in zip(*WORDS[:5]))))
    data, queries = {}, {}
    for l, parts in enumerate(zip(*words)):
        for part, row in product(set(parts), labels(k, n, False)):
            a, T, coef = terms(k, row, False)
            # Divide the negative of (2) by G^2, and use x/C, y as common inputs.
            g2 = coef[1]
            p = [(-1-eta**2*T/g2)/RHO, -eta**2*a*C/g2/RHO,
                 -eta**2*C*C/g2/RHO]
            for j in range(2):
                if l == j:
                    v = [-eta*coef[0]/g2, -eta, -eta*coef[2]*C/g2]
                    p += frame(l, part, 1/RADIUS[l], v)
                else:
                    p += [0]*4
            data[l, part, row] = tuple(round(x*step) for x in p)
    for i, w in enumerate(words):
        for s in range(n):
            x = F(xx(s, k), C)
            for ts in product(range(n), repeat=2):
                p = [RHO, RHO*x, RHO*x*x]
                for l, t in enumerate(ts):
                    y = yy(t, k, False)
                    p += frame(l, w[l], RADIUS[l], [eta*y, eta*y*y, eta*x*y])
                queries[i, s, ts] = tuple(round(a*scale*step) for a in p)
    check_navigation(data, queries, words)


def check_navigation(data, queries, words):
    """Check against the expected part of each active table in a word."""
    Z = set(data.values()) | set(queries.values())
    require(len(Z) == len(data)+len(queries) and (0,)*(D-3) not in Z, "collision")
    norm = {v: dot(v, v) for v in Z}
    checks = 0
    for (l, part, row), p in data.items():
        for q in data.values():
            require(2*dot(p, q) > norm[p], "clique")
            checks += 1
        for (i, s, ts), q in queries.items():
            r = 2*dot(p, q)
            expected = words[i][l] == part and hit(row, s, ts[l])
            require((r > norm[p]) == expected and r != norm[p], "forward")
            require(r < norm[q], "backward")
            checks += 2
    for (i, _, _), p in queries.items():
        for (j, _, _), q in queries.items():
            if i < j:
                require(2*dot(p, q) < min(norm[p], norm[q]), "cross-group coverage")
                checks += 2
    print(f"navigation: {len(data)} labels, {len(queries)} queries, {checks} tests")


if __name__ == "__main__":
    grids = ((2, 4), (3, 8), (4, 12))
    print("switch selections:", sum(paths(k, w, one) for k, w in grids for one in (False, True)))
    sizes = ((2, 4, (False,)), (3, 8, (False,)), (4, 12, (False,)),
             (5, 32, (False,)), (3, 8, (False, True)), (2, 4, (False, False, True)))
    result = [balls(*args) for args in sizes]
    print("unit ball tests, strip tests:", tuple(map(sum, zip(*result))))
    navigation()
