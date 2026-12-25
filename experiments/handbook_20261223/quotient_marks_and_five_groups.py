"""核验 1526–1528 的名次步长、双支点消元、行列式读数及共同单形。"""

from fractions import Fraction as F
from itertools import combinations, product
from math import ceil


def determinant(matrix):
    """用整数消元计算有符号行列式。"""
    data = [list(row) for row in matrix]
    size = len(data)
    divisor, sign = 1, 1
    for i in range(size - 1):
        if not data[i][i]:
            pivot = next((j for j in range(i + 1, size) if data[j][i]), None)
            if pivot is None:
                return 0
            data[i], data[pivot] = data[pivot], data[i]
            sign *= -1
        for j in range(i + 1, size):
            for k in range(i + 1, size):
                value = data[j][k] * data[i][i] - data[j][i] * data[i][k]
                data[j][k], remainder = divmod(value, divisor)
                assert not remainder
        divisor = data[i][i]
    return sign * data[-1][-1]


def minor(points, rows=range(6)):
    return determinant([[point[i] for point in points] for i in rows])


def jumps():
    """遍历短间隙序列，检验向上取整仍在两个中位数之间。"""
    cases = 0
    for s, theta in product((1, 2, 4), (F(1, 5), F(1, 7))):
        steps = set()
        raw = F(s)
        while raw < 200 * s:
            steps.add(ceil(raw))
            raw *= 1 + theta
        for gaps in product((s, 3*s, 9*s, 27*s), repeat=6):
            medians = [s]
            for gap in gaps:
                medians.append(medians[-1] + gap)
            ok = False
            for i in range(len(gaps) - 2):
                if gaps[i+2] < theta * (gaps[i] + gaps[i+1]):
                    continue
                ok = True
                for a in range(medians[i], medians[i+1] - s//2):
                    dist = medians[i+2] - a
                    assert dist >= s
                    jump = min(j for j in steps if j >= dist)
                    assert medians[i+2] <= a + jump <= medians[i+3]
                cases += 1
            if not ok:
                assert max(gaps[-2:]) < (2*theta)**2 * max(gaps[:2])
    return cases


def data(index, system):
    """相邻比值的指数取三种不同的变化规律。"""
    factors = [1]
    for j in range(1, 6):
        exponent = (index, index*index+j, index*(1+j%3))[system]
        factors.append(factors[-1] << (14 * exponent))
    return tuple(factors)


def quotients():
    checked = 0
    positions = range(2, 12)
    for system, u in product(range(3), (1, 3)):
        vec = {i: data(i, system) for i in range(14)}
        d, e = ((12, 13) if u == 1 else (1, 12))
        left, right = ((2, 4) if u == 1 else (0, 4))
        den = minor([vec[d], vec[e]], (left, right))
        assert den > 0
        a = F(minor([vec[d], vec[e]], (u, right)), den)
        b = F(minor([vec[d], vec[e]], (left, u)), den)

        def residual(i):
            return vec[i][u] - a*vec[i][left] - b*vec[i][right]

        assert not residual(d) and not residual(e)
        for i in positions:
            exact = F(minor([vec[i], vec[d], vec[e]], (u, left, right)), den)
            assert exact == residual(i)
            assert abs(exact / vec[i][u] - 1) < F(1, 100)
        for indices in combinations(positions, 5):
            start = 1 if u == 1 else 2
            p, q = indices[start:start+2]
            anchors = [vec[i] for i in indices if i not in (p, q)] + [vec[d], vec[e]]
            first = minor(anchors + [vec[p]])
            second = minor(anchors + [vec[q]])
            ratio = F(first * vec[q][u+1], second * vec[p][u+1])
            target = F(vec[q][u+1] * vec[p][u], vec[q][u] * vec[p][u+1])
            assert ratio > 1 and F(1, 2) < ratio / target < 2
            checked += 1
    return checked


def simplices():
    """逐个替换参考列，用克拉默法则核对同一批参考下的正系数。"""
    checked = 0
    for system in (0, 2):
        vec = {i: data(i, system) for i in range(21)}
        refs = [vec[i] for i in (0, 4, 8, 12, 16, 20)]
        assert minor(refs) > 0
        for a, b, c, z, w in product((1, 2, 3), (9, 10, 11), (17, 18, 19),
                                    (5, 7), (13, 15)):
            weights = [F(1)]
            for i, j, t, u in ((a, b, z, 1), (b, c, w, 3)):
                weights.append(weights[-1] * F(vec[i][u] * vec[t][u+1],
                                               vec[j][u+1] * vec[t][u]))
            scale = weights[1].denominator * weights[2].denominator
            for f, g in product((F(1, 4), F(4)), repeat=2):
                coeff = [int(16*scale*x*y) for x, y in zip(weights, (1, f, f*g))]
                point = [sum(u * vec[i][j] for u, i in zip(coeff, (a, b, c)))
                         for j in range(6)]
                for j in range(6):
                    assert minor(refs[:j] + [point] + refs[j+1:]) > 0
                checked += 1
    return checked


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    print("通过名次间隙检查", jumps())
    print("通过双支点与五组行列式检查", quotients())
    print("通过共同单形正系数检查", simplices())
    assert 3 + F(4, 5) == 4 - F(1, 5) < F(27, 7)
    print("部分网上界的指数比较通过，有限核验不代替一般证明。")
