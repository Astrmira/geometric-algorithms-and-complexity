"""核对 2116 至 2120 的换参照恒等式、方向导数和维数计算。"""

from itertools import product

import sympy as sp


def zero(expr):
    assert sp.cancel(expr) == 0


def change_of_coordinates():
    """正反几何坐标代换及真实残差的符号。"""
    x, y, s, b, r, t, e, f, g = sp.symbols("x y s b r t e f g")
    end_y = s * r + b + e
    mid_y = s * x + b + f
    end_intercept = mid_y - t * x - g
    recovered_b = end_y - s * r
    recovered_x = (end_intercept - recovered_b) / (s - t)
    zero(recovered_b - b - e)
    zero((recovered_x - x) * (s - t) - (f - g - e))
    zero(s * (r - x) + t * x + end_intercept - end_y - (f - g - e))
    print("五项几何坐标双向代换、三个残差的符号通过。")


def chart_transport():
    """以非线性标量换算核对两端独立换参照以及传递后的偏导。"""
    x, s, b, z, w, r, t, v, u = sp.symbols("x s b z w r t v u")
    # 点端以沿行不变的参数作输入，行端对偶。
    h = ((x + z) * u + z * (s * x + b) + r) / (u + 2)
    k = ((s + w) * v + w * b + t) / (v + 3)
    # 先把中间读数当成独立坐标，逐端消去，再检查复合时的链式法则。
    y, value = sp.symbols("y value")
    for function, arg, param, gain, offset, constant in [
        (h.subs(b, y - s * x), u, z, x + z, z * y + r, 2),
        (k, v, w, s + w, w * b + t, 3),
    ]:
        inverse = (constant * value - offset) / (gain - value)
        zero(function.subs(arg, inverse) - value)
        connection = -sp.diff(function, param) / sp.diff(function, arg)
        zero(sp.diff(inverse, param) - connection.subs(arg, inverse))
        zero(sp.diff(function, param) + sp.diff(function, arg) * connection)
        zero(sp.diff(function, arg).subs(arg, inverse) * sp.diff(inverse, value) - 1)
        zero(sp.diff(function, arg, 2).subs(arg, inverse) * sp.diff(inverse, value)**2
             + sp.diff(function, arg).subs(arg, inverse) * sp.diff(inverse, value, 2))
    outer = sp.Function("outer")
    zero(sp.diff(outer(k), w) + sp.diff(outer(k), v) * connection)

    # 三点仿射插值误差的变换，两个方向都算。
    a, c, va, vc, vx = sp.symbols("a c va vc vx")
    for expr, coordinate, arg, intercept, slope in [
        (k, x, v, sp.diff(k, s), -sp.diff(k, b)),
        (h, s, u, sp.diff(h, x), sp.diff(h, b)),
    ]:
        # 对偶时 h 中的 y=s*x+b 看作独立点坐标。
        if expr == h:
            m = sp.Symbol("m")
            expr = expr.subs(b, m - s * x)
            intercept = sp.diff(expr, x)
            slope = sp.diff(expr, m)
        factor = sp.diff(expr, arg)

        def transform(pos, value):
            return intercept + pos * slope + factor * value

        def defect(start, middle, finish):
            return (c - a) * middle - (c - coordinate) * start - (coordinate - a) * finish

        transformed = defect(transform(a, va), transform(coordinate, vx), transform(c, vc))
        zero(transformed - factor * defect(va, vx, vc))
        zero(sp.diff(transformed, coordinate) - factor * sp.diff(defect(va, vx, vc), coordinate))
    print("非线性换算的参照导数、二阶传递及正反插值误差通过。")


def counts():
    """独立核对多次试验、树的扩张及两次换算所需的项数。"""
    for extra in range(60):
        repeats = extra + 1
        assert 4 * repeats == 3 * repeats + extra + 1
    for size in range(2, 22):
        value = size
        for depth in range(9):
            assert value == 1 + 2**depth * (size - 1)
            value = 2 * value - 1
    a = 2
    first = 2 * a - 1
    second = 2 * first - 1
    edges = first * (1 + a)
    assert (first, second, edges) == (3, 5, 9)
    assert second > 2 * a
    # 六项几何量，两个参照各有两项，另一端再有两项。
    cases = []
    for pair_rank, new in product((3, 4), (0, 1)):
        independent = 6 + pair_rank + new
        available = 6 + 2 + 1 + 1
        if independent <= available and new == 1:
            cases.append((pair_rank, new))
    assert cases == [(3, 1)]
    print("六十种额外参数数目、二十种初始维数和三参照唯一可行计数通过。")


if __name__ == "__main__":
    change_of_coordinates()
    chart_transport()
    counts()
