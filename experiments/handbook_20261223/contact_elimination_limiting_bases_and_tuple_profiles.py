"""核验接触消元的齐次矩阵、输出极限的选基和频数预算。"""

from fractions import Fraction as F
from itertools import combinations, product
from math import comb


def powers(n, total):
    if n == 1:
        yield (total,)
    else:
        for first in range(total + 1):
            for tail in powers(n - 1, total - first):
                yield (first,) + tail


def check_columns():
    count = maximum = groups = 0
    for r, d in product(range(5), range(1, 5)):
        n = 2 * d + 2
        k = (r + 1) * (n - 2)
        size = comb(k + r, r)
        assigned = set()
        for row in powers(r + 1, k):
            limits = [n - 2] + [n - 1] * r
            a = next(i for i, b in enumerate(row) if b >= limits[i])
            multiplier = list(row)
            multiplier[a] -= limits[a]
            assigned.add((a, tuple(multiplier)))
            assert min(multiplier) >= 0 and sum(multiplier) + limits[a] == k
            # 最高次系数在乘回该方程时只能回到这一行。
            multiplier[a] += limits[a]
            assert tuple(multiplier) == row
        assert len(assigned) == size
        groups += 1
        count += size
        maximum = max(maximum, size)
    return groups, count, maximum


def check_chain():
    count = 0
    for d, r, h in product(range(1, 6), range(1, 6), range(1, 4)):
        t = F(1, 2**h)
        for _ in range(r):
            t = t**d
        assert t == F(1, 2**(h * d**r))
        count += 1
    return count


def det(u, v):
    return u[0] * v[1] - v[0] * u[1]


def check_bases():
    # 一列先取极限再选基。各有限项可能多出一个秩。
    base = [(3, -5), (0, -6), (-7, 2), (4, 8), (9, 3)]
    i, j = max(combinations(range(len(base)), 2), key=lambda ij: abs(det(base[ij[0]], base[ij[1]])))
    count = 0
    for k in (8, 16, 32, 64):
        t = F(1, 2**k)
        points = [(a + h * t, b - t, h**2 * t) for h, (a, b) in enumerate(base)]
        for h, x in enumerate(points):
            u, v = points[i], points[j]
            alpha, beta = det(x, v) / det(u, v), det(u, x) / det(u, v)
            p = F(det(base[h], base[j]), det(base[i], base[j]))
            q = F(det(base[i], base[h]), det(base[i], base[j]))
            assert max(abs(p), abs(q)) <= 1
            assert abs(alpha - p) + abs(beta - q) <= 4 * t
            assert all(alpha * a + beta * b == z for a, b, z in zip(u[:2], v[:2], x[:2]))
            assert abs(alpha * u[2] + beta * v[2] - x[2]) <= 64 * t
            count += 1
    return count


def check_moments():
    count = 0
    for q in range(1, 17):
        for p in range(0, q + 1):
            mu = F(p, q)
            for b in [F(0), (3 - mu) / 4, 1 - mu / 3, F(1)]:
                j = min(3, max(3 - b, 6 - mu - 4 * b))
                assert j + b <= 3 + (3 - mu) / 4
                assert j + 2 * b <= 3 + (3 - mu) / 2
                for l in range(3, 13):
                    goal = {3: (11 - mu) / 2, 4: max(6, (25 - 3 * mu) / 4)}.get(l, l + 2)
                    assert max(j + 1 + (l - 1) * b, j + 2 + (l - 3) * b) <= goal
                    count += 1
    return count


def check_projection():
    # 用精确有理折线核对两端分开时，每段的差斜率同号。
    count = 0
    for h in range(8, 20):
        for slope in (-1, 1):
            for signs in product((-1, 1), repeat=5):
                values = [slope * F(i - 2, 2**h) + F(z, 2**(h + 4)) for i, z in enumerate(signs)]
                assert all(slope * (y - x) > 0 for x, y in zip(values, values[1:]))
                assert sum(x * y < 0 for x, y in zip(values, values[1:])) == 1
                count += 1
    return count


if __name__ == "__main__":
    print("齐次窗口组数、列配对总数、最大矩阵行数", check_columns())
    print("连续乘方正下确界核对数", check_chain())
    print("极限选基和附加秩的核对数", check_bases())
    print("命中分布与元组次数的端点核对数", check_moments())
    print("分离折线的相交核对数", check_projection())
