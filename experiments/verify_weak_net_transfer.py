"""复核笔记 264–266 的二进求和、六维一般投影和长短弦条件。"""
from fractions import Fraction
from itertools import combinations, product
from math import comb, isqrt
from random import Random

from sympy import Matrix


def check_scales():
    """在系数平面的直线排列顶点直接数格点，包含抵消和半步交点。"""
    q, B = 24, 65
    vals = [1, 2, 4, 8, 16, 32]
    checked = maximal = 0
    for s0, s1 in [(1, 2), (2, 4), (1, 4), (2, 2)]:
        den = {a: a*a*(B*s0+a*s1) for a in vals}
        for a, b in combinations(vals, 2):
            for i, j in product(range(q+1), repeat=2):
                y, z = i*i*den[a], j*j*den[b]
                slope = Fraction(z-y, b-a)
                const = y-a*slope
                mass = 0
                for x in vals:
                    u = (const+x*slope)/den[x]
                    if u < 0 or u > q*q:
                        continue
                    count = max(sum((2*t+r)**2*u.denominator <= 4*u.numerator
                                    for t in range(-q-1, q+1))
                                for r in [0, 1])
                    assert count <= 1+isqrt(4*u.numerator//u.denominator)
                    mass += count
                assert mass <= len(vals)+30*q
                maximal = max(maximal, mass)
                checked += 1
    return checked, maximal


def lift(x, y, z):
    return Matrix([x, y, z, x*x, x*y, x*z, y*y, y*z, z*z])


def affine_chart(h, proj):
    """在原空间求一个平面的仿射列基，直接算出像上的法向量和逆映射。"""
    a, b, c = h
    origin = lift(0, 0, c)
    pts = [(1, 0), (2, 0), (0, 1), (0, 2), (1, 1)]
    V = Matrix.hstack(*(lift(x, y, a*x+b*y+c)-origin for x, y in pts))
    for x, y in product(range(4), repeat=2):
        assert V.row_join(lift(x, y, a*x+b*y+c)-origin).rank() == 5
    A, t = proj*V, proj*origin
    normals = A.T.nullspace()
    assert len(normals) == 1
    normal = normals[0].T
    left_inverse = (A.T*A).inv()*A.T
    inv = V*left_inverse
    assert inv*A == V
    return normal.row_join(-normal*t), inv.row_join(origin-inv*t)


def check_projection():
    """联立七个像超平面，验证整个公共仿射空间上至少两种原像恒等。"""
    rng = Random(265)
    proj = Matrix(6, 9, [rng.randint(-50, 50) for _ in range(54)])
    planes = [(i, j, 0) for i in range(3) for j in range(3)]
    # 增加同过一条直线的平面，使共点族同时含有原像相同和原像不同的成员。
    planes += [(3, 0, 0), (4, 0, 0), (1, 1, 1), (2, 1, 1)]
    charts = [affine_chart(h, proj) for h in planes]
    counts = [0, 0, 0]
    for cols in combinations(range(len(charts)), 7):
        eq = Matrix.vstack(*(charts[i][0] for i in cols))
        ker = eq.nullspace()
        if all(v[-1] == 0 for v in ker):
            counts[0] += 1
            continue
        K = Matrix.hstack(*ker)
        lifts = [charts[i][1]*K for i in cols]
        classes = {tuple(elt) for elt in lifts}
        assert len(classes) <= 6
        counts[1 + (len(classes) == 1)] += 1
    assert all(counts) and sum(counts) == comb(len(planes), 7), counts
    return counts


def check_supports():
    """逐个枚举小网格的单点、直线和面支撑，核对所付的全部超平面关联数。"""
    q = 3
    hs = list(product(range(1, q+1), range(1, q+1), range(1, q*q+1)))
    labels = {h: frozenset((x, y, h[0]*x+h[1]*y+h[2])
                            for x, y in product(range(1, q+1), repeat=2))
              for h in hs}
    support = set()
    for ls in labels.values():
        support.add(ls)
        support.update(frozenset([p]) for p in ls)
        for u, v in combinations(ls, 2):
            dx, dy = v[0]-u[0], v[1]-u[1]
            support.add(frozenset(p for p in ls if (p[0]-u[0])*dy == (p[1]-u[1])*dx))
    for S in support:
        assert len(S)*sum(S <= L for L in labels.values()) <= q*q
    return len(support)


def check_chords():
    """核对任意三个隔开的下标和中央附近的网格点给出的高度区间。"""
    n = 0
    for q in [32, 128, 20000, 100000]:
        step = q//10000
        for left, right in product([q//8, q//4, q//2, 3*q//4], repeat=2):
            if left + right >= q:
                continue
            for t in range(-step, step+1):
                lower = (t+left)*(-t) if t < 0 else t*(right-t)
                upper = (left+t)*(right-t)
                assert 512*lower < q*q < 256*upper
                n += 1
    return n


if __name__ == "__main__":
    total, largest = check_scales()
    print(f"二进尺度共 {total} 组参数，最大累计标记 {largest}。")
    empty, mixed, equal = check_projection()
    print(f"六维共点检查，无解 {empty} 组，原像部分重合 {mixed} 组，全同 {equal} 组。")
    print(f"核对 {check_supports()} 个仿射支撑和 {check_chords()} 组长短弦。")
