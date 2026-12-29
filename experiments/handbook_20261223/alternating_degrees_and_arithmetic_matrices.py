"""核对交错增长的余量、叉积系数、共同特征向量与截断消元。"""

from fractions import Fraction as F
from itertools import permutations, product
from math import prod


def growth():
    """逐层检查对数规模的线性不等式。"""
    lam, mu, delta = F(34, 25), F(1, 100), F(1, 10000)
    assert lam**2 < lam + F(1, 2)
    assert 1 + lam + mu < F(5, 2)
    assert mu > 2 * delta
    # 常数项按第一层起始对数计，后面不再增大。
    loss = F(1, 1000)
    count = 0
    for j in range(1, 18):
        a, x = F(1), F(5, 2)
        for _ in range(j):
            b = lam * a
            assert 2 * a + b + delta * a >= x >= a + b + mu * a
            y = (x + 3 * b - 3 * delta * a) / 2 - loss
            assert b + lam * b + mu * b <= y <= a + 2 * b
            count += 1
            a, x = b, y
        for step in range(1, 101):
            end = a * (1 + (lam - 1) * F(step, 100))
            assert x >= a + end + mu * a
            y = (x + 3 * end - 3 * delta * a) / 2 - loss
            assert y >= 2 * end + mu * a
            z = 3 - y / end
            assert 0 <= z <= 1 - mu / lam
            for _ in range(16):
                z = z / 2 + 2 * delta
                assert z <= 1 - mu / lam
            assert z <= 6 * delta
            count += 1
    return count


def combine(first, second, sign=1):
    result = first.copy()
    for k, v in second.items():
        result[k] = result.get(k, 0) + sign * v
    return {k: v for k, v in result.items() if v}


def multiply(first, second):
    result = {}
    for k, a in first.items():
        for j, b in second.items():
            key = tuple(sorted(k + j))
            result[key] = result.get(key, 0) + a * b
    return {k: v for k, v in result.items() if v}


def cross(left, right):
    return [combine(multiply(left[a], right[b]),
                    multiply(left[b], right[a]), -1)
            for a, b in [(1, 2), (2, 0), (0, 1)]]


def value(poly, inputs):
    return sum(c * prod(inputs[i] for i in k) for k, c in poly.items())


def verify_trees():
    """在有共享叶的二叉树上检验原始列与有理仿射行列式。"""
    leaves = [[{(3 * i + j,): 1} for j in range(3)] for i in range(5)]
    point = cross(cross(leaves[0], leaves[1]), cross(leaves[2], leaves[3]))
    line = cross(leaves[0], leaves[4])
    det = {}
    for a, b in zip(point, line):
        det = combine(det, multiply(a, b))
    assert det and all(len(k) == 6 for k in det)
    assert sum(map(abs, det.values())) <= 6 * 2**3
    count = 0
    for x0, x1, x2, x3, x4 in permutations(range(-2, 3)):
        inputs = [v for x in (x0, x1, x2, x3, x4) for v in (x, x**2, 1)]
        ab, cd = x0 + x1, x2 + x3
        z = (cd - ab) * (x1 - x0) * (x3 - x2)
        col = [value(t, inputs) for t in point]
        assert col[2] == z
        if z:
            a = F(x2 * x3 - x0 * x1, cd - ab)
            b = ab * a - x0 * x1
            assert col == [a * z, b * z, z]
            assert value(det, inputs) == z * (x4 - x0) * (b - (x0 + x4) * a + x0 * x4)
            count += 1
    return count, len(det)


def times(a, b):
    return [[sum(x * y for x, y in zip(row, col))
             for col in zip(*b)] for row in a]


def quadratic(u, v):
    return (u[0] * v[0] + 2 * u[1] * v[1], u[0] * v[1] + u[1] * v[0])


def ordered_words():
    """用基一、根号二，核对不交换的矩阵及不同次序的乘积。"""
    seeds = [(0, 1), (1, 1), (2, -1)]
    matrices = [[[a, b, i + 1], [2 * b, a, 1 - i], [0, 0, 3 + i]]
                for i, (a, b) in enumerate(seeds)]
    assert times(matrices[0], matrices[1]) != times(matrices[1], matrices[0])
    unit = [[int(i == j) for j in range(3)] for i in range(3)]
    count = 0
    for length in range(7):
        for word in product(range(3), repeat=length):
            a, c = unit, (1, 0)
            for i in word:
                a, c = times(a, matrices[i]), quadratic(c, seeds[i])
            assert [tuple(row[:2]) for row in a] == [c, quadratic((0, 1), c), (0, 0)]
            count += 1
    return count


def determinant(matrix):
    if not matrix:
        return 1
    return sum((-1)**j * v * determinant([row[:j] + row[j+1:] for row in matrix[1:]])
               for j, v in enumerate(matrix[0]))


def cramer():
    # 列依次为一、横坐标、纵坐标、横坐标平方、横纵乘积、纵坐标平方。
    # 横坐标为根号二，纵坐标为横坐标加一再除以三。
    relations = [[-1, -1, 3, 0, 0, 0], [-2, 0, 0, 1, 0, 0],
                 [0, -1, 0, -1, 3, 0], [0, 0, -1, 0, -1, 3]]
    a = [row[2:] for row in relations]
    b = determinant(a)
    u = [[b, 0], [0, b]]
    for j in range(4):
        u.append([determinant([row[:j] + [-relations[i][k]] + row[j+1:]
                               for i, row in enumerate(a)]) for k in (0, 1)])
    assert b == 27 and times(relations, u) == [[0, 0]] * 4
    assert u == [[27, 0], [0, 27], [9, 9], [54, 0], [18, 9], [9, 6]]
    for indices in ((1, 3), (2, 4)):
        mat = [u[k] for k in indices]
        assert tuple(mat[1]) == quadratic(mat[0], (0, 1))
    # 删除一个关系后，顶层出现非零齐次核。
    assert times(relations[:3], [[0]] * 5 + [[1]]) == [[0]] * 3
    return b


if __name__ == "__main__":
    print("交错、截断及根层的有理参数", growth(), "组。")
    n, count = verify_trees()
    print("原始齐次行列式的非零项", count, "项，有限交点", n, "组。")
    print("不交换矩阵的有序乘积", ordered_words(), "组。")
    print("消元共同分母", str(cramer()) + "，最高次列秩变化已核对。")
