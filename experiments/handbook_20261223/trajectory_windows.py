"""用整数网格和有理角序核验 1091–1095 的有限步骤。"""
from bisect import bisect_right
from fractions import Fraction as F
from itertools import combinations, product
from random import Random


def schedule():
    count = 0
    for j in range(1, 260):
        for a in range(1, j + 1):
            b = 1 << (a.bit_length() - 1)
            cut = j // b * b
            assert cut - 4 * b < max(1, j - 2 * a + 1) <= j - a + 1 <= cut
            count += 1
    return count


def grid():
    # 直接使用 1092 的真实伸长横坐标。凸组合取自所有选中的整数角。
    rng = Random(1092)
    rows = guards = checked = 0
    for h in (6, 7, 8):
        m = 2 ** h
        x = [(4 * m) ** i for i in range(m + 1)]
        guards += m // 16
        avoid = [(rng.randint(1, m), rng.randint(1, m)) for _ in range(m // 16)]
        for e in range(m // 2 + 1, m + 1):
            for b in range(1, m // 2 + 1):
                good = [t for t in range(2, h)
                        if not any(e - 2 ** t < i <= e and b <= y < b + 2 ** (h - t)
                                   for i, y in avoid)]
                if 4 * len(good) < 3 * (h - 2):
                    continue
                rows += 1
                if b % 7:
                    continue
                caps = {}
                pool = []
                starts = 0
                for t in good:
                    high = b + 2 ** (h - t) - 1
                    for i in range(e - 2 ** t + 1, e + 1):
                        caps[i] = max(caps.get(i, b), high)
                        if e - i >= 2 ** (t - 1):
                            age = 2 ** e - 2 ** i + 1
                            assert 2 ** (e - 1) <= age <= 2 ** e
                            starts += high - b + 1
                    for i in (e - 2 ** t + 1, e):
                        pool.extend(((x[i], b), (x[i], high)))
                assert 8 * starts >= 3 * m * (h - 2)
                assert all(i not in caps or y < b or y > caps[i] for i, y in avoid)
                for _ in range(12):
                    chosen = rng.choices(pool, k=3)
                    weights = [rng.randint(1, m) for _ in chosen]
                    den = sum(weights)
                    xx = sum(w * v[0] for w, v in zip(weights, chosen))
                    yy = sum(w * v[1] for w, v in zip(weights, chosen))
                    j = bisect_right(x, (xx - 1) // den)
                    assert j in caps and b <= yy // den <= caps[j]
                    checked += 1
    assert rows and checked
    return rows, guards, checked


def slope(u, v):
    return F(v[1] - u[1], v[0] - u[0])


def at(u, v, x):
    return u[1] + (x - u[0]) * slope(u, v)


def arc(x):
    return x, -x * x


def quantiles(values):
    a = sorted(values)
    n = len(a)
    return a[(n - 1) // 2], a[(3 * n - 1) // 4]


def step(k):
    return F(17, 16) ** k


def digit(n):
    j = 0
    while step(j + 1) <= n:
        j += 1
    return j


def examples(sign):
    # 把右端的一簇外点放在两个可选基边之间，改变未登记的那一档。
    # 中间各条均有两点，全部在严格凹的有理曲线上。
    unit = 10 ** 6
    data = ([-9 * unit - j for j in range(709)]
            + [5 * unit + j for j in range(665)]
            + [14 * unit + j for j in range(83)]
            + [-3 * unit, -2 * unit, 2 * unit, 3 * unit]
            + [j for i in range(-3, 4) for j in (4 * i, 4 * i + 1)])
    universe = sorted(arc(sign * j) for j in data)
    strip = {arc(sign * j): (j + 12) // 4 if abs(j) < 100 else 1000 + j for j in data}
    guards = []
    for ax, zx, qy in product((-3, -2), (2, 3), (-225, -170)):
        p, q = sorted(((-15 * unit * sign, -225 * unit * unit),
                       (15 * unit * sign, qy * unit * unit)))
        aa, zz = sorted((arc(sign * ax * unit), arc(sign * zx * unit)))
        core = [u for u in universe if abs(u[0]) < 100]
        sub = [aa] + core + [zz]
        plus, minus = {}, {}
        for u in sub:
            early = [p] + [v for v in sub if v < u and strip[v] != strip[u]]
            late = [q] + [v for v in sub if v > u and strip[v] != strip[u]]
            upper = min(slope(v, u) for v in early)
            lower = max(slope(u, v) for v in late)
            assert lower < upper
            plus[u] = {w for w in universe if w > u and slope(u, q) <= slope(u, w) <= upper}
            minus[u] = {w for w in universe if w < u and lower <= slope(w, u) <= slope(p, u)}
        types = {(digit(len(plus[u])), digit(len(minus[u]))) for u in sub}
        assert len(types) == 1
        jp, jm = next(iter(types))
        keys = []
        for u, v in combinations(core, 2):
            if strip[u] != strip[v]:
                continue
            assert u in minus[v] and v in plus[u]
            gamma = slope(u, v)
            pos = sorted((w for w in universe if w > u and slope(u, w) < gamma),
                         key=lambda w: -slope(u, w))[:int(step(jp + 1))]
            neg = sorted((w for w in universe if w < v and slope(v, w) > gamma),
                         key=lambda w: slope(v, w))[:int(step(jm + 1))]
            pos = {w for w in pos if w > u and strip[w] != strip[u]}
            neg = {w for w in neg if w < u and strip[w] != strip[u]}
            assert plus[zz] <= pos and minus[aa] <= neg
            for end, common in ((aa, minus[aa]), (zz, plus[zz])):
                x = end[0]
                assert all(at(p, q, x) <= at(u, w, x) <= end[1] for w in common)
            qp = quantiles(gamma - slope(u, w) for w in pos)
            qm = quantiles(slope(w, u) - gamma for w in neg)
            assert qp[0] > 0 and qm[0] > 0
            if qp[0] >= qm[0]:
                keys.append(((u, v, 1, jp), jm, qp[0], qp[1]))
            else:
                keys.append(((u, v, -1, jm), jp, qm[0], qm[1]))
        assert len({key[0][2] for key in keys}) == 1
        width = min(core[0][0] - aa[0], zz[0] - core[-1][0])
        assert (core[-1][0] - core[0][0]) * 10000 <= width
        assert max(k[2] for k in keys) <= 40 * min(k[3] for k in keys)
        guards.append((p, q, aa, zz, keys, width))
    return guards


def sharing():
    compared = varied = 0
    for sign in (-1, 1):
        sets = examples(sign)
        for _, _, _, _, first, width in sets:
            top = max(k[2] for k in first)
            for entry in first:
                anchor = entry[0][0]
                t = anchor[0]
                y = anchor[1] - top * width / 500
                for p, q, aa, zz, second, width2 in sets:
                    if width2 < width:
                        continue
                    for x, z in product(first, second):
                        if x[0] != z[0]:
                            continue
                        compared += 1
                        varied += x[1] != z[1]
                        assert x[2:] == z[2:]
                        u, v = z[0][:2]
                        upper = at(u, v, t) - z[2] * abs(t - u[0])
                        assert aa[0] <= t <= zz[0] and at(p, q, t) <= y <= upper
    assert varied > 0
    return compared, varied


if __name__ == "__main__":
    print("时刻下取整", schedule())
    print("共同角、外部刺点、凸组合", *grid())
    print("跨凸包共用、另一侧换档", *sharing())
    print("通过。未对任意点集作有限替代。")
