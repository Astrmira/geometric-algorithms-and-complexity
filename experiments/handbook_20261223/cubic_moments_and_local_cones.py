"""精确核验笔记 2092 中的代数恒等式和有限例子。"""

from fractions import Fraction
from itertools import product
import sympy as sp


def verify_polarization():
    """不预设正半定性，对符号形式的任意三次矩逐项展开。"""
    u = sp.symbols("u:3")
    moments = {(0, 0, 0): sp.Integer(1)}

    def average(polynomial):
        result = sp.Integer(0)
        for alpha, coefficient in sp.Poly(sp.expand(polynomial), *u).terms():
            assert sum(alpha) <= 3
            if alpha not in moments:
                moments[alpha] = sp.Symbol("M" + "".join(map(str, alpha)))
            result += coefficient * moments[alpha]
        return sp.expand(result)

    def centered(z):
        return z - average(z)

    def variance(z):
        return average(centered(z) ** 2)

    a = sp.symbols("a:3")
    d = sum(ai * ui for ai, ui in zip(a, u))
    count = 0
    for j, k, sign in product(range(3), range(3), (-1, 1)):
        x, y = u[j], u[k]
        first = sum(
            average((1 + sign * t * y) * centered(d + t * x) ** 2)
            for t in (-1, 1)
        )
        expected = 2 * variance(d) + 2 * variance(x)
        expected += 4 * sign * average(y * centered(d) * centered(x))
        assert sp.expand(first - expected) == 0
        second = sum(
            (1 + sign * t * average(x)) * variance(d + t * y)
            for t in (-1, 1)
        )
        target = sign * average(centered(d) * x * y)
        target += variance(d) + (variance(x) + variance(y)) / 2
        assert sp.expand((first + second) / 4 - target) == 0
        count += 1
    print("两组极化恒等式通过，含同指标和异指标的正负号情况", count)


def verify_rational_factorization():
    """检查有理正定分解及对角下界。"""
    a = sp.Matrix([[3, -1, 0], [2, 1, 2], [-1, 2, 1], [4, 3, -1]])
    gamma = sp.Rational(1, 8)
    m = a.T * a - gamma * sp.eye(3)
    lower, diag = m.LDLdecomposition(hermitian=False)
    assert lower * diag * lower.T == m
    assert all(diag[i, i] > 0 for i in range(3))
    assert all(v.is_Rational for v in lower)
    print("有理矩阵分解及正对角通过")


def verify_chain():
    """用精确分数测试完整链的残差与缺块链的可行赋值。"""
    a = 13
    x = [Fraction(1, 2)]
    for _ in range(a):
        x.append(x[-1] ** 2)
    assert x[-1] == Fraction(1, 2 ** (2**a))
    for omit in range(1, a + 1):
        y = x[:omit] + [Fraction(0)] * (a + 1 - omit)
        assert y[0] == Fraction(1, 2) and y[a] == 0
        for j in range(1, a + 1):
            assert (y[j] >= y[j - 1] ** 2) == (j != omit)
    print("逐次平方链通过，逐一删除的块数", a, "末项分母位长", x[-1].denominator.bit_length())


def verify_penalty():
    """在非线性边界例子中核验罚方程、消去及最低参数项。"""
    v, lam, t = sp.symbols("v lam t")
    # 行列式为 v 的平方减去二，正对角约束为 v 非负。
    det = v**2 - 2
    derivative = sp.diff(lam * v + det**2 + lam**2 * v**5, v)
    rewrite = sp.expand(-(lam + 2 * det * sp.diff(det, v)) / (5 * lam**2))
    assert sp.cancel(derivative - 5 * lam**2 * (v**4 - rewrite)) == 0
    # 各行依次乘以参数 v，最后一行用罚方程降幂。
    matrix = sp.zeros(4)
    for i in range(3):
        matrix[i, i + 1] = 1
    for j in range(4):
        matrix[3, j] = rewrite.coeff(v, j)
    polynomial = sp.cancel((t * sp.eye(4) - matrix).det() * (5 * lam**2) ** 4)
    lp = sp.Poly(polynomial, lam)
    lowest = min(i for (i,) in lp.monoms())
    limiting = lp.nth(lowest)
    assert lowest == 6
    assert sp.simplify(limiting.subs(t, sp.sqrt(2))) == 0
    assert sp.expand(limiting) != 0
    print("最低参数项及非零极限根通过，最低参数次数", lowest)


if __name__ == "__main__":
    verify_polarization()
    verify_rational_factorization()
    verify_chain()
    verify_penalty()
