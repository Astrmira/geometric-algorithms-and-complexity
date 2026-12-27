"""用精确有理数核验旗向量、分组消元、成对运动与斜率系数。"""
from fractions import Fraction
from itertools import combinations, product
from math import comb


def rank(rows):
    """有理数行消元，按首个非零位置存基。"""
    basis = {}
    for row in rows:
        v = list(map(Fraction, row))
        for j in range(len(v)):
            if not v[j]:
                continue
            if j not in basis:
                basis[j] = [a / v[j] for a in v]
                break
            v = [a - v[j] * b for a, b in zip(v, basis[j])]
    return len(basis)


def multiply(a, b):
    c = [0] * (len(a) + len(b) - 1)
    for i, u in enumerate(a):
        for j, v in enumerate(b):
            c[i + j] += u * v
    return c


def triple(xs, ys):
    x, y, z = xs
    u, v, w = ys
    return (y - x) * (w - u) - (z - x) * (v - u)


def first_motion():
    slopes = [-2, -1, 1, 3]
    polys = []
    for i in range(len(slopes)):
        c = [1]
        for s in slopes[i + 1:]:
            c = multiply(c, [-s, 1])
        polys.append(c + [0] * (4 - len(c)))

    def reading(i, x, y, s):
        a, b, c, d = polys[i]
        u = -d * y * y
        v = a * x * x + b * x * y + c * y * y
        return v - s * u

    count = 0
    for ell, s in enumerate(slopes):
        for intercept in range(-3, 4):
            for xs in combinations(range(-3, 4), 3):
                for i in range(ell + 1):
                    ys = [reading(i, x, s * x + intercept, s) for x in xs]
                    assert (triple(xs, ys) != 0) == (i == ell)
                    count += 1
    matrix = [[sum(c * s ** j for j, c in enumerate(poly)) for s in slopes]
              for poly in polys]
    assert rank(matrix) == len(slopes)
    for x, y in product(range(-3, 4), repeat=2):
        flags = [[1, x] + [reading(i, x, y, s) for i in range(4)] for s in slopes]
        assert rank(flags) <= 2
        assert rank([[a * b for a in row for b in row] for row in flags]) <= 3
    return count


def series_check():
    orders = [1, 3, 6]
    count = 0
    for s, a, ell in product(range(-2, 3), range(3), range(3)):
        slope = [s, a, s * a, 2 - s, a * a, 1 - a, a - s]
        intercept = [2, 1, -1, 0, s, a, 7]
        n = orders[ell]
        for xs in combinations(range(-3, 4), 3):
            series = []
            for x in xs:
                horizontal = [x, x * x - 3, x + 1, x ** 3, a - x, 3, s + x]
                vertical = [q + b for q, b in zip(multiply(slope, horizontal), intercept)]
                vertical[n] += x * x
                series.append((horizontal, vertical))
            # 在可自由填写的尾部故意使用不相同的系数。
            for k in orders[:ell + 1]:
                values = []
                for x, (u, v) in zip(xs, series):
                    patched = slope[:n] + [x - j for j in range(n, 7)]
                    z = v[k] - sum(patched[j] * u[k - j] for j in range(k))
                    assert z == intercept[k] + slope[k] * x + (x * x if k == n else 0)
                    values.append(z)
                assert (triple(xs, values) != 0) == (k == n)
            (u, a0), (v, a1), (w, a2) = series
            sub = lambda left, right: [x - y for x, y in zip(left, right)]
            det = sub(multiply(sub(v, u), sub(a2, a0)), multiply(sub(w, u), sub(a1, a0)))
            assert det[:n] == [0] * n
            assert det[n] == triple(xs, [x * x for x in xs])
            count += 1
    return count


def filtered_classes():
    # 依次测试两个退出位置和一个根重数。因子在本类非零、在全部后类为零。
    groups = list(product(range(3), range(3), range(1, 4)))
    points = [(a, b, c, x) for a, b, c in groups for x in range(3)]

    def factor(group, p):
        a, b, c = group
        i, j, k, _ = p
        f = 1
        for u in range(a + 1, 3):
            f *= i - u
        for u in range(b + 1, 3):
            f *= j - u
        # 使用 W^k/(1-W)^(k+1) 的三阶截断，在零处取第 c 阶导数并除以 c 的阶乘。
        f *= comb(c, k) if k <= c else 0
        return f

    columns = []
    for g in groups:
        mask = [factor(g, p) for p in points]
        assert all((m != 0) for p, m in zip(points, mask) if p[:3] == g)
        assert all(m == 0 for p, m in zip(points, mask) if p[:3] > g)
        for j in range(3):
            columns.append([m * p[3] ** j for p, m in zip(points, mask)])
    assert rank(columns) == len(points)
    return len(groups), len(points)


if __name__ == "__main__":
    print("成对运动的仿射性与首次弯曲", first_motion(), "项通过，四个方向的曲率矩阵满秩")
    print("稀疏阶数的系数补尾与三点行列式首项", series_check(), "组通过")
    classes, total = filtered_classes()
    print("退出时刻和根重数", classes, "类，乘因子后合并求值秩为", total)
