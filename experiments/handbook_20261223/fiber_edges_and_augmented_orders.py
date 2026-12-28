"""用有理数核对三维盒、共同方向、约化、双曲线点消去和插入行后的正组合。"""

from fractions import Fraction as Q
from itertools import product
from math import comb
from random import Random


def box_test():
    """在盒坐标中检查第二个方向公用，逐角点验算两重包含。"""
    rng = Random(1969)
    count = 0
    for r in range(3):
        for _ in range(24):
            e = [rng.randrange(1, 18) for i in range(3)]
            f = [rng.randrange(-18, 0) for i in range(3)]
            f[(r + 1) % 3] = 0
            theta = Q(f[r], e[r])
            for order in (1, 3, 6):
                heights = [Q(e[j], (1 if j == r else Q(1, 7 ** (j + order))))
                           for j in range(3)]
                u = [e[j] / heights[j] for j in range(3)]
                v = [(f[j] - theta * e[j]) / heights[j] for j in range(3)]
                v = [x / max(map(abs, v)) for x in v]
                s = max(range(3), key=lambda j: abs(v[j]))
                t = 3 - r - s
                assert abs(u[r]) == 1 and v[r] == 0 and abs(v[s]) == 1
                for point in product((-1, 1), repeat=3):
                    a = point[r] / u[r]
                    b = (point[s] - a*u[s]) / v[s]
                    c = point[t] - a*u[t] - b*v[t]
                    assert abs(a) <= 1 and abs(b) <= 2 and abs(c) <= 4
                    for j in range(3):
                        assert a*u[j]+b*v[j]+c*(j == t) == point[j]
                        assert abs(4*(point[0]*u[j]+point[1]*v[j]+point[2]*(j == t))) <= 12
                    count += 1
    return count


def division_test():
    """约化圆球与一个平面的交线，检查共同分母和增长秩。"""
    count = 0
    for r in range(1, 5):
        for degree in range(1, 8):
            assert (degree+1)**r*(2*degree+1) <= 2*(degree+1)**(r+1)
    for numerator, denominator, sine in ((3, 4, 5), (5, 12, 13), (0, 1, 1), (4, 3, 5)):
        theta = Q(numerator, denominator)
        length = Q(sine, denominator)
        assert 1+theta**2 == length**2
        for t in (Q(1, 2), Q(2, 3), Q(3, 5)):
            x = (1-t*t)/(1+t*t)
            z = 2*t/(1+t*t)/length
            y = theta*z
            assert x*x+y*y+z*z == 1 and y-theta*z == 0
            for i, j, k in product(range(5), repeat=3):
                d, j0 = divmod(j+k, 2)
                lhs = (1+theta*theta)**d*x**i*y**j*z**k
                rhs = theta**j*x**i*(1-x*x)**d*z**j0
                assert lhs == rhs
                count += 1
    return count


def eliminate_test():
    """两条参数曲线的加权和，核对例外权重处的二阶偏导。"""
    count = 0
    for x, y, r, s in product(range(-3, 4), range(-3, 4), range(1, 4), range(-2, 8)):
        a, b, c = r*x, r*x*x+s*y, s*y*y
        h = (r*b-a*a)**2-r*r*s*c
        assert h == 0
        # 在额外因子有重根时先保持最后三个坐标不动再求导。
        k = s-2*r
        coefficients = [k*k*h, 2*k*h-k*k*r*r*c, h-2*k*r*r*c, -r*r*c]
        assert coefficients[0] == 0
        if k == 0:
            assert coefficients[1] == coefficients[2] == 0
            assert any(2*((r*b-t*t)**2-r*r*s*c) for t in range(5))
        count += 1
    for d, e in ((2, 2), (2, 3), (3, 3)):
        # 每个三元组只余一个最高次数可变的变量。
        m = 32*d*d*e*e
        assert comb(m+4, 4) > (m+1)**3*(d*e)**2
    return count


def solve(a, b):
    rows = [list(map(Q, row))+[Q(t)] for row, t in zip(a, b)]
    for j in range(len(rows)):
        h = next(i for i in range(j, len(rows)) if rows[i][j])
        rows[h], rows[j] = rows[j], rows[h]
        rows[j] = [x/rows[j][j] for x in rows[j]]
        for i, row in enumerate(rows):
            if i != j and row[j]:
                rows[i] = [x-row[j]*y for x, y in zip(row, rows[j])]
    return [row[-1] for row in rows]


def order_test():
    """原四行指数零、一、五、六，插入指数三，第二和第三原行均不用于取权。"""
    # 每个切口的两个固定参考均可独立选择。
    count = 0
    base = Q(2**9)
    for reflected in (False, True):
        for first, second, slot in product((0, 1), (0, 1), (0, 1)):
            marks = [3+slot, 12+slot, 21+slot]
            refs = [1, 6+first, 18+second, 24]
            if reflected:
                marks = [28-x for x in reversed(marks)]
                refs = [28-x for x in reversed(refs)]
            rows = (0, 1, 3, 5, 6)
            w = [Q(1), base**(3*refs[1]), base**(3*(refs[1]+refs[2]))]
            coeff = [w[j]/base**(3*j*marks[j]) for j in range(3)]
            sums = [sum(c*base**(r*x) for c, x in zip(coeff, marks)) for r in rows]
            original = (0, 1, 3, 4)
            matrix = [[base**(rows[j]*z) for z in refs] for j in original]
            ans = solve(matrix, [sums[j] for j in original])
            assert all(y > 0 for y in ans)
            assert sum(ans) == sum(coeff)
            count += 1
    return count


if __name__ == '__main__':
    print('盒坐标角点、共同分母、加权曲线和、插入行后的凸包分别通过',
          box_test(), division_test(), eliminate_test(), order_test(), '项核对。')
