"""手册第二问 1873 至 1878。精确核对局部秩、切向消失、逐行限制、复格与生成指数。"""
from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations, product
from math import comb
from sympy import Matrix, Poly, diff, expand, symbols


def local_bases():
    # 三次曲线 (t,t³) 上的二次限制，六个坐标可能不够，七个必够。
    powers = sorted({i+3*j for i in range(3) for j in range(3-i)})
    values = [-3, -2, -1, 1, 2, 3, 0, 4, 5]
    matrix = Matrix([[x**k for k in powers] for x in values])
    b, h = matrix.rank(), 7
    assert b == 6 and matrix[:6, :].rank() == 5
    selected = Counter()
    count = 0
    for group in combinations(range(len(values)), h):
        pivots = matrix[list(group), :].T.rref()[1]
        assert len(pivots) == b
        selected.update(group[j] for j in pivots)
        count += 1
    assert sum(selected.values()) == count*b
    assert max(selected.values())*len(values) <= h*count
    return count


def tangent_jets():
    x, y, z, w = variables = symbols("x y z w")
    h = w-x*x-y*z
    g = (w+x*y+2*z)**3+x*w*w+y
    def restrict(f):
        return expand(f.subs(w, x*x+y*z))
    def along(f, v):
        return expand(diff(h, w)*diff(f, v)-diff(h, v)*diff(f, w))
    words = 0
    for length in range(5):
        for word in product(variables[:3], repeat=length):
            p, q = g, restrict(g)
            for v in word:
                p, q = along(p, v), diff(q, v)
                assert restrict(p) == expand(q)
            words += 1
    for t in range(1, 1001):
        s = 2*t//3+1
        assert 3*s > 2*t and 100*(t-s+1) > s
        # 第一项低于 3s/2 时必有一对指数和不足 s。
        if t <= 25:
            for i in range(t+1):
                for j in range(t+1-i):
                    k = t-i-j
                    assert min(i+j, i+k, j+k) < s
    for r in range(1, 101):
        for f in range(1, r+1):
            assert 24*(comb(r+4, 4)-comb(r-f+4, 4)) >= f*r**3
    return words


def restriction():
    # 第一条直线的乘积平面在零点集中，必须沿固定方向先求导。
    x, y, u, v, t, b, z = symbols("x y u v t b z")
    f = (y-2*x)**2*(u-x)**3*(v-y+1)
    directional = [expand(f.subs({y:y+z, u:u+z, v:v+3*z})).coeff(z, j)
                   for j in range(7)]
    assert directional[-1] == 2
    levels, changes = set(), 0
    for slope, intercept in product(range(-2, 4), range(-1, 2)):
        plane = {x:t, y:slope*t+intercept, u:b, v:slope*b+intercept}
        equations = [Poly(q.subs(plane), t, b) for q in directional]
        first = next(j for j, q in enumerate(equations) if not q.is_zero)
        assert first == (2 if (slope, intercept) == (2, 0) else 0)
        for a in range(-3, 4):
            order = next(j for j, q in enumerate(equations) if q.eval({t:a, b:a}) != 0)
            levels.add((first, order))
            assert order == (5 if slope*a+intercept == 2*a else 3)
            assert first < order and equations[first].eval({t:a, b:a}) == 0
            changes += 1
    assert levels == {(2, 5), (0, 5), (0, 3)}
    return changes


def lattice(u, v):
    def square(h):
        return list(product(range(h), repeat=2))
    lines = defaultdict(set)
    points = set()
    for (r, i), (s, j), (b, c) in product(square(v), square(u), square(u*v)):
        y, k = s*r-j*i+b, j*r+s*i+c
        points.add((r, i, y, k))
        lines[(s, j, b, c)].add((r, i, y, k))
        assert (y, -k) == (s*r-(-j)*(-i)+b, (-j)*r+s*(-i)-c)
        assert any(r+r-2*l == 0 for l in range(v))
    a, m = u*u, v*v
    assert len(lines) == a*a*m and all(len(row) == m for row in lines.values())
    assert a*m*m <= len(points) <= 16*a*m*m
    # 同一复直线上的严格符号串由实平面多项式决定，合并各层后逐行计数。
    def signs(r, i, y, k):
        return (2*r-v+1, 3*i-v+2, (y-k)*(r+1)-3, y*y+k*k-2*u*u*v*v)
    for row in lines.values():
        for count, degree in [(1, 1), (2, 2), (3, 4), (4, 6)]:
            vals = [signs(*p)[:count] for p in row]
            flags = {tuple(vv > 0 for vv in w) for w in vals if all(w)}
            assert len(flags) <= (degree+2)**2
    return len(points), len(lines), a*a*m*m


def exponents():
    # 后验缩小两次，曲线相交时次数之和严格小于新标号数指数。
    t = Q(9, 10)
    assert 1+t < 3*t and 1+t*t < 3*t*t and 3*t >= Q(27, 10)
    e = Q(1, 10000)
    assert 15*e < Q(1, 8) and Q(25, 2)*e < Q(1, 48)
    assert 20*e+Q(5, 3) < 2 and 1-10*e > Q(2, 3)
    assert Q(6, 1000) < Q(1, 100)
    loss = Q(1, 5)
    for _ in range(2000):
        loss += Q(1, 4)
        assert loss <= Q(45, 100)
        for _ in range(2):
            loss = loss/2+Q(15, 1000)
        assert loss < Q(1, 5)
    assert loss < Q(7, 50)


if __name__ == "__main__":
    print("非均匀局部基选取", local_bases(), "组，切向微分", tangent_jets(), "项。")
    print("乘积平面限制与方向消失阶", restriction(), "面旗。")
    for u, v in [(2, 3), (3, 5), (2, 7)]:
        print("复格的点、线、旗数", lattice(u, v))
    exponents()
    print("两次缩小、截断与两千层生成的指数核对通过。")
