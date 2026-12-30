"""2136 至 2141 的代数消元、换根概率与回路复算。"""

from fractions import Fraction
from itertools import product

import sympy as sp


def lowering():
    """选择一个有重复最低次分支的罚函数，核对乘法矩阵和最低项。"""
    z, x, t, eps = sp.symbols("z x t eps")
    # 要求 z 对齐 2+t，x 与 z 相同，附加四次正则项。
    p = (z - 2 - t)**2 + (x - z)**2
    grad = [sp.diff(p, z) + eps, sp.diff(p, x)]
    basis = [z**i * x**j for i, j in product(range(3), repeat=2)]

    def reduce_term(expr):
        result = 0
        for (i, j), coef in sp.Poly(expr.expand(), z, x).terms():
            if i >= 3:
                result += reduce_term(-coef * z**(i-3) * x**j * grad[0] / (4 * eps**2))
            elif j >= 3:
                result += reduce_term(-coef * z**i * x**(j-3) * grad[1] / (4 * eps**2))
            else:
                result += coef * z**i * x**j
        return result.expand()

    q = (4 * eps**2)**2
    rows = []
    for v in basis:
        poly = sp.Poly((q * reduce_term(z*v)).expand(), z, x)
        rows.append([poly.coeff_monomial(u) for u in basis])
    matrix = sp.Matrix(rows)
    assert all(k.is_polynomial(t, eps) for k in matrix)
    f = sp.Poly((q * z * sp.eye(9) - matrix).det(method="domain-ge"), eps)
    assert f.as_expr().expand().coeff(z, 9) == q**9
    part = sp.Poly(f.terms()[-1][1], t).terms()[-1][1]
    assert part != 0 and part.subs(z, 2) == 0
    print("九维单项式列、罚函数乘法矩阵及两次最低非零项通过。")


def variations(poly):
    signs = [sp.sign(k) for k in poly.all_coeffs() if k != 0]
    return sum(a != b for a, b in zip(signs, signs[1:]))


def trace_test():
    """取实重根与非实根，核对符号统计是否按不同实根计数。"""
    u, t = sp.symbols("u t")
    f = sp.Poly((u - 1)**3 * (u + 2)**2 * (u**2 + 1), u)
    m = f.degree()
    power = sp.zeros(m)
    for j in range(m - 1):
        power[j+1, j] = 1
    power[:, -1] = sp.Matrix([-f.nth(k) for k in range(m)])
    seq = [sp.eye(m)]
    for _ in range(2*m + 20):
        seq.append(seq[-1] * power)
    for g in [1, u, u**2, u - 1, u + 2, (u + 2)**2, f.as_expr(), (u**2+1)*(u-1)]:
        poly = sp.Poly(g, u)
        values = [sum(poly.nth(j) * seq[l+j].trace() for j in range(poly.degree()+1))
                  for l in range(2*m-1)]
        h = sp.Matrix(m, m, lambda a, b: values[a+b])
        c = h.charpoly(t).as_expr()
        sig = variations(sp.Poly(c, t)) - variations(sp.Poly(c.subs(t, -t), t))
        assert sig == sum(sp.sign(poly.eval(k)) for k in (1, -2))
    print("带实重根与共轭复根的八个迹矩阵，惯性指数差全部通过。")


def tree_law():
    """在非正则二部图上，逐叶删除和向下一层转移均保持相应边缘。"""
    graph = [[1, 1, 0], [1, 1, 1], [1, 0, 0], [0, 0, 1]]
    for _ in range(42):
        d = [sum(row) for row in graph]
        incoming = [sum(row) for row in zip(*graph)]
        p = [Fraction(k, sum(d)) for k in d]
        joint = [[p[i] * n / d[i] for n in row] for i, row in enumerate(graph)]
        assert [sum(row) for row in joint] == p
        assert [sum(row) for row in zip(*joint)] == [Fraction(k, sum(d)) for k in incoming]
        assert all(v == 0 or v == Fraction(1, sum(d)) for row in joint for v in row)
        graph = list(zip(*graph))
    print("非正则图四十二步的度数边缘、均匀有向旗及删叶通过。")


def cycles():
    """三角形关联回路，两个不同选择的二次返回式消去最高次。"""
    points = [(1, 1), (3, 5), (6, 2)]
    u = sp.symbols("u")

    def incidence(step, a, c, x, s):
        mat = sp.Matrix([[a[0], a[1]-c[1]], [1, -c[0]]])
        assert mat.det() == (s-a[0])*(c[0]-x) != 0
        assert mat * sp.Matrix([x, 1]) == (x-c[0]) * sp.Matrix([s, 1])
        assert mat.adjugate() * mat == mat.det() * sp.eye(2)
        return (mat if step == 1 else mat.adjugate())

    def fixed(slopes):
        total = sp.eye(2)
        for k, (x, y) in enumerate(points):
            j = (k+1) % 3
            w, z = points[j]
            s = sp.Rational(y-z, x-w)
            c = (k+8, y+s*(k+8-x))
            a = (slopes[k], y-slopes[k]*x)
            other = (slopes[j], z-slopes[j]*w)
            total = incidence(1, a, c, x, s) * total
            total = incidence(-1, other, c, w, s) * total
        v = total * sp.Matrix([u, 1])
        f = sp.Poly(u*v[1] - v[0], u)
        assert f.degree() == 2 and f.eval(points[0][0]) == 0
        return f

    f = fixed([4, 7, -4])
    g = fixed([-3, 8, 5])
    h = g.nth(2) * f - f.nth(2) * g
    assert h.degree() == 1 and h.eval(points[0][0]) == 0
    print("两组六步回路的分母、矩阵方向、二次不动点及线性恢复通过。")


def affine_cover():
    """枚举六圈的全部覆盖，直接取剩余变量的多项式次数。"""
    x, s = sp.symbols("x0:3"), sp.symbols("s0:3")
    y, b = sp.symbols("y0:3"), sp.symbols("b0:3")
    edges = [(i, j) for i in range(3) for j in (i, (i+1) % 3)]
    ok = 0
    for mask in product((0, 1), repeat=6):
        free = [v for v, bit in zip(x+s, mask) if not bit] + list(y+b)
        needed = all(mask[i] or mask[3+j] for i, j in edges)
        degree = max(sp.Poly(y[i]-s[j]*x[i]-b[j], *free).total_degree() for i, j in edges)
        assert (degree == 1) == needed
        ok += needed
    assert ok == 18
    print("六圈的六十四个端点选择中，十八个覆盖恰好允许整组仿射消元。")


if __name__ == "__main__":
    lowering()
    trace_test()
    tree_law()
    cycles()
    affine_cover()
