"""2130 至 2135 的分格计数、消元、一阶方向传递及换根核验。"""

import itertools
import random

import sympy as sp


def counting():
    """核对两级格子、分组与重复次数的主项。"""
    for b, t, h, m, copies in [(36, 9, 360, 3600, 5), (12, 6, 120, 2400, 11)]:
        assert (m // b) ** 2 * b**2 == m**2
        assert (m // b) * b == m
        n = m**2 * copies * b
        assert (m // b) ** 2 * n * b == m**4 * copies
        shared = m * b**2 * (m * b // h) * copies // b
        assert shared == n * b // h
        assert n * (h // b) == shared * (h // b) ** 2
        # 第二次选格时按不同相交行计，同一交点的记录要除去重复。
        assert (m * copies * b) // copies == m * b
        assert (m * t // b) * t * (b // t) ** 2 == m * b
    print("两步路的两次计费、小格的公共记录数、两层抽样计数通过。")


def eliminate():
    """任意秩的未知列，选主块后还剩一个纯目标方向。"""
    rnd = random.Random(2131)
    for d in range(6):
        x = sp.eye(d)
        for i, j in itertools.combinations(range(d), 2):
            x[i, j] = rnd.randrange(-4, 5)
        c = sp.Matrix(1, d, [rnd.randrange(-8, 9) for _ in range(d)])
        f = sp.Matrix(d, 3, [rnd.randrange(-5, 6) for _ in range(3 * d)])
        top = x.row_join(x * f)
        n = top.col_join(c * top)
        target = sp.Matrix(d + 1, 1, list(range(d)) + [1])
        target[-1] += (c * target[:d, :])[0]
        lam = (-c).row_join(sp.eye(1))
        assert lam * n == sp.zeros(1, d + 3)
        assert lam * target == sp.eye(1)
        pivot = n[:, :d].row_join(target)
        assert pivot.det() == 1
        assert (pivot.inv() * n[:, d:])[-1, :] == sp.zeros(1, 3)
    print("未知列秩零至五时，选原方程、加目标列及驻值消元通过。")


def signed_links():
    """两行的全部带符号子式与被传递的一阶方向。"""
    t, v = sp.symbols("t v")

    def side(s):
        return sp.Matrix([[1, s, 0, 0, 0], [0, 0, 1, s, s**2], [0, 0, 0, 1, 2 * s]])

    a, b = side(t), side(v)
    stacked = a.col_join(b)
    co = sp.Matrix(1, 6, [
        (-1)**j * stacked.extract([k for k in range(6) if k != j], range(5)).det()
        for j in range(6)
    ])
    assert (co * stacked).applyfunc(sp.expand) == sp.zeros(1, 5)
    w = (co[:, :3] * a).applyfunc(sp.expand)
    assert w != sp.zeros(1, 5)
    left = sp.Matrix([[1, t], [t, t**2], [1, 2]])
    right = left.subs(t, v)
    n, r = co[:, :3] * left, co[:, 3:] * right
    eq = stacked.row_join(sp.diag(left, right))
    assert (co * eq - sp.zeros(1, 5).row_join(n).row_join(r)).applyfunc(sp.expand) == sp.zeros(1, 9)
    # 一次传递只消掉对侧方向，返回原记录时只用第一面的方程。
    from_one = co[:, :3] * eq[:3, :] - sp.zeros(1, 5).row_join(n).row_join(sp.zeros(1, 2))
    assert from_one.applyfunc(sp.expand) == w.row_join(sp.zeros(1, 4))
    # 在第二面取次数不超过三的单项式即可表达全部子式。
    assert all(sp.Poly(z, v).degree() <= 3 for z in co)
    for x in (-3, 0, 2, 7):
        data = n.subs(t, x)
        degree = max(sp.Poly(z, v).degree() for z in data)
        if degree < 0:
            continue
        for z in data:
            assert sp.expand(sp.interpolate([(j, z.subs(v, j)) for j in range(degree + 1)], v) - z) == 0
    print("两批三方程的五阶子式、方向抵消、返回目标及单项式展开通过。")


def ranks():
    """取图坐标使公共核显式，兼查没有重叠的临界值。"""
    for d in range(11):
        g = sp.Matrix(d, 2, [n % 7 - 2 for n in range(2 * d)])
        kernel = sp.zeros(2, 2).col_join(sp.eye(2)).col_join(g)
        for count in range(d + 1):
            rows = []
            for part in range(2):
                data = sp.zeros(count + 1, 4 + d)
                data[0, 0], data[0, 1] = part, 1
                for j in range(count):
                    k = j if part == 0 else d - 1 - j
                    data[j + 1, 4 + k] = 1
                    data[j + 1, 2:4] = -g[k, :]
                assert data * kernel == sp.zeros(1 + count, 2)
                assert data.rank() == count + 1
                rows.append(data)
            assert rows[0].col_join(rows[1]).rank() == 2 + min(d, 2 * count)
    for length in range(1, 31):
        cap = 2**length
        for total in [0, 1, cap - 1, cap, cap + 1, 12 * cap + 3]:
            left = total
            for _ in range(length):
                left //= 2
            assert left == total // cap
            assert (left == 0) == (total < cap)
    print("两批约束的公共核、等号时无重叠的例子及换根三十步通过。")


if __name__ == "__main__":
    counting()
    eliminate()
    signed_links()
    ranks()
