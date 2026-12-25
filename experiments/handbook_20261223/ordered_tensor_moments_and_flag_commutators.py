"""用有理数检查有序展开、对称幂的单项迹和旗标交换子的线性化。"""

from collections import Counter
from fractions import Fraction as F
from itertools import product
from math import comb, factorial
from random import Random


def check_ordering(rng):
    count = 0
    for d in range(1, 9):
        for k in range(3):
            n = d + k
            w = [F(rng.randrange(1, 14), rng.randrange(1, 9)) for _ in range(d)]
            for _ in range(10):
                def matrix():
                    a = [[rng.randint(-4, 4) for _ in range(n)] for _ in range(n)]
                    return [[a[i][j]+a[j][i] for j in range(n)] for i in range(n)]

                def ordered(a, i, j):
                    if i >= d:
                        return 0
                    if j >= d:
                        return 2*a[i][j]
                    return 2*a[i][j]*w[j]/(w[i]+w[j])

                x, y = matrix(), matrix()
                left = right = F(0)
                for i, j in product(range(n), repeat=2):
                    if max(i, j) < d:
                        right += 2*w[i]*w[j]/(w[i]+w[j])*x[i][j]*y[i][j]
                    if i < d <= j:
                        right += 4*w[i]*x[i][j]*y[i][j]
                    if i < d:
                        left += w[i]*ordered(x, i, j)*ordered(y, i, j)
                    assert ordered(x, i, j)+ordered(x, j, i) == 2*x[i][j]*(min(i, j) < d)
                assert left == right
                count += 1
    return count


def check_symmetric_powers():
    # 等权符号向量的张量幂按字母出现奇偶分成互相正交的类。
    count = 0
    for d in range(2, 9):
        old = Counter({0: 1})
        last = F(d)
        for n in range(1, 25):
            new = Counter()
            for mask, value in old.items():
                for i in range(d):
                    new[mask ^ (1 << i)] += value
            assert sum(new.values()) == d**n
            # 分别用张量基的重叠数、末位条件计数计算同一迹。
            trace = sum(F(value**2, d**(n-1)*new[mask ^ (1 << i)])
                        for mask, value in old.items() for i in range(d))
            other = F(1)
            for mask, value in new.items():
                weights = [old[mask ^ (1 << j)] for j in range(d)]
                assert sum(weights) == value
                other += sum(F((w*d-value)**2, d**(n+1)*value) for w in weights)
            assert trace == other and 1 <= trace <= last
            last = trace
            old = new
            count += 1
    for n in range(1, 11):
        for a in range(1, n+1):
            for r in range(a+1):
                # 取一个含有两种横向字母的等权对称向量。
                size = factorial(n)//(factorial(n-a)*factorial(r)*factorial(a-r))
                assert F(comb(a, r), size) == F(1, comb(n, a))
                count += 1
    return count


def add(a, b):
    return [[x+y for x, y in zip(ra, rb)] for ra, rb in zip(a, b)]


def trans(a):
    return list(map(list, zip(*a)))


def mul(a, b):
    return [[sum(x*y for x, y in zip(ra, cb)) for cb in trans(b)] for ra in a]


def scale(a, c):
    return [[x*c for x in row] for row in a]


def outer(a, b):
    return [[x*y for y in b] for x in a]


def dot(a, b):
    return sum(x*y for x, y in zip(a, b))


def mv(a, b):
    return [dot(row, b) for row in a]


def bracket(a, b):
    return add(mul(a, b), scale(mul(b, a), -1))


def check_flags(rng):
    identity = [[int(a == b) for b in range(3)] for a in range(3)]
    count = 0
    for _ in range(144):
        # 有理反射给出精确的正交标架，不需要归一化浮点数。
        v = [rng.randint(-4, 4), rng.randint(-4, 4), rng.randint(1, 6)]
        rotation = add(identity, scale(outer(v, v), F(-2, dot(v, v))))
        u, v, _ = rotation
        x, y = outer(u, u), outer(v, v)
        assert dot(u, v) == 0 and dot(u, u) == dot(v, v) == 1
        a = [[rng.randint(-3, 3) for _ in range(3)] for _ in range(3)]
        du = mv(add(identity, scale(x, -1)), mv(a, u))
        dv = mv(add(y, scale(identity, -1)), mv(trans(a), v))
        assert dot(du, v)+dot(u, dv) == 0
        h = add(outer(u, du), outer(du, u))
        j = add(outer(v, dv), outer(dv, v))
        assert add(bracket(h, y), bracket(x, j)) == scale(identity, 0)
        assert dot(u, mv(h, u)) == dot(v, mv(j, v)) == 0
        # 故意改变一侧，核对符号和径向分量。
        for lam in (-2, 1, 3):
            k = add(j, scale(add(outer(u, v), outer(v, u)), lam))
            residual = add(bracket(h, y), bracket(x, k))
            assert dot(u, mv(residual, v)) == lam
        count += 1
    return count


def check_exponents():
    a, alpha = F(11, 26), F(6, 13)
    assert a == F(1, 2)-alpha/6
    assert 4*alpha == 1+2*a and alpha > a
    assert F(1, 2)-F(3, 7)/6 == F(3, 7)
    assert 2*alpha == F(12, 13)
    return 4


def main():
    rng = Random(1560)
    print("有序双线性型、对称幂、交换子、指数核验数：",
          check_ordering(rng), check_symmetric_powers(), check_flags(rng), check_exponents())


if __name__ == "__main__":
    main()
