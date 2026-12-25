"""用有理数检验两种幂、分位数、复切向量和精确关联。"""

from fractions import Fraction as F
from itertools import product
from random import Random


def mixed_moment():
    """用十二次幂输入消去所有分数指数，核对混合范数的一阶权重。"""
    count = 0
    for p, r in [(18, 21), (19, 21), (20, 21)]:
        for a, b, x in product(range(1, 9), range(1, 9), range(13)):
            z = F(x, 7)
            u = F(a, 5)
            low = u ** p
            high = u ** r / b
            ref = low + high
            deriv = p * low + r * high
            test = low * z ** p + high * z ** r
            upper = (1 - F(p, r)) * low + deriv * z ** r / r
            assert test <= upper
            assert ref == (1 - F(p, r)) * low + deriv / r
            assert (test == upper) == (x == 7)
            count += 1
    return count


def powers():
    """检验微小集合和中等集合的指数，以及矩形计数中的两种插值。"""
    count = 0
    for k in range(3, 45):
        beta = F(1, 2) + F(1, k)
        s = F(3, 2) + F(1, 2 * k)
        q = 8 * k
        assert (1 + beta) * (1 - F(1, q)) > s
        assert F(15, 8) * (1 - F(1, q)) > F(7, 4)
        t = s
        while t < F(7, 4):
            assert t / 12 < F(1, 3)
            t *= 2 * (s - 1)
        assert t >= F(7, 4)
        for i in range(1, 91):
            x = F(1, 2 ** i)
            for j in [i, i + 1, 2 * i, 3 * i + 2]:
                y = F(1, 2 ** j)
                m = 2 ** ((j + 2) // 3)
                assert y >= F(1, m**3)
                assert min(y, x / m) ** 5 <= (x * y) ** 3
                assert min(y, x / m) ** 3 <= y ** 2 * x / m
                count += 1
    return count


def add(x, y):
    return x[0] + y[0], x[1] + y[1]


def mul(x, y):
    return x[0] * y[0] - x[1] * y[1], x[0] * y[1] + x[1] * y[0]


def conj(x):
    return x[0], -x[1]


def scale(a, x):
    return a * x[0], a * x[1]


def inner(x, y):
    z = (0, 0)
    for a, b in zip(x, y):
        z = add(z, mul(conj(a), b))
    return z


def outer(x, y):
    return [[mul(a, conj(b)) for b in y] for a in x]


def adjoint(mat):
    return [[conj(t) for t in row] for row in zip(*mat)]


def apply(mat, x):
    return [inner([conj(t) for t in row], x) for row in mat]


def matrix_mul(a, b):
    return [list(row) for row in zip(*(apply(a, col) for col in zip(*b)))]


def real_dot(a, b):
    return sum(inner(x, y)[0] for x, y in zip(a, b))


def tangent(v, w):
    """从任意向量扣掉沿指定向量的 Hermite 投影。"""
    n = inner(v, v)[0]
    c = scale(-F(1, n), inner(v, w))
    return [add(a, mul(c, b)) for a, b in zip(w, v)]


def projector(v):
    n = inner(v, v)[0]
    return [[scale(F(1, n), t) for t in row] for row in outer(v, v)]


def complex_motion():
    """无需开平方，保留齐次代表并核对伴随、切向方程和两次张量收缩。"""
    gen = Random(1550)

    def vector():
        return [(gen.randrange(-8, 9), gen.randrange(-8, 9)) for _ in range(3)]

    count = 0
    for _ in range(180):
        u = vector()
        assert inner(u, u)[0] > 0
        v = tangent(u, vector())
        if inner(v, v)[0] == 0:
            continue
        a = [vector() for _ in range(3)]
        da = tangent(u, apply(a, u))
        db = tangent(v, [scale(-1, t) for t in apply(adjoint(a), v)])
        assert inner(u, v) == inner(u, da) == inner(v, db) == (0, 0)
        assert add(inner(v, da), inner(db, u)) == (0, 0)
        f = outer(da, u)
        g = outer(v, [scale(-1, t) for t in db])
        assert real_dot(f, g) == sum(t * t for t in inner(v, da))
        assert real_dot(f, matrix_mul(projector(u), f)) == 0
        assert real_dot(g, matrix_mul(projector(v), g)) == real_dot(g, g)
        assert real_dot(projector(u), projector(v)) == 0
        count += 1
    return count


def alternating():
    """直接比较二部游走的加权平方和与交替乘积的迹，允许不等边缘。"""
    gen = Random(1552)
    count = 0
    for n in range(2, 10):
        w = [[gen.randrange(1, 7) for _ in range(n + 2)] for _ in range(n)]
        left = list(map(sum, w))
        right = list(map(sum, zip(*w)))
        t = [[F(v, mu) for v in row] for row, mu in zip(w, left)]
        u = [[F(v, nu) for v in row] for row, nu in zip(zip(*w), right)]

        def compose(a, b):
            return [[sum(x * y for x, y in zip(row, col)) for col in zip(*b)]
                    for row in a]

        pair = compose(t, u)
        h = pair
        curr = u
        for j in range(1, 10):
            masses = left if j % 2 == 0 else right
            energy = sum(F(masses[i], left[k]) * val * val
                         for i, row in enumerate(curr)
                         for k, val in enumerate(row))
            assert sum(h[i][i] for i in range(n)) == energy
            curr = compose(t if j % 2 else u, curr)
            h = compose(pair, h)
            count += 1
    return count


def main():
    if not __debug__:
        raise RuntimeError("请启用断言")
    print("混合范数的一阶权重与幂次比较数", mixed_moment())
    print("分位数递推与矩形估计参数数目", powers())
    print("复切向方程和三阶收缩通过，例数", complex_motion())
    print("非均匀边缘上交替乘积的迹通过，例数", alternating())
    print("有限核验不代替一般证明。")


if __name__ == "__main__":
    main()
