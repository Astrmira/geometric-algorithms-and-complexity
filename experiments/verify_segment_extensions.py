"""用整数暴露形式逐面核对笔记 280、281 中的线段扩张。"""

from collections import Counter
from fractions import Fraction
from itertools import combinations, product
from math import comb, gcd, lcm


def inner(a, b):
    return sum(x * y for x, y in zip(a, b, strict=True))


def reduce_form(f):
    d = gcd(*f)
    assert d > 0
    return tuple(x // d for x in f)


def check_faces(r, sizes, points, certs, totals):
    """独立枚举直积各面，检查最大值的全体顶点恰为目标面。"""
    assert len(points) == len(set(points.values()))
    assert set(points) == set(product(*(range(n) for n in sizes)))
    for j, forms in enumerate(certs):
        width = r + 1 + 2 * j
        expected = sum(
            prod_count(ns, sizes)
            for ns in product(*(range(min(j + 1, n)) for n in sizes))
            if sum(ns) <= j
        )
        assert len(forms) == expected
        for face, form in forms.items():
            assert len(form) == width and form[-1] > 0
            assert len(face) == len(sizes)
            assert sum(len(side) - 1 for side in face) <= j
            assert all(side and side == tuple(sorted(set(side))) for side in face)
            wanted = set(product(*face))
            chosen = next(iter(wanted))
            height = inner(form, points[chosen][:width])
            for label, point in points.items():
                value = inner(form, point[:width])
                assert (value == height if label in wanted else value < height)
            totals["面与层"] += 1
            totals["顶点比较"] += len(points)
            totals["最大整数位数"] = max(
                totals["最大整数位数"], max(abs(x).bit_length() for x in form)
            )


def prod_count(ns, sizes):
    val = 1
    for i, n in zip(ns, sizes, strict=True):
        val *= comb(n, i + 1)
    return val


def polynomial(roots, j):
    """构造在指定参数处有二重零点的多项式，缺少的次数用正因子补足。"""
    coef = [1]
    factors = [(t * t, -2 * t, 1) for t in roots] + [(1, 0, 1)] * (j + 1 - len(roots))
    for factor in factors:
        q = [0] * (len(coef) + 2)
        for i, x in enumerate(coef):
            for l, y in enumerate(factor):
                q[i + l] += x * y
        coef = q
    return coef


def initial(r, n, k):
    """单因子用任意层，双因子用顶点层与边层。坐标中的矩均取负。"""
    assert r == 1 or k <= 1
    groups = [tuple(range(3 * i * n, 3 * i * n + n)) for i in range(r)]
    points = {}
    for label in product(range(n), repeat=r):
        t = tuple(g[a] for g, a in zip(groups, label, strict=True))
        points[label] = t + tuple(-sum(x**l for x in t) for l in range(2, 2 * k + 3))
    certs = []
    for j in range(k + 1):
        forms = {}
        sides = [tuple(c) for a in range(1, j + 2) for c in combinations(range(n), a)]
        for face in product(sides, repeat=r):
            if sum(len(side) - 1 for side in face) > j:
                continue
            idx = next((i for i, side in enumerate(face) if len(side) > 1), 0)
            poly = polynomial([groups[idx][x] for x in face[idx]], j)
            slopes = []
            for i, side in enumerate(face):
                x = groups[i][side[0]]
                slope = sum(l * c * x ** (l - 1) for l, c in enumerate(poly) if l)
                slopes.append(slope - poly[1])
            forms[face] = reduce_form(slopes + poly[2:])
        certs.append(forms)
    return points, certs


def linear_solve(rows, width):
    """在指定宽度的空间中用有理高斯消元求一组解，允许冗余方程。"""
    a = [list(map(Fraction, row)) for row in rows]
    pivots = []
    for col in range(width):
        i = len(pivots)
        p = next((h for h in range(i, len(a)) if a[h][col]), None)
        if p is None:
            continue
        a[i], a[p] = a[p], a[i]
        d = a[i][col]
        a[i] = [x / d for x in a[i]]
        for h in range(len(a)):
            if h != i and a[h][col]:
                f = a[h][col]
                a[h] = [x - f * y for x, y in zip(a[h], a[i], strict=True)]
        pivots.append(col)
    assert all(not any(row) for row in a[len(pivots) :])
    ans = [Fraction(0)] * width
    for i, col in enumerate(pivots):
        ans[col] = a[i][-1]
    return ans


def adjust(face, points, width, n):
    """末两项给出相反评价，前一层校正目标面上的等值条件。"""
    ref = points[next(product(*face))]
    rows = []
    for label in product(*face):
        v = points[label]
        d = [v[i] - ref[i] for i in range(width)]
        rows.append(d[:-2] + [d[-1] - (n + 1) * d[-2]])
    sol = linear_solve(rows, width - 2)
    den = lcm(*(x.denominator for x in sol))
    return tuple(int(x * den) for x in sol) + (den * (n + 1), -den)


def new_coordinates(x, r, n, base):
    """使用前一层坐标、区间端点和消去公共方向后的两项作为嵌套坐标。"""
    a = x[r] - n * x[r - 1]
    tail = []
    for i in range(r + 2, len(x), 2):
        tail.extend([x[i] - base * x[i - 2] - n * x[i - 1], x[i - 1]])
    return a, x[: r - 1], (x[r - 1], *tail)


def rewrite(g, beta, r, n, base):
    """把消去公共方向后的旧形式连同区间系数改写进新基。"""
    h = list(g)
    out = [0] * len(g)
    for i in range(len(h) - 1, r, -2):
        out[i - 1] = h[i]
        out[i] = h[i - 1] + n * h[i]
        h[i - 2] += base * h[i]
    assert h[r] == 0
    out[: r + 1] = h[: r - 1] + [beta, h[r - 1]]
    return reduce_form(out)


def extend(r, points, certs, totals):
    n = 1 + max(0, max(-f[-2] // f[-1] for fs in certs for f in fs.values()))
    c = 1 + max(abs(x[r] - n * x[r - 1]) for x in points.values())
    correction = [
        {face: adjust(face, points, r + 3 + 2 * j, n) for face in fs}
        for j, fs in enumerate(certs[:-1])
    ]

    def valid(base):
        """只对需要小扰动的区间面选择统一的整数基数。"""
        for j, fs in enumerate(certs):
            for face, f in fs.items():
                vf = weight(f, base)
                if vf <= 0:
                    return False
                if j == len(certs) - 1:
                    continue
                e = correction[j][face]
                ve = weight(e, base)
                if ve >= 0:
                    return False
                g = [vf * x - ve * y for x, y in zip(e, (*f, 0, 0), strict=True)]
                wanted = set(product(*face))
                height = inner(g, points[next(iter(wanted))][: len(g)])
                if any(inner(g, p[: len(g)]) >= height for lab, p in points.items() if lab not in wanted):
                    return False
        return True

    def weight(f, base):
        return sum(x * base**i for i, x in enumerate(f[r::2]))

    base = 2
    while not valid(base):
        base *= base
    result = {}
    for label, x in points.items():
        a, prefix, suffix = new_coordinates(x, r, n, base)
        assert c + a > 0
        for bit, sign in enumerate((-1, 1)):
            result[label + (bit,)] = prefix + (sign * (c + a),) + suffix
    new_forms = []
    for j, fs in enumerate(certs):
        new = {}
        for face, f in fs.items():
            vf = weight(f, base)
            g = list(f)
            g[r] -= vf
            g[r - 1] += n * vf
            for bit, sign in enumerate((-1, 1)):
                new[face + ((bit,),)] = rewrite(g, sign * vf, r, n, base)
                totals["上下图面"] += 1
        if j:
            for face, f in certs[j - 1].items():
                e = correction[j - 1][face]
                vf, ve = weight(f, base), weight(e, base)
                g = [vf * x - ve * y for x, y in zip(e, (*f, 0, 0), strict=True)]
                new[face + ((0, 1),)] = rewrite(g, 0, r, n, base)
                totals["区间束面"] += 1
        new_forms.append(new)
    return result, new_forms


def main():
    totals = Counter()
    for r, n, k, s in [(1, 5, 0, 6), (2, 4, 0, 4), (2, 7, 1, 2), (1, 7, 2, 3), (1, 9, 3, 2)]:
        points, certs = initial(r, n, k)
        for added in range(s + 1):
            sizes = [n] * r + [2] * added
            check_faces(r, sizes, points, certs, totals)
            if added < s:
                points, certs = extend(r, points, certs, totals)
        assert len(next(iter(points.values()))) == r + 1 + 2 * k
        if (r, n, k) == (2, 7, 1):
            assert len(points) == 196 and len(certs[1]) - len(certs[0]) == 1372
        print(f"已核对 {r} 个 {n - 1} 维单形、{s} 个线段因子及全部中间层，保留至 {k} 维骨架。")
    print("整数核验通过", dict(totals))


if __name__ == "__main__":
    main()
