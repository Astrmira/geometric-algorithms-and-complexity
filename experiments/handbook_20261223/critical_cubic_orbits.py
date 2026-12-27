"""手册第二问 1834、1835 的矩阵恒等式和两个均匀模型中的球面二阶导数。"""
from fractions import Fraction
from math import gcd
from random import Random


def identity(n):
    return [[int(i == j) for j in range(n)] for i in range(n)]


def scale(a, x):
    return [[a*t for t in row] for row in x]


def add(*matrices):
    return [[sum(items) for items in zip(*rows)] for rows in zip(*matrices)]


def transpose(x):
    return [list(row) for row in zip(*x)]


def multiply(x, y):
    t = transpose(y)
    return [[sum(a*b for a, b in zip(row, col)) for col in t] for row in x]


def trace(x):
    # 三阶复矩阵实化为六阶整矩阵，实迹除以二。
    t = sum(x[i][i] for i in range(6))
    assert t % 2 == 0
    return t // 2


def pair(x, y):
    # 实化后的 Frobenius 内积同样需除以二。
    value = sum(a*b for u, v in zip(x, y) for a, b in zip(u, v))
    assert value % 2 == 0
    return value // 2


def frame():
    basis = []
    for row in [[1, -1, 0], [1, 1, -2]]:
        basis.append([[int(i == j)*row[i % 3] for j in range(6)] for i in range(6)])
    for imag in [False, True]:
        for i, j in [(0, 1), (0, 2), (1, 2)]:
            a = scale(0, identity(6))
            if imag:
                a[i+3][j] = a[j][i+3] = 1
                a[i][j+3] = a[j+3][i] = -1
            else:
                a[i][j] = a[j][i] = a[i+3][j+3] = a[j+3][i+3] = 1
            basis.append(a)
    assert [pair(x, x) for x in basis] == [2, 6] + [2]*6
    assert all(pair(x, y) == 0 for i, x in enumerate(basis) for y in basis[:i])
    return basis


def test_identities(basis):
    rng = Random(1834)
    unit = identity(6)
    p, q = [[[int(i == j and i % 3 == t) for j in range(6)]
             for i in range(6)] for t in [0, 1]]
    r = add(scale(2, p), scale(-1, unit))
    s = add(scale(2, q), scale(-1, unit))

    def sample():
        return add(*(scale(rng.randrange(-6, 7), b) for b in basis))

    for _ in range(200):
        h, k, d = sample(), sample(), sample()
        ph, hp = multiply(p, h), multiply(h, p)
        pd, dp = multiply(p, d), multiply(d, p)
        t, f = trace(ph), trace(pd)
        assert multiply(ph, p) == scale(t, p)
        # 第一项检验按单端展开，先乘三清除分母。
        test = add(scale(3, pd), scale(3, dp), scale(-2, d), scale(-2*f, unit))
        a = rng.randrange(-4, 6)
        lhs = pair(add(ph, hp, scale(-2*a, h)), test)
        assert lhs == (2 - 12*a)*pair(ph, d) + 2*t*f + 4*a*pair(h, d)
        # 第二项检验使用两投影正交。逐项检验取期望前的公式。
        left, right = multiply(r, h), multiply(s, k)
        assert pair(left, left) == pair(h, h)
        assert pair(left, right) == pair(h, k)-2*pair(ph, k)-2*pair(h, multiply(q, k))
        assert trace(left) == 2*t
        assert pair(left, add(scale(3, ph), scale(-1, h))) == pair(h, h)+pair(h, ph)


def rank(matrix):
    rows = [list(row) for row in matrix]
    n = len(rows)
    total = 0
    for c in range(n):
        k = next((j for j in range(total, n) if rows[j][c]), None)
        if k is None:
            continue
        rows[k], rows[total] = rows[total], rows[k]
        p = rows[total]
        for j in range(total+1, n):
            if rows[j][c]:
                a = rows[j][c]
                g = gcd(a, p[c])
                rows[j] = [(p[c]//g)*x-(a//g)*y for x, y in zip(rows[j], p)]
        total += 1
    return total


def check_spherical_spectrum(basis, factor, expected, source=None):
    # 均匀模型中，把矩阵场限制为投影的无迹线性函数。
    n = len(basis)
    w = [pair(x, x) for x in basis]
    tensors = []
    for a in basis:
        cols = [multiply(a, c) for c in basis]
        tensors.append([[Fraction(pair(b, ab), w[i]) for ab in cols]
                        for i, b in enumerate(basis)])
    m = source or n
    size = m*n
    mat = [[Fraction(0) for _ in range(size)] for _ in range(size)]
    for tensor, d in zip(tensors[:m], w):
        terms = [(i, j, c) for i, row in enumerate(tensor)
                 for j, c in enumerate(row) if c]
        for i, j, a in terms:
            if i >= m or j >= m:
                continue
            for k, l, b in terms:
                mat[n*i+k][n*j+l] += 2*factor*a*b/d
    # 包含一个径向特征值。各不同特征值的核维数合计须为全维。
    assert sum(expected.values()) == size
    for val, mult in expected.items():
        offset = Fraction(val)+Fraction(1, 3)
        shifted = add(mat, scale(-offset, identity(size)))
        integer = []
        for row in shifted:
            den = 1
            for entry in row:
                den = den * entry.denominator // gcd(den, entry.denominator)
            integer.append([int(den*t) for t in row])
        assert rank(integer) == size-mult


def main():
    if not __debug__:
        raise RuntimeError("核验时必须保留断言")
    basis = frame()
    test_identities(basis)
    print("200 组三阶复矩阵通过两次检验和末项三阶迹恒等式。")
    check_spherical_spectrum(basis[:5], Fraction(4, 7),
                             {"1/3": 1, "-5/7": 7, "-10/21": 5, "-1/7": 9, "0": 3})
    check_spherical_spectrum(basis, Fraction(2, 5),
                             {"1/3": 1, "-3/5": 20, "-8/15": 8, "-1/5": 27, "0": 8})
    check_spherical_spectrum(basis, Fraction(4, 7),
                             {"1/3": 1, "-5/7": 7, "-10/21": 5, "-1/7": 9, "0": 8,
                              "-2/3": 3, "-3/7": 7}, source=5)
    print("实、复、实源复值模型去径向后核维数为 3、8、8，法向谱顶为负七分之一、负五分之一、负七分之一。")


if __name__ == "__main__":
    main()
