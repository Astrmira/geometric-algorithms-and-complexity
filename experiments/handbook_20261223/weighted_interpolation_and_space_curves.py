"""用有理数核验 1534–1539 中的归一化、质量计费、曲线展开与例外纤维。"""

from fractions import Fraction as F
from itertools import product
from math import comb


def affine_projection(n):
    """计算到一元仿射函数的投影及非均匀位置质量。"""
    xs = [2*t-(n-1) for t in range(n)]
    ss = sum(x*x for x in xs)
    proj = [[F(1, n)+F(x*y, ss) for x in xs] for y in xs]
    masses = [proj[j][j]/2 for j in range(n)]
    assert sum(masses) == 1
    for j, row in enumerate(proj):
        assert sum(row) == 1
        assert sum(x*a for x, a in zip(xs, row)) == xs[j]
        assert sum(a*a for a in row) == row[j]
        for k, other in enumerate(proj):
            assert sum(x*y for x, y in zip(row, other)) == row[k]
    return [2*m for m in masses], masses


def normalization():
    """两组相交直线的精确平衡，第二组重复，费用和质量均不恒定。"""
    xs, xp = affine_projection(40)
    ys, yp = affine_projection(44)
    delta = min(xp+yp)
    assert 2*max(xp)*max(yp) <= delta/2
    total, estimate, count = 0, 0, 0
    for (x, a), (y, b) in product(zip(xs, xp), zip(ys, yp)):
        mu = a*b
        assert x == 2*mu/b and y == 2*mu/a
        h, v = b/delta, a/delta
        assert min(h, v) >= 1
        d = h+v+1
        balance = h*h*x+(v*v+1)*y
        assert balance == 2*mu*(h*h/b+(v*v+1)/a)
        assert balance <= 2*mu*d/delta
        diag = h*(1-x)+(v+1)*(1-y)
        assert diag >= d/2
        # 交点以外，两方向的支撑不交，重复的一组须先加再平方。
        off = h*h*(x-x*x)+(v+1)**2*(y-y*y)
        assert off <= 2*balance
        assert off/diag**2 <= 16*mu/(delta*d)
        total += off/diag**2
        estimate += 16*mu/(delta*d)
        count += 1
    # 双仿射函数的维数为四。
    assert 4 <= total <= estimate
    return count


def charging():
    """把逐点计费同尾和积分比较，允许在其他步骤删除部分质量。"""
    count = 0
    for vals in product(range(1, 6), repeat=5):
        m = [F(v, 50) for v in vals]
        delta = F(1, 25)
        extra = [F(v, 100) for v in reversed(vals)]
        for power in [0, 1]:
            cost = sum(x*(max(delta, sum(m[j:])+sum(extra[j:]))/delta)**power
                       for j, x in enumerate(m))
            assert (1+power)*cost >= sum(m)**(1+power)/delta**power
            count += 1
    return count


def tangent_planes():
    """在两个相交平面的并上，检验梯度比和交线例外。"""
    count = 0
    for a, b, c, d in product(range(-2, 3), repeat=4):
        if a == b and c == d:
            continue
        # 两平面方程为 z-a*x-c 和 z-b*x-d，取第一张面上的直线。
        for s, t in product(range(-1, 2), repeat=2):
            exception = 0
            for x in range(-9, 10):
                y, z = s*x+t, a*x+c
                u, v = z-a*x-c, z-b*x-d
                g = (-a*v-b*u, 0, v+u)
                gp = (-a*(a-b), 0, a-b)
                if not any(g):
                    exception += 1
                    continue
                assert sum(i*j for i, j in zip(g, (x, y, z))) == c*g[2]
                assert all(g[i]*gp[j] == g[j]*gp[i] for i, j in product(range(3), repeat=2))
                count += 1
            assert exception <= 1
    return count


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


def jets():
    """在 z=x² 上验算同切线的多条抛物线和整组低次展开行空间。"""
    for d in range(1, 80):
        b = 16*d*d
        assert comb(d*b+2, 2) < comb(b+3, 3)
    # 在此显式二次曲面上小阶数已足够，无需通用次数界。
    b = 4
    cols = [(i+2*k, j) for i, j, k in product(range(b+1), repeat=3) if i+j+k <= b]
    dim = len(set(cols))
    assert dim == len(cols)-comb(b+1, 3)
    fixed = []
    for x, y in [(0, 0), (1, 4), (-2, 8), (3, -9)]:
        rows = []
        for r in range(2*b+2):
            for a in range(r+1):
                c = r-a
                rows.append([comb(i, a)*comb(j, c)*x**(i-a)*y**(j-c)
                             if i >= a and j >= c else 0 for i, j in cols])
            if r == 2*b:
                assert rank(rows) == dim
        fixed += rows
        assert rank(fixed) == dim
    # 在原点沿 y=s*x² 取值，这些曲线两两不同但有相同切线。
    directions = [[s**j if i+2*j == r else 0 for i, j in cols]
                  for s in range(2*b+2) for r in range(2*b+1)]
    assert rank(directions) == dim
    return dim


def fibers():
    """两份独立方程，原点的例外纤维及每点可变的根。"""
    base = {}
    signs, total = set(), 0
    for a, t in product(range(2, 11), range(-12, 13)):
        x, y = t, (a*a-1)*t*t
        u = (a*a-1)*t
        sign = (-1)**(abs(t)+a)
        v = sign*a*t
        assert x*u-y == 0 and v*v-x*x-y == 0
        assert (x == 0 and y == 0) == (t == 0)
        key = (x, y)
        base.setdefault(key, (u, v))
        assert base[key] == (u, v)
        signs.add(sign)
        total += 1
    assert len(signs) == 2 and len(base) == total-8
    return total


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    print("带权投影、两次重合的行与对角归一化通过，点数", normalization())
    print("质量尾和计费通过，例数", charging())
    print("切平面与梯度比通过，正则位置数", tangent_planes())
    print("同切曲线的展开空间不变，维数", jets())
    print("独立方程、例外和变根通过，位置数", fibers())
    print("有限核验不代替一般证明。")
