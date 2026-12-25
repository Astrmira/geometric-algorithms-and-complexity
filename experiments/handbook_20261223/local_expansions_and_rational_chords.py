"""用精确算术核验 1529–1533 的局部展开、四次方例子、恢复和弦高。"""

from fractions import Fraction as F
from itertools import combinations, product
from math import comb


def rank(rows):
    """计算有理行秩。"""
    basis = {}
    for row in rows:
        v = list(map(F, row))
        for i in range(len(v)):
            a = v[i]
            if not a:
                continue
            if i not in basis:
                basis[i] = [b/a for b in v]
                break
            v = [x-a*y for x, y in zip(v, basis[i])]
    return len(basis)


def shared_expansions():
    """检验同切线分支和共同坐标的高阶单项式。"""
    x, y = (1, 0, 1, 0), (0, 1, 0, -1)
    x2 = (0, 1, 0, 1)
    assert rank((x[:1] + x[2:3], y[:1] + y[2:3])) == 1
    assert rank((x, y, x2)) - rank((x2,)) == 2
    samples = []
    for i, j in product(range(-2, 3), repeat=2):
        if i or j:
            samples.append((i, j, i*i, i*j, j*j))
    assert rank(samples) == 5
    assert rank([(*v, 3*v[0]+7*v[2]-5*v[4]) for v in samples]) == 5
    return len(samples)


def transverse_orders():
    """对二次行同时核对符号阶、弦插值阶及方向计数。"""
    checked = 0
    for h in range(2, 15):
        orders = set()
        for i, j, k, ell in product(range(h), repeat=4):
            power = 2*h + h*h*j + h**3*k
            order = power + h*i - ell
            assert order > 0
            orders.add(order)
            if h > 5:
                continue
            # 整数形式中的最低非零项用二进赋值读取，取相邻参数避免消去。
            def point(t):
                x = (t << ell) + (((2+t)*(5+t)) << power)
                return x, (3+t) << (h*i)

            def valuation(a):
                assert a
                return (abs(a) & -abs(a)).bit_length()-1

            for l, r, t in ((0, 1, 2), (-2, 1, 5), (1, 6, 8)):
                a, b = point(l)
                c, d = point(r)
                x, y = point(t)
                den = c-a
                num = (y-b)*den-(x-a)*(d-b)
                assert valuation(den) == ell
                assert abs(num) == abs((t-l)*(r-t)*(r-l)) << (power+h*i)
                assert valuation(num) - valuation(den) == order + valuation((t-l)*(r-t)*(r-l))
                checked += 1
        assert len(orders) == h**4
        assert max(orders) < 10*h**4
    return checked


def expansions_on_circle():
    """在圆的有理参数点上做二阶隐函数恢复，同时复算切向微分。"""
    pts = []
    for n in range(-9, 10):
        t = F(n, 5)
        pts.append(((1-t*t)/(1+t*t), 2*t/(1+t*t)))
    checked = 0
    for x, y in pts:
        if not y:
            continue
        first = -x/y
        second = -(1+first*first)/(2*y)
        assert x*x+y*y == 1
        assert 2*x+2*y*first == 1+first*first+2*y*second == 0
        # 梯度的正交方向为 (2y,-2x)，再作用一次得 (-4x,-4y)。
        assert (2*y)**2*(2*second)-4*x*first == -4*y
        assert rank(((1, x, y), (0, 2*y, -2*x), (0, -4*x, -4*y))) == 3
        for a, b in pts:
            weights = (1, a-x, (b-y-(a-x)*first)/second)
            for c, d, e in product((-3, 2), repeat=3):
                coeffs = (c+d*x+e*y, d+e*first, e*second)
                assert sum(f*g for f, g in zip(coeffs, weights)) == c+d*a+e*b
                checked += 1
    return checked


def joint_rows():
    """取多条同过原点的行，由同一组单项式及一次二次展开还原各点。"""
    def linear_map(v):
        a, b, c, d, e, f = v
        return (a, b, c, b+3*d-7*e, 2*c-f, 9*a-2*d, 5*e+f)

    checked = 0
    for i, j in product(range(-3, 4), repeat=2):
        if not i and not j:
            continue
        jets = [linear_map(m) for m in ((1, 0, 0, 0, 0, 0), (0, i, j, 0, 0, 0),
                                        (0, 0, 0, i*i, i*j, j*j))]
        for n in range(-5, 6):
            t = F(n, 7)
            a, b = t*i, t*j
            recovered = tuple(sum(x*t**p for p, x in enumerate(row)) for row in zip(*jets))
            assert recovered == linear_map((1, a, b, a*a, a*b, b*b))
            checked += 1
    return checked


def chord_check():
    """独立比较射影行列式与真实插值，覆盖异号分母和共线退化。"""
    def project(z):
        a, b, d = z
        return F(a, d), F(b, d)

    points = [(i, i*i-3, 2*i-1) for i in range(-18, 19)]
    points.extend([(0, 0, 1), (0, 0, -1), (2, 0, 1), (4, 0, 1)])
    checked = mixed = degenerate = 0
    for triple in combinations(points, 3):
        left, center, right = sorted(triple, key=lambda z: project(z)[0])
        (l, a), (x, y), (r, b) = map(project, (left, center, right))
        if not l < x < r:
            continue
        h = abs(y-a-(b-a)*(x-l)/(r-l))
        u, v, d = left
        p, q, f = right
        area = x*(v*f-d*q)-y*(u*f-d*p)+(u*q-v*p)
        assert h == abs(area/(p*d-u*f))
        if not h:
            degenerate += 1
            continue
        j = h.numerator.bit_length()-h.denominator.bit_length()
        step = F(2)**j
        if step > h:
            step /= 2
        m = (16*h)//step-2
        assert 14 <= m <= 29
        assert 2*step/16 <= h-m*step/16 < 3*step/16
        assert h/16 < h-m*step/16 < 3*h/16
        if d*f < 0:
            mixed += 1
        checked += 1
    assert min(mixed, degenerate) > 0
    return checked, mixed, degenerate


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    print("同切分支与局部坐标检查通过", shared_expansions())
    print("四次方构造的弦与方向阶数通过", transverse_orders())
    print("隐函数图与有理恢复通过", expansions_on_circle())
    print("多行共用同一矩阵恢复通过", joint_rows())
    print("射影弦高与候选通过，依次为非零、异号和共线", chord_check())
    assert all(comb(2*s, s) >= 2**s for s in range(1, 60))
    print("有限核验不代替一般证明。")
