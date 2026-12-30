"""2109 至 2115 的局部微分、四步传递及树的有限计数。"""

from fractions import Fraction
from itertools import product

import sympy as sp


def verify_transfer():
    """核对混合方向的符号，以及可变参照下两个方向的读数。"""
    x, s, b, z, v, u = sp.symbols("x s b z v u")
    h = sp.Function("h")
    g = sp.Function("g")
    gain = 2 + s**2 + x**2 + (x + b * z)**2
    value = h(x, s * x + b)
    mark = g(s, b, z)
    forward = value + gain * (v - mark)
    inverse = mark + (u - value) / gain

    def pencil(expr):
        return sp.diff(expr, s) - x * sp.diff(expr, b)

    def zero(expr):
        assert sp.cancel(sp.expand(expr.doit())) == 0

    zero(inverse.subs(u, forward) - v)
    point_rate = sp.diff(forward, x)
    line_rate = pencil(inverse)
    zero(point_rate.subs(v, mark) - sp.diff(value, x))
    zero(line_rate.subs(u, value) - pencil(mark))
    pulled = sp.cancel(line_rate.subs(u, forward))
    zero(pencil(forward) + sp.diff(forward, v) * pulled)
    zero(sp.diff(forward, b) - sp.diff(forward, v) * sp.diff(pulled, x)
         - pencil(point_rate) - sp.diff(point_rate, v) * pulled)
    zero(sp.diff(pulled, x).subs(v, mark) + sp.diff(mark, b))
    zero(pencil(point_rate.subs(v, inverse)).subs(u, value) - sp.diff(value, b))

    # 用同一条直线上的两点消去中间行标记。
    w = sp.Symbol("w")
    old = inverse.subs(x, w)
    pair = forward.subs(v, old)
    zero(sp.diff(pair, z).subs(u, value.subs(x, w)))
    zero(pair.subs(u, value.subs(x, w)) - value)

    # 单独使用一般的正反导数，检查两个已知参照给出的括号差。
    t, dx, dy, fx, fb, fv, tp, tr = sp.symbols("t dx dy fx fb fv tp tr")
    dt = (dy - t * dx) / (x - w)
    fs = x * fb - fv * tp
    actual = fx * dx + fs * dt - w * fb * dt + fv * tr * dt
    expected = fx * dx + (fb + fv * (tr - tp) / (x - w)) * (dy - t * dx)
    zero(actual - expected)
    ds, db, gs, gb, gu, ri, rj = sp.symbols("ds db gs gb gu ri rj")
    motion = -(x * ds + db) / (s - t)
    dual_actual = gs * ds + gb * db + gu * (ri - rj) * motion
    dual_formula = (gs - x * gb) * ds + (gb - gu * (ri - rj) / (s - t)) * (db + x * ds)
    zero(dual_actual - dual_formula)
    print("互逆、混合偏导、参照偏导和移动交点的恒等式通过。")


def verify_four_steps():
    """在有理点上重建两段，直接核对复合的四个偏导。"""
    a, b, z, w, u = sp.symbols("a b z w u")

    def value(x, y):
        return (x + y)**2 + x * y**2

    def one(x0, y0, x1, y1, param, known):
        slope = (y1 - y0) / (x1 - x0)
        scale = 2 + (param * slope + x1)**2
        return value(x1, y1) + scale * (known - value(x0, y0))

    # 直接代真实起点之前先求导，允许中间位置和两个参照一起动。
    mid = one(-2, 1, a, b, z, u)
    final = one(a, b, 3, -1, w, mid)
    tests = [final - value(3, -1)] + [sp.diff(final, t) for t in (a, b, z, w)]
    for expr in tests:
        assert sp.cancel(expr.subs(u, value(-2, 1))) == 0

    # 核对不平衡格内的抽样指数以及两类方向的临界主幂。
    k = Fraction(3, 8)
    assert Fraction(2, 3) * (1 + 2 * k) - 3 * k == Fraction(1, 24)
    vertices, degree = 3, 1
    paths = vertices + 4 * degree
    pairs = 2 * paths - (6 + 2 * degree)
    assert pairs == 2 * vertices
    print("四步复合的中间两坐标、两个参照方向及 1/24 余量通过。")


def verify_dimensions():
    """分别沿两个方向计入内部树坐标，枚举可行的最小费用。"""
    count = 0
    for a, b, c, p, q in product(range(8), range(8), range(12), range(4), range(4)):
        if min(c - a, c - b) < 0:
            continue
        x = 2 + p + a
        y = 2 + q + b
        d = 3 + p + q + c
        required = x + y + p + q
        upper = x + 2 * (d - x) + d - y
        reverse = y + 2 * (d - y) + d - x
        assert upper == reverse
        assert upper - required == 3 * c + 1 - 2 * (a + b)
        if b == c:
            assert (upper >= required) == (b >= 2 * a - 1)
        count += 1

    levels = []
    edges, marks, leaves = 2, 2, 2
    for depth in range(1, 8):
        assert marks == 1 + 2**(depth - 1)
        levels.append((edges, marks, leaves))
        # 对每种已有独立项数，检查全部不再增长时必须达到的范围。
        costs = {marks}
        for _ in range(marks - 1):
            new = set()
            for old in costs:
                for grow in range(marks + 1):
                    if grow > 0 or 3 * old + 1 >= 2 * (old + marks):
                        new.add(old + grow)
            costs = new
        assert min(costs) == 2 * marks - 1
        edges, leaves = marks * (edges + 1), leaves * marks
        marks = min(costs)
    assert levels[:3] == [(2, 2, 2), (6, 3, 4), (21, 5, 12)]
    print(f"两种方向共核对 {count} 组维数，前七层递推通过。")
    print("前三层的边数、必需实数、叶位数分别为", levels[:3])


if __name__ == "__main__":
    verify_transfer()
    verify_four_steps()
    verify_dimensions()
