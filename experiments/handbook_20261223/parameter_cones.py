"""对归一化装填中的分支、子式的零值极限及生成锥做精确复算。"""

from fractions import Fraction as F
from itertools import combinations, product
from math import prod


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def det(rows):
    if len(rows) == 1:
        return rows[0][0]
    return sum((-1)**j * a * det([u[:j] + u[j + 1:] for u in rows[1:]])
               for j, a in enumerate(rows[0]))


def branching():
    """使用有理数 η=1/8，避免对数取整影响分支不等式。"""
    checks = 0
    for n in range(8, 445):
        for a in range(1, n // 2 + 1):
            c = min(a // 8, n - 2*a)
            b = n - a - c
            assert a + b + c == n and b >= a
            assert 7 * (a+c) <= 8 * a
            assert (1 + F(7 * (a+c), 8*b))**8 >= (1 + F(a+c, b))**7
            checks += 1
    return checks


def minors(rows, point, shift, subsets, values):
    # 按趋零参数的最低次数取首项，保留符号。
    n, d = len(rows), len(point)
    a = [dot(row, point) for row in rows]
    b = [dot(row, shift) for row in rows]
    assert all(b)
    excluded = [set(range(n)) - set(B) for B in subsets]
    orders = [sum(a[i] == 0 for i in E) if v else n + 1 for v, E in zip(values, excluded)]
    first = min(orders)
    assert first < n
    prods = [v * prod((a[i] or b[i]) for i in E) if h == first else 0
             for h, v, E in zip(orders, values, excluded)]
    norm = max(map(abs, prods))
    assert norm
    signs = tuple(1 if (a[i] or b[i]) > 0 else -1 for i in range(n))
    vec = tuple(F(x, norm) for x in prods)
    return vec, signs, a


def ratios(rows, B, vec, signs, values, shift, lookup):
    # 直接由换行行列式和线性评价的最低次数相除，用归一化子式比复核。
    base = [rows[k] for k in B]
    den = det(base)
    out = []
    for j, row in enumerate(rows):
        coeff, rr = [], []
        for t, i in enumerate(B):
            num = det(base[:t] + [row] + base[t + 1:])
            c = F(num, den)
            coeff.append(c)
            if num == 0:
                x = F(0)
            elif values[j] == 0:
                assert values[i] == 0
                x = c * F(dot(rows[i], shift), dot(rows[j], shift))
            else:
                x = c * F(values[i], values[j])
            rr.append(x)
            if j not in B:
                new = list(B)
                new[t] = j
                inv = sum(l > r for l, r in combinations(new, 2))
                assert vec[lookup[tuple(sorted(new))]] * (-1)**inv == x * vec[lookup[B]]
        assert sum(rr) == 1
        assert dot([values[i] for i in B], coeff) == values[j]
        out.append((coeff, rr, signs[j]))
    return out


def check_cone(B, records, signs, vals, delta):
    d = len(B)
    order = [signs[i] for i in B]
    constraints = {tuple(int(i == k) for k in range(d)) for i in range(d)}
    for coeff, rr, _ in records:
        k = max(range(d), key=lambda t: abs(rr[t]))
        assert abs(rr[k]) >= F(1, d)
        for t, c in enumerate(coeff):
            if not c:
                continue
            for sign in (-1, 1):
                entry = [F(0)] * d
                entry[k] += abs(coeff[k]) / (4*d) - sign * rr[t] / rr[k] * coeff[k] * order[k]
                entry[t] += sign*c*order[t]
                constraints.add(tuple(entry))
    magnitudes = [abs(vals[i]) for i in B]
    assert all(dot(r, magnitudes) >= 0 for r in constraints)
    # 逐对压缩约束，保留各方向最强的下界。
    lines = {}
    for row in constraints:
        if min(row) >= 0:
            continue
        pos = [j for j, x in enumerate(row) if x > 0]
        neg = [j for j, x in enumerate(row) if x < 0]
        assert len(neg) == len(pos) == 1
        i, j = pos[0], neg[0]
        v = -row[j] / row[i]
        old = lines.get((i, j))
        if old is None or v > old[0]:
            lines[i, j] = (v, row)
    reduced = [r for _, r in lines.values()]
    reduced += [tuple(int(i == k) for k in range(d)) for i in range(d)]
    rays = set()
    for tight in combinations(reduced, d - 1):
        v = tuple((-1)**j * det([row[:j] + row[j+1:] for row in tight]) for j in range(d))
        if not any(v):
            continue
        for sign in (-1, 1):
            w = tuple(sign*x for x in v)
            if min(w) < 0 or any(dot(r, w) < 0 for r in reduced):
                continue
            assert all(dot(r, w) >= 0 for r in constraints)
            rays.add(tuple(F(x, sum(w)) for x in w))
    assert rays
    for w in rays:
        point = [x*y for x, y in zip(w, order)]
        assert all(sgn*dot(c, point) >= 0 for c, _, sgn in records)
    # 中心周围允许的小位移必须仍满足全部不等式。
    da = [abs(vals[i])*(1+(t+1)*delta) for t, i in enumerate(B)]
    assert all(dot(r, da) >= 0 for r in constraints)
    return len(rays)


def run():
    total = zeros = comparisons = cone_count = ray_count = 0
    for d in (2, 3, 4):
        rows = [tuple(k**i for i in range(d)) for k in range(-2, 3)]
        rows.extend([rows[-1], tuple(-x for x in rows[0]), (0,)*(d-1)+(1,)])
        subsets = list(combinations(range(len(rows)), d))
        lookup = {b: i for i, b in enumerate(subsets)}
        values = [det([rows[j] for j in b]) for b in subsets]
        shift = tuple(7**i for i in range(d))
        delta = F(1, 1000*d**3)
        for ix, point in enumerate(product(range(-2, 3), repeat=d)):
            vec, signs, vals = minors(rows, point, shift, subsets, values)
            B = subsets[max(range(len(vec)), key=lambda k: abs(vec[k]))]
            basis = ratios(rows, B, vec, signs, vals, shift, lookup)
            assert all(max(map(abs, x)) <= 1 for _, x, _ in basis)
            total += 1
            zeros += 0 in vals
            comparisons += (len(rows)-d)*d
            if ix % (2*d+1) == 0 or not any(point):
                ray_count += check_cone(B, basis, signs, vals, delta)
                cone_count += 1
    print("闭侧分支不等式核对", branching(), "组。")
    print("子式中心、含零值的中心、换行比较", total, zeros, comparisons)
    print("压缩后的多面锥与逐一核对的生成射线", cone_count, ray_count)


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    run()
