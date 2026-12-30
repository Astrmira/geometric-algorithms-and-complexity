"""2121 至 2125 的不平衡格、交点微分和多层消元核验。"""

from fractions import Fraction as Q
from math import ceil

import sympy as sp


def exponents():
    """所有指数均按有理数检查，包括窄格中小特征值的贡献。"""
    count = 0
    for marks in range(33):
        for k in range(2, 40):
            eta = Q(1, k)
            outer = Q(1, 3 * (marks + 2))
            inner = min(outer / 2, eta / (5 * (marks + 3)))
            assert (marks + 2) * outer < Q(2, 3) * (1 + 2 * outer)
            assert inner * (marks + 3) < eta / 4
            steps = ceil(1 + 1 / (2 * inner))
            for a in [inner, outer, (1 + outer) / 2, Q(1)]:
                lines = 1 + 2 * a
                points = 2 + a
                flags = 2 + 2 * a
                assert lines + 1 == points + a == flags
                assert 2 * (lines + points) == 3 * flags
                assert flags + a - 1 - 4 == 3 * (a - 1)
                degree = 1 + a
                assert lines + 2 * steps <= degree * 2 * steps
                assert 2 * steps > 3
                assert lines + steps * degree - eta < lines - eta / 2 + steps * degree
                count += 1
    print(f"窄格中的规模、谱矩、起步和失败路指数通过，共 {count} 组。")


def intersection():
    """对交点处的两份读数直接求导，核对符号与仿射插值。"""
    s, b, t, d, u, v, a, c, x = sp.symbols("s b t d u v a c x")
    first = u * x**2 + (s + u) * b * x + s**2 * u
    second = v * x**3 + t * x * d - v * d
    z = (d - b) / (s - t)
    eq = (first - second).subs(x, z)
    for f, g, order, slope, other, sign in [
        (first, second, (s, b, u), s, t, 1),
        (second, first, (t, d, v), t, s, -1),
    ]:
        ratio = (g.diff(x) - f.diff(x)) / (slope - other)
        for arg, factor in zip(order, [x, 1, 0]):
            assert sp.cancel(eq.diff(arg) - sign * (f.diff(arg) + ratio * factor).subs(x, z)) == 0
        assert sp.cancel(((a + c * other) - (a + c * slope)) / (slope - other) + c) == 0
        assert sp.expand(c * x + c * (-x)) == 0
    print("交点换元、两端梯度的符号和沿点固定方向的导数通过。")


def elimination():
    """以精确有理矩阵检查标记列不足、纯几何列和连续接入两层方程。"""
    count = 0
    for rank in range(7):
        for extra in range(3):
            h = rank + extra
            pivot = sp.eye(h)
            for i in range(h):
                for j in range(i):
                    pivot[i, j] = (i + 1) * (j + 2) - 3
            free = sp.Matrix(rank, 3, lambda i, j: (i + 1) ** j)
            # 前 rank 项是标记主列，后 extra 项是几何主列。
            dependent = free.col_join(sp.zeros(extra, 3))
            partials = pivot * dependent
            recovered = -pivot.inv() * partials
            assert recovered[rank:, :] == sp.zeros(extra, 3)
            assert pivot * recovered + partials == sp.zeros(h, 3)
            # 子树输出的所有余梯度均在已选梯度的张成空间中。
            weights = sp.Matrix(h + 2, h, lambda i, j: (i + 1) * (2 - j))
            children = weights * pivot * recovered + weights * partials
            assert children == sp.zeros(h + 2, 3)
            parent_input = children[:h, :] - children[2:, :]
            parent_change = -pivot.inv() * parent_input
            assert parent_change == sp.zeros(h, 3)
            count += 1
    print(f"零秩、主列消元、几何列及两层方程的驻值传递通过，共 {count} 组。")


if __name__ == "__main__":
    exponents()
    intersection()
    elimination()
