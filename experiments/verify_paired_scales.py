"""Exact local and multi-scale checks for the construction of note 65."""

from collections import defaultdict
from fractions import Fraction as F
from itertools import product


def check(ok, message):
    if not ok:
        raise ArithmeticError(message)


def bits(first, last):
    for values in product((0, 1), repeat=last-first+1):
        yield dict(zip(range(first, last+1), values, strict=True))


def local_labels(k, m):
    a = k+2*m
    for i in range(1, k+1):
        low = [i+2*h+1 for h in range(m)]
        order = [r for r in range(i, a+1) if r not in low]+low[::-1]
        for values in product((0, 1), repeat=a):
            u = dict(zip(order, values[i-1:], strict=True))
            w = dict(enumerate(values[:i-1], 1))
            w.update((i+h, u[i+2*h]) for h in range(m+1))
            yield i, u, w


def block(i, j, x, y):
    return (i, tuple(x[r] for r in range(i+2*j, max(x)+1)),
            tuple(y[r] for r in range(1, i+j+1)))


def xy(x, y):
    return sum(z*8**r for r, z in x.items()), sum(F(z, 8**r) for r, z in y.items())


def scaled(row, scale):
    data = [v*scale for v in row]
    check(all(v.denominator == 1 for v in data), "nonintegral scaling")
    return tuple(map(int, data))


def geometry(k, m):
    a, b = k+2*m, k+m
    L = max(4*k, k+m)
    d = F(1, 8**(2*L))
    scale = 8**(4*L)
    labels = list(local_labels(k, m))
    pts = []
    for i, u, w in labels:
        x, y = xy(u, w)
        p = scaled((x, d*8**(2*i), d*8**(4*i), d*8**(4*i)*y, d*8**(4*i)*y*y), scale)
        pts.append(p)
    check(len(set(pts)) == len(pts) == k*2**a, "duplicate point")
    count = 0
    for j in range(m+1):
        cells = defaultdict(list)
        for idx, (i, u, w) in enumerate(labels):
            cells[block(i, j, u, w)].append(idx)
        check(len(cells) == k*2**(a-j), "projection count")
        for (_, x, y), ids in cells.items():
            check(x[0] == y[-1], "wrong parity")
            check(ids == list(range(ids[0], ids[0]+2**j)), "fiber order")
        for x, y in product(bits(1, a), bits(1, b)):
            X, Y = xy(x, y)
            t, h = F(8**(4*j), 8*d), F(8**(6*j), 2*d)
            c = scaled((X, t, -h*Y*Y, 2*h*Y, -h), scale)
            r2 = sum(z*z for z in c[1:])
            hits = {v for i in range(1, k+1) for v in cells.get(block(i, j, x, y), ())}
            for v, p in enumerate(pts):
                margin = r2-sum((r-s)**2 for r, s in zip(p, c, strict=True))
                check(abs(margin) > scale**2 and (margin > 0) == (v in hits),
                      "wrong sign or clearance")
                count += 1
    print(f"k={k} m={m}: {len(pts)} labels, {count} squared-distance tests")


def routes(k, m, exhaustive=True):
    """Enumerate choices of affected four-block groups, not just their counts."""
    n = k+2*m
    cases = 0
    for j in range(m+1):
        layers = []
        groups = 0
        for i in range(1, k+1):
            layer = []
            for u, v in product(bits(i+2*j+1, n), bits(1, i+j-1)):
                layer.append((groups, u, v))
                groups += 1
            layers.append(layer)
        if exhaustive:
            patterns = range(1 << groups)
        else:
            all_bits = (1 << groups)-1
            patterns = [0, all_bits] + [a ^ (1 << g) for a in (0, all_bits) for g in range(groups)]
        for skip in patterns:
            paths = []
            for i, layer in enumerate(layers, 1):
                marked = {}
                for g, u, v in layer:
                    for e in range(2):
                        x = u | {i+2*j: e}
                        y = v | {i+j: e ^ ((skip >> g) & 1)}
                        marked[block(i, j, x, y)] = (x, y)
                if i == 1:
                    paths = list(marked.values())
                else:
                    new = []
                    for x, y in paths:
                        options = [block(i, j, x, y | {i+j: f}) for f in (0, 1)]
                        key, = (o for o in options if o in marked)
                        new.append((x, marked.pop(key)[1]))
                    check(not marked, "missed marked block")
                    paths = new
            check(len(paths) == 2**(n-j), "path count")
            traces = [block(i, j, x, y) for x, y in paths for i in range(1, k+1)
                      if x[i+2*j] == y[i+j]]
            check(len(set(traces)) == len(traces) == k*len(paths)-2*skip.bit_count(),
                  "incorrect number of surviving blocks")
            cases += 1
    mode = "all" if exhaustive else "selected"
    print(f"k={k} m={m}: {cases} {mode} routing patterns")


def schedule():
    p = [0]*5
    L = 4
    for step in range(160):
        s = step % 5
        k = 1 << (L.bit_length()-3)
        m = L-p[s]-k
        a = k+2*m
        check(2*p[s] <= L and L < 8*k and 4*k <= L and 4*m >= L, "parameter bounds")
        check(p[s]+a-m == L and p[s]+a == L+m, "interval ends")
        p[s] += a+k.bit_length()-1
        L += m
    print(f"160 successive intervals cover [4, {L}]")


if __name__ == "__main__":
    for k, m in ((1, 1), (2, 1), (3, 1), (1, 2)):
        geometry(k, m)
    routes(1, 1)
    routes(2, 1)
    routes(3, 2, exhaustive=False)
    schedule()
