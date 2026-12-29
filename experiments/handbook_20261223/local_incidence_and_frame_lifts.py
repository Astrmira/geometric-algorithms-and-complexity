"""手册第二问 1845 至 1848。剩余平面、首次位移与逐处乘积公式的有限核验。"""
from fractions import Fraction as F
from itertools import combinations, product
from math import gcd
from random import Random


def dot(a, b):
    return sum(x*y for x, y in zip(a, b))


def cross(a, b):
    return tuple(a[i-2]*b[i-1]-a[i-1]*b[i-2] for i in range(3))


def transpose(A):
    return tuple(zip(*A))


def apply(A, x):
    return tuple(dot(row, x) for row in A)


def dual(A):
    return tuple(cross(A[i-2], A[i-1]) for i in range(3))


def determinant(A):
    return dot(A[0], cross(A[1], A[2]))


def absolute_at(x, p):
    if not x:
        return F(0)
    x, a = abs(F(x)), F(1)
    while x.numerator % p == 0:
        a /= p
        x /= p
    while x.denominator % p == 0:
        a *= p
        x *= p
    return a


def norm2(x, p):
    if p == 0:
        return dot(x, x)
    return max(absolute_at(a, p) for a in x)**2


def residue_plane(p):
    pts = [(1, a, b) for a, b in product(range(p), repeat=2)]
    pts += [(0, 1, a) for a in range(p)] + [(0, 0, 1)]
    neighbors = {P: {L for L in pts if dot(P, L) % p == 0} for P in pts}
    assert len(pts) == p*p+p+1
    assert all(len(t) == p+1 for t in neighbors.values())
    assert all(len(neighbors[x] & neighbors[y]) == 1
               for x, y in combinations(pts, 2))
    # 每个邻点方向仅由一条经过无穷远中心的线代表。
    for u in range(p):
        values = {}
        for a, b in product(range(p), repeat=2):
            c = (u*a+b) % p
            values.setdefault(c, set()).add((a, b))
        assert sorted(map(len, values.values())) == [p]*p
    ratios = {}
    for a, b, c, d in product(range(p), repeat=4):
        if b != d:
            z = ((c-a)*pow(b-d, -1, p)) % p
            assert (a+b*z-c-d*z) % p == 0
            ratios[z] = ratios.get(z, 0)+1
    assert set(ratios) == set(range(p))
    assert set(ratios.values()) == {p*p*(p-1)}
    for z in ratios:
        assert len({(z+i) % p for i in range(p)}) == p
    return sum(map(len, neighbors.values()))


def primitive_chart(x, p):
    i = next(j for j, a in enumerate(x) if a % p)
    return i, tuple(F(z, x[i]) for z in x)


def displacement(M, x, p, dual_side=False):
    # 使用整提升，在规定单位坐标上作精确归一。
    d, y = primitive_chart(x, p)
    A = tuple(tuple(int(i == j)+p*a for j, a in enumerate(row))
              for i, row in enumerate(M))
    B = dual(A) if dual_side else A
    z = apply(B, x)
    assert z[d] % p
    z = tuple(F(a, z[d]) for a in z)
    u = tuple((b-a)/p for a, b in zip(y, z))
    linear = apply(transpose(M) if dual_side else M, y)
    sign = -1 if dual_side else 1
    expected = tuple(sign*(a-linear[d]*b) for a, b in zip(linear, y))
    assert all(absolute_at(a-b, p) < 1 for a, b in zip(u, expected))
    assert u[d] == 0
    return y, u


def first_motion():
    rng = Random(1847)
    count = 0
    for p in (2, 3, 5, 7, 11):
        for _ in range(40):
            M = tuple(tuple(rng.randrange(-5, 6) for _ in range(3)) for _ in range(3))
            a, b, c = (rng.randrange(-18, 19) for _ in range(3))
            P, L = (a, b, 1), (1, c, -a-b*c)
            x, u = displacement(M, P, p)
            y, w = displacement(M, L, p, True)
            assert dot(y, x) == 0
            assert dot(y, u)+dot(w, x) == -p*dot(w, u)
            assert absolute_at(dot(y, u)+dot(w, x), p) < 1
            count += 1
    return count


def common_line():
    # 把高度恒等式乘六后指数化，所有因子均为有理数。
    rng = Random(1848)
    count = 0
    for _ in range(40):
        x = (rng.randrange(-10, 10), rng.randrange(-10, 10), 1)
        y = (rng.randrange(11, 17), rng.randrange(-10, 10), 1)
        line = cross(x, y)
        q = gcd(*line)
        line = tuple(c//q for c in line)
        left = right = F(1)
        # 其他素数处取恒等矩阵，相应向量均本原。
        for p in [0]+[2, 3, 5]+[r for r in range(7, q+1) if q % r == 0
                                   and all(r % i for i in range(2, r))]:
            A = ((2, 1, p), (0, 3, -2), (0, 0, 5))
            det = determinant(A)
            D = det*det if not p else absolute_at(det, p)**2
            ax, ay = apply(A, x), apply(A, y)
            wedge = cross(ax, ay)
            assert wedge == tuple(q*z for z in apply(dual(A), line))
            normal = tuple(F(a, det) for a in apply(dual(A), line))
            X, Y, Z = [norm2(z, p) for z in (ax, ay, normal)]
            distance2 = F(norm2(wedge, p), X*Y)
            assert 0 < distance2 <= 1
            left /= distance2**3
            right *= F((X*Y)**3, D**3*Z**3)
        assert left == right
        count += 1
    return count


def main():
    flags = sum(residue_plane(p) for p in (2, 3, 5, 7, 11))
    print("剩余平面的关联、公共邻居和差商平移核验通过，旗数", flags)
    print("点与线的首次位移及归一化误差核验通过，样本数", first_motion())
    print("同线两点的六倍对数恒等式核验通过，样本数", common_line())


if __name__ == "__main__":
    main()
