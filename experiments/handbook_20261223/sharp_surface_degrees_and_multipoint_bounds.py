"""复算 1540–1542 的代数图、局部维数、端点与多点插值。"""

from fractions import Fraction as F
from itertools import product
from math import comb


def restrictions():
    """在图 (X,Y,Z)=(t,t^D+v,v^D) 上直接算限制空间，和单方程维数比较。"""
    count = 0
    for d in range(1, 6):
        basis = {}
        for h in range(11):
            for i in range(h+1):
                for j in range(h-i+1):
                    k = h-i-j
                    # 在有理数域展开 X^i Y^j Z^k。
                    v = {(i+d*z, j-z+d*k): F(comb(j, z)) for z in range(j+1)}
                    while v:
                        pivot = max(v)
                        coeff = v[pivot]
                        if pivot not in basis:
                            basis[pivot] = {p: a/coeff for p, a in v.items()}
                            break
                        for p, a in basis[pivot].items():
                            v[p] = v.get(p, 0)-coeff*a
                            if v[p] == 0:
                                del v[p]
            target = comb(h+3, 3)
            if h >= d*d:
                target -= comb(h-d*d+3, 3)
            assert len(basis) == target <= comb(d*h+2, 2)
            count += 1
    return count


def lines_through_points():
    """逐点改变斜率，验证同点的实曲线、图的逆映射和第二点的唯一斜率。"""
    count = 0
    for d, x, y, a, step in product(range(1, 17), range(-3, 4), range(-3, 4),
                                    range(-4, 5), [-3, -1, 1, 2]):
        b = y-x**d-a*x
        z = (a*x+b)**d
        assert y == x**d+a*x+b and z == (y-x**d)**d
        t = x+step
        yy, zz = t**d+a*t+b, (a*t+b)**d
        assert F(yy-t**d-(y-x**d), step) == a
        assert (yy-t**d)**d == zz
        count += 1
    return count


def orders():
    """比较显式次数时的两个精确维数，涵盖整除与不整除。"""
    count = 0
    for d in range(1, 151):
        h = 16*d**4
        assert comb(h+3, 3)-comb(h-d*d+2, 3) > comb(d*h+2, 2)
        for s in range(1, 101):
            h = 16*s*(d+1)**4
            e = d*d//s+1
            k = d*h//s+1
            assert k*s > d*h
            assert comb(h+3, 3)-comb(h-e+3, 3) > s*comb(k+1, 2)
            count += 1
    return count


def evaluate(xs, ys, t):
    """有理插值。"""
    value = F(0)
    for x, y in zip(xs, ys):
        term = F(y)
        for other in xs:
            if x != other:
                term *= F(t-other, x-other)
        value += term
    return value


def embedded(d, a, row):
    """从仿射参数表计算嵌入，并逆向消去。"""
    result = [row[0], row[0]**d+row[1]]
    for j in range(2, len(row)):
        result.append(row[j-1]**a+row[j])
    result.append(row[-1]**a)
    back = [result[0], result[1]-result[0]**d]
    for x in result[2:-1]:
        back.append(x-back[-1]**a)
    assert result[-1] == back[-1]**a and back == row
    return result


def shared_positions():
    """在同一高维图上通过相同的 s 点，再任意指定第 s+1 个位置的像。"""
    count = 0
    for s, a, r in product(range(1, 7), range(1, 6), range(2, 6)):
        d = s*a
        xs = list(range(1, s+2))
        assert d*a**(r-1)*s**(r-1) == d**r
        fixed = []
        free = []
        for b in [-2, 0, 3]:
            polys = [[(i+2)**j-3*i for i in xs[:-1]]+[b*j] for j in range(1, r)]
            rows = [embedded(d, a, [t]+[evaluate(xs, ys, t) for ys in polys]) for t in xs]
            fixed.append(rows[:-1])
            free.append(tuple(rows[-1]))
            count += 1
        assert fixed[0] == fixed[1] == fixed[2] and len(set(free)) == 3
    return count


def boundary():
    """在根指数群中核验二重覆盖的两个系数排除非平凡稳定子。"""
    for a in range(3, 85):
        fixed = [(x, y) for x, y in product(range(a), repeat=2)
                 if ((2*a-1)*x+y) % a == 0 and ((2*a-1)*x) % a == 0]
        assert fixed == [(0, 0)]
        assert 2*(2*a*a) == (2*a)**2
    return 82


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    print("图上限制空间的精确秩通过，例数", restrictions())
    print("逐点曲线和第二点唯一性通过，例数", lines_through_points())
    print("单点和多点的局部维数差通过，多点例数", orders())
    print("多点指定与高维逐项消元通过，例数", shared_positions())
    print("半阈值的根指数稳定子通过，例数", boundary())
    print("有限核验不代替一般证明。")
