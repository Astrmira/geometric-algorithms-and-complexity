"""精确核验两列乘积消去、十九个位置读数及其与七步表的区别。"""

from fractions import Fraction as Q
from itertools import combinations, product


def coefficients(left, right):
    """返回两个区间多项式之积在每一幂上的系数。"""
    out = {}
    for i, j in product(range(*left), range(*right)):
        out[i + j] = out.get(i + j, 0) + 1
    return out


def pivots(b, z):
    """从低幂开始，以有理行消元求乘积空间的全部可达首项。"""
    rows = {}
    for x, y in product(b, z):
        u = coefficients(x, y)
        while u:
            i = min(u)
            if i not in rows:
                rows[i] = {j: Q(t, u[i]) for j, t in u.items()}
                break
            top = u[i]
            for j, t in rows[i].items():
                u[j] = u.get(j, 0) - top * t
                if u[j] == 0:
                    del u[j]
    return set(rows)


def slots(edges):
    """把一列所有基区间合并为实际使用的两组读数。"""
    pre = {i for x, y in edges for i in range(x, y)}
    post = {x for e in edges for x in e}
    matched = [{i for i in pre if i + s in post} for s in (0, 1)]
    return pre, post, matched


def search():
    """遍历端点在零至四的全部已删空位区间基。"""
    data = []
    for k in (2, 3, 4):
        for edges in combinations(combinations(range(5), 2), k):
            if edges[0][0] != 0 or any(y > z for (_, y), (z, _) in zip(edges, edges[1:])):
                continue
            pre, post, matched = slots(edges)
            data.append((edges, len(pre) + len(post), matched))
    seen = 0
    best = 100
    example = (((0, 1), (2, 4)), ((0, 2), (2, 3)))
    found = False
    for (u, h, p), (v, k, q) in product(data, repeat=2):
        trial = pivots(u, v)
        possible = {i + j for s in (0, 1) for i, j in product(p[s], q[s])}
        seen += 1
        if trial - possible:
            best = min(best, h + k + 6)
        if (u, v) == example:
            assert trial - possible == {3}
            found = True
    assert found and best == 19
    return seen, best


def determinant():
    """核验两个时段的位置集合与新旧两个二次型的高度公式。"""
    assert slots(((0, 1), (2, 4)))[:2] == ({0, 2, 3}, {0, 1, 2, 4})
    assert slots(((0, 2), (2, 3)))[:2] == ({0, 1, 2}, {0, 2, 3})
    count = 0
    for step in range(-5, 0):
        t = Q(4) ** step
        first = (t**2 + t**3) * (1 + t) - t**2
        assert first == t**3 * (2 + t)
        p, q, u = (sum(t**i for i in range(j, 7)) for j in (0, 2, 4))
        second = q * q - p * u
        assert second == t**7 * (1 + t) ** 2
        for a, b, c, z in product(range(-1, 2), repeat=4):
            for den, factor in ((1, first), (p, second)):
                base, lin, pair = Q(4)**a * den, Q(4)**c, Q(4)**(b + z) * factor
                for rank in (1, 37):
                    ell, i, j, k = 613, Q(1, 23), Q(1, 317), Q(1, 1371)
                    s = base * (ell**2 - i**2)
                    w = rank * s + lin * (ell + j + i)
                    u1 = pair * (ell - j - i) * k
                    u2 = rank * u1 + (pair / base) * (lin * k)
                    assert s * u2 - w * u1 == lin * pair * (2 * i * j + j**2) * k
                    assert w / s - rank == lin / base * (1 / (ell - i) + j / (ell**2 - i**2))
                    count += 1
    return count


def compare(n):
    """枚举指定主码的一切普通拆法，另检查是否有七项等差数列。"""
    a, b, c, z = (64**i for i in range(1, 5))
    shifts = {64 ** (5 + j) for j in range(n)}
    f = b + c + z - a + 3
    early = {a, c, b, b + 2, b + 3, z, z + 1, z + 2}
    late = {a, a + 1, c, c + 1, b, b + 1, b + 2, b + 4, z, z + 2, z + 3}
    domain = early | {x - v for v in shifts for x in late}
    assert len(domain) == 8 + 11 * n
    assert not any(all(x + i * (y - x) in domain for i in range(2, 7))
                   for x, y in combinations(domain, 2))
    support = {x: {x - y for y in domain} for x in domain | late}
    assert set.intersection(*(support[x] for x in late)) == shifts
    pairs = {}
    for x, y in product(domain, repeat=2):
        pairs.setdefault(x + y, []).append((x, y))
    best = count = 0
    for x, y in product(domain, repeat=2):
        for r, s in pairs.get(f + x - y, ()):
            assert y + r + s - x == f
            count += 1
            best = max(best, len(support[x] & support[y] & support[r] & support[s]))
    assert 0 < best <= 2
    return n, len(domain), count, best


if __name__ == "__main__":
    print("有限区间基对数、最少读数", *search())
    print("精确斜率及法向高度恒等式数", determinant())
    for size in (2, 3, 5, 8, 13):
        print("新表平移数、位置数、旧分解数、旧平移最大值", *compare(size))
