"""核对三步计费、点行合并的间距和重数、秩块幂次。"""

from fractions import Fraction as Q
from itertools import product


def check_forest():
    """压缩完整子树，逐条分配三步路，独立检查链顶与父边。"""
    count = triples = 0
    for k in range(1, 5):
        m = 1 << k
        for mask in range(1, (1 << m)-1):
            forced = {m+i for i in range(m) if mask >> i & 1}
            for i in range(m-1, 0, -1):
                if 2*i in forced and 2*i+1 in forced:
                    forced.add(i)
            roots = {i for i in forced if i//2 not in forced}
            parents = {i//2 for i in roots}
            assert len(roots) == len(parents)
            assert all(2*i not in parents or 2*i+1 not in parents for i in parents)
            tops = {i for i in parents if i//2 not in parents}
            assert len(tops)*k >= len(roots)
            charged = forced | (parents-{1})
            used = set()
            extra = set()
            for i in sorted(tops):
                if i < 4 or i//2 in extra:
                    continue
                child, = roots & {2*i, 2*i+1}
                path = {i//2, i, child}
                assert not (path & used) and i//2 not in charged
                assert path & charged == {i, child}
                used.update(path)
                extra.add(i//2)
            assert 2*k*(len(extra)+2) >= len(roots)
            if 4*mask.bit_count() < m:
                assert len(charged) == 2*mask.bit_count()
                assert 2*k*len(extra) >= len(roots)
            count += 1
            triples += len(extra)
    print("压缩子树的链顶、互异三步路和收费通过，掩码数", count, "三步路数", triples)


def check_geometry():
    """在成对代表点、行上以有理数检验两个方向的残差放大。"""
    xi = Q(1, 1000)
    r = xi**4
    count = 0
    values = (-4*r, -r, Q(0), r, 4*r)
    for x, s, gap, e0, e1, f0, f1 in product(
            (Q(0), Q(1, 5), Q(1, 2)), (Q(0), Q(1, 3), Q(3, 4)),
            (xi, 2*xi, Q(1, 10)), values, values, values, values):
        y0, y1 = s*x+e0, s*(x+gap)+e1
        t = (y1-y0+f0-f1)/gap
        b = y0-t*x-f0
        assert y1-t*(x+gap)-b == f1
        assert max(abs(t-s), abs(b)) <= 40*r/xi
        # 在对偶图上截距为纵坐标，斜率为横坐标的相反数。
        z0, z1 = -x*s+e0, -x*(s+gap)+e1
        u = -(z1-z0+f0-f1)/gap
        w = z0+u*s-f0
        assert z1+u*(s+gap)-w == f1
        assert max(abs(u-x), abs(w)) <= 40*r/xi
        count += 1
    print("两向代表残差和间距通过，有理数组合数", count)


def check_multiplicity():
    """小点类内每点至多接一行，行内比较对逐项计数。"""
    count = 0
    for assigned in product(range(4), repeat=7):
        sizes = [assigned.count(j) for j in (1, 2, 3)]
        a = len(assigned)
        for k in range(7):
            if any(s*(s-1) > 2*s*k for s in sizes):
                continue
            edges = sum(sizes)
            assert edges <= min(a, 3*(1+2*k))
            assert edges**2 <= a*3*(1+2*k)
            count += 1
    print("原旗重数的两侧上界通过，小类分配与门槛组合数", count)


def check_exponents():
    p, nu = Q(11, 20), Q(1, 16)
    theta = 2*p-1-p*nu
    assert theta == Q(21, 320)
    assert -Q(29, 4)+7*p+48*theta == -Q(1, 4)
    assert 48*theta-Q(7, 3)-Q(1, 4) == Q(17, 30)
    assert Q(2, 3)-p == Q(7, 60)
    # 局部损失按点类和行类的二进档均可求和。
    assert Q(1, 2)-Q(2, 3) == -Q(1, 6)
    assert -Q(9, 10)*Q(1, 2)-Q(1, 4) > -1
    # 三项按一次、二次、三次迭代对数排列。
    z = (Q(1, 2), -1, -1)
    seed_factor = (0, 1, 0)
    height_factor = (0, 1, 2)
    assert tuple(2*a+b+c for a, b, c in zip(z, seed_factor, height_factor, strict=True)) == (1, 0, 0)
    print("两次秩块使用、密度余量、局部求和与消元指数通过")


if __name__ == "__main__":
    check_forest()
    check_geometry()
    check_multiplicity()
    check_exponents()
