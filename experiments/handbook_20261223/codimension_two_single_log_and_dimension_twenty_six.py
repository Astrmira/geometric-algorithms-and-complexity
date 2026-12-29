"""以整数和有理数复核余维二费用、隐行选权、双端消元、链计数及扭三次曲线。"""

from fractions import Fraction as Q
from itertools import product, permutations, combinations
from math import comb, prod


def marks():
    """按未读行的位置枚举有向匹配，检查空余参数及最后的标记数。"""
    count = 0
    for d, beta in ((4, Q(7, 12)), (5, Q(2, 3))):
        t, m, power = d - 2, d - 1, d - 1
        assert Q(t, d) < beta < 1 - Q(1, power)
        assert t < power and 1 + (d + 1)//2 == power
        for g, h in combinations(range(d + 1), 2):
            visible = [i for i in range(d + 1) if i not in (g, h)]
            arcs = [(i, j) for i, j in combinations(visible, 2)
                    if (i < g) == (j < h)]
            for flags in product((0, 1), repeat=len(arcs)):
                chosen = [p for f, p in zip(flags, arcs) if f]
                if any(len({p[i] for p in chosen}) < len(chosen) for i in (0, 1)):
                    continue
                chains = m-len(chosen)
                assert 1 <= chains <= m and m-chains <= t
                count += 1
    return count


def schedules():
    """在整数对数格上按最大可行深度选等差缩减量，核对总长度和各层等额。"""
    count = 0
    for length, scale, cost, minimum in product(range(9, 73), (1, 2, 5), (1, 2), (1, 3)):
        def need(n):
            return n*minimum + Q(cost*n*(n-1), 2*scale)
        n = 1
        while need(n+1) <= length:
            n += 1
        last = Q(length, n) - Q(cost*(n-1), 2*scale)
        steps = [last + Q(cost*(n-i), scale) for i in range(1, n+1)]
        assert minimum <= last < minimum+Q(minimum, n)+Q(cost, scale)
        assert sum(steps) == length and min(steps) == last
        assert len({scale*r+cost*i for i, r in enumerate(steps)}) == 1
        count += 1
    return count


def det(cols):
    """小阶行列式按排列展开。"""
    n = len(cols)
    return sum((-1)**sum(p[i] > p[j] for i, j in combinations(range(n), 2)) *
               prod(cols[i][j] for i, j in enumerate(p)) for p in permutations(range(n)))


def weights():
    """六列数据上的三组相邻比、可见投影、两个泛函和实际可行权值。"""
    count = 0
    for h in (100, 127, 1009, 10**6):
        systems = []
        for k in (2, 8):
            p = [h**i for i in (0, 1, k, 9, 10, 12)]
            q = [h**i for i in (0, 1, 10-k, 9, 10, 12)]
            t = [h**i for i in range(6)]
            for row in (p, q, t):
                assert all(v >= h*u for u, v in zip(row, row[1:]))
            cols = [(1, a, a*b, a*b*c) for a, b, c in zip(p, q, t)]
            a, b = cols[2], cols[4]
            def pair(col):
                x, y, z, w = col
                return (p[1]*x-y+Q(z, q[3]), y-Q(z, q[3])+Q(w, q[3]*t[5]))
            assert all(min(pair(cols[i])) > 0 for i in (0, 1, 3, 5))
            u, v = pair(a)
            r, s = pair(b)
            assert u < 0 < v and s < 0 < r
            lo, hi = -u*b[2]/r, -v*b[2]/s
            co = [det(cols[1:i]+cols[i+1:]) for i in range(1, 6)]
            assert min(co) > 0
            assert all(sum((-1)**i*m*w[j] for i, (m, w) in enumerate(zip(co, cols[1:]))) == 0
                       for j in range(4))
            actual = Q(co[3]*b[2], co[1])
            center = p[2]*q[3]
            assert Q(center, 2) <= lo <= actual <= hi <= 2*center
            systems.append(([v[:1]+v[2:] for v in cols], lo, hi))
        assert systems[0][0] == systems[1][0] and systems[0][2] < systems[1][1]
        count += 1
    return count


def resultant_family():
    """先由物理测试在消元变量取零和一处的差独立构造结式，再检验两端和真实法向。"""
    count = 0
    eta, delta = Q(1, 10), Q(1, 100)
    for big, small, beta in product((10**9, 10**12, 10**18), (1, 7), (Q(1), Q(3, 2), Q(2))):
        big, small = Q(big), Q(small)
        g = Q(7, 3)
        h = small*g/big
        r, s, c = Q(2), big+7+small, 7+3*small
        z = -h
        y1 = s+g-h
        y2 = r*y1+c+delta*h
        for u, w, l in product((-eta/20, Q(0), eta/20), repeat=3):
            b1, b2 = 1+u, r*(1+u)+beta+w
            aa, cc = big+u*small, (beta+w)*small
            def resultant(x, y):
                def physical(v):
                    i, j = x+b1*v, y+b2*v
                    return (small*(i-s-v)+big*v, j-r*i-c)
                x0, y0 = physical(0)
                x1, yy1 = physical(1)
                return (x1-x0)*y0-(yy1-y0)*x0
            first = s+l*aa
            second = r*first+c+l*cc
            assert resultant(first, second) == 0
            assert resultant(y1-b1*z, y2-b2*z) == delta*h*aa
            assert resultant(first+1, second+r) == -cc
            assert resultant(first, second+1) == aa
            dx = first-s+u*z
            dy = second-r*s-c+(r*u+w)*z
            slope = r+beta*small/big
            normal = dy-slope*dx
            assert normal == (w-u*beta*small/big)*(l*small-h)
            if u == 0 and w and l:
                assert abs(normal) > delta*h
                assert abs((r+cc/aa-slope)*dx) > delta*h
            cubic1 = s+l*big
            cubic2 = r*cubic1+c+(l+l*l)*small
            assert big**2*(cubic2-r*cubic1-c)-big*small*(cubic1-s)-small*(cubic1-s)**2 == 0
            assert cubic2-r*s-c-(r+small/big)*(cubic1-s) == l*l*small
            count += 1
    return count


def budget():
    """按可行的计数上界检查全部参数余量，同时给出旧整数不等式的局限。"""
    count = 0
    for k in range(3, 38):
        target = 4*k-5
        for m in range(4*target-4, 4*target+4):
            d = m+k-1
            assert d >= 17*k-25 and k+(d+1)//2 <= d-k
            assert m-(2*m+1)//3 >= target
            for right in range(m):
                # 一条左链，只需取允许的最大高项数以及所有高项都晚于新分界。
                s = min((m+1)//2, (m+right)//3)
                assert m-s-max(0, s-right) >= target
                # 两条以上时，用最松的二链界。余量随高项数增大而不增。
                s = (m+1)//2
                p = min(s, (m-s+right-1)//2)
                assert m-s-max(0, p-right) >= target
                count += 2
        m = 4*target-5
        s, p = 2*target-2, target-2
        assert s <= (m+1)//2 and m+2+2*p-1 == 2*m-s
        assert m-s-p == target-1
    return count


def add(p, q):
    """稀疏多项式加法。"""
    r = p.copy()
    for power, value in q.items():
        r[power] = r.get(power, 0) + value
        if not r[power]:
            del r[power]
    return r


def scale(p, c):
    return {i: v*c for i, v in p.items() if v*c}


def multiply(p, q):
    r = {}
    for i, a in p.items():
        for j, b in q.items():
            idx = tuple(x+y for x, y in zip(i, j))
            r[idx] = r.get(idx, 0)+a*b
    return {i: v for i, v in r.items() if v}


def polynomial_det(rows, size):
    """逐个非空位置展开多项式行列式。"""
    if not rows:
        return {(0,)*size: 1}
    r = {}
    for j, p in enumerate(rows[0]):
        if p:
            sub = polynomial_det([v[:j]+v[j+1:] for v in rows[1:]], size)
            r = add(r, scale(multiply(p, sub), (-1)**j))
    return r


def twisted():
    """在五元多项式环计算结式。其后在两个坐标系中逐项计算零至六阶偏导。"""
    c, tau = 3, 2
    def poly(*terms):
        return {p: v for v, *idx in terms for p in [tuple(idx)]}
    # 指数依次为 p、q、x、y、z。
    a2 = poly((1, 0, 1, 0, 0, 0), (-tau, 1, 0, 0, 0, 0))
    a1 = poly((2*tau, 1, 0, 0, 0, 1))
    a0 = poly((-tau, 1, 0, 0, 0, 2), (-1, 1, 1, 0, 1, 0))
    b3 = poly((1, 0, 2, 0, 0, 0), (-1, 2, 0, 0, 0, 0))
    b2 = poly((c, 2, 1, 0, 0, 0), (3, 2, 0, 0, 0, 1))
    b1 = poly((-2*c, 2, 1, 0, 0, 1), (-3, 2, 0, 0, 0, 2))
    b0 = poly((c, 2, 1, 0, 0, 2), (1, 2, 0, 0, 0, 3), (-1, 2, 2, 1, 0, 0))
    o = {}
    matrix = [[a2, a1, a0, o, o], [o, a2, a1, a0, o], [o, o, a2, a1, a0],
              [b3, b2, b1, b0, o], [o, b3, b2, b1, b0]]
    full = polynomial_det(matrix, 5)
    assert all(i >= 3 and j >= 3 and i+j+x+y+z == 13 for i, j, x, y, z in full)
    h = {(i-3, j-3, x, y, z): v for (i, j, x, y, z), v in full.items()}
    assert {sum(index) for index in h} == {7}
    assert max(sum(index[2:]) for index in h) == 6
    assert max(3*x+2*y+z for i, j, x, y, z in h) == 6
    assert min(sum(index[2:]) for index in h) == 2
    linear = poly((1, 0, 1, 1, 0, 0), (-tau, 1, 0, 1, 0, 0), (-c, 1, 0, 0, 1, 0))
    leading = multiply(multiply(a2, poly((1, 1, 1, 0, 0, 0))), multiply(linear, linear))
    assert leading == {i: v for i, v in h.items() if sum(i[2:]) == 2}
    assert {i: v for i, v in h.items() if i[4] == 6} == poly(
        (1, 1, 0, 0, 0, 6), (-tau**3, 0, 1, 0, 0, 6))
    p, q = Q(2), Q(7)
    def specialize(p, q):
        r = {}
        for (i, j, *exps), v in h.items():
            r = add(r, {tuple(exps): v*p**i*q**j})
        return r

    def shifted_value(f, pt, which=(0, 0, 0)):
        # 返回偏导除以各指标阶乘的乘积。
        return sum(coef*prod(comb(a, b)*v**(a-b) for a, b, v in zip(idx, which, pt))
                   for idx, coef in f.items() if all(a >= b for a, b in zip(idx, which)))

    original = specialize(p, q)
    for t, u in product((Q(2, 3), Q(-3, 7)), repeat=2):
        pt = p*t**3+q*(c*u**2+u**3), p*t**2-tau*q*u**2, p*t+q*u
        assert shifted_value(original, pt) == 0
    axes = [(2, 2, -1), (2, -1, 2), (-1, 2, 2)]
    assert det(axes) == -27
    assert all(sum(x*y for x, y in zip(row, col)) == 9*(row == col)
               for row, col in product(axes, repeat=2))
    forms = [{tuple(int(k == j) for k in range(3)): Q(row[j], 3) for j in range(3)}
             for row in axes]
    rotated = {}
    for idx, coef in original.items():
        term = {(0, 0, 0): coef}
        for power, form in zip(idx, forms):
            for _ in range(power):
                term = multiply(term, form)
        rotated = add(rotated, term)
    point = (Q(1, 7), Q(-2, 5), Q(3, 11))
    orders = [v for v in product(range(7), repeat=3) if sum(v) <= 6]
    counts = []
    for f in (original, rotated):
        nonzero = 0
        for idx in orders:
            val = shifted_value(f, point, idx)
            active = any(all(a >= b for a, b in zip(key, idx)) for key in f)
            assert bool(val) == active
            nonzero += bool(val)
        counts.append(nonzero)
    assert len(orders) == 84 and counts == [23, 84]
    for r in (100, 10**3, 10**6):
        e = Q(1, r)
        q = 2+e
        f = specialize(Q(1), q)
        dy = (0, 2, 0)
        z = x = e
        y = (18*q*e+12*q*(1-6*q+2*q*q)*z+6*(1-4*q+2*q*q-2*q**3)*z*z)/(6*(1-q*q)**2)
        assert e/2 < abs(y) < e
        assert shifted_value(f, (x, y, z), dy) == 0
        step = e**3
        assert shifted_value(f, (x+step, y+e*step/3, z), dy) == -(1-q*q)**2*e*step
    return counts


def main():
    if not __debug__:
        raise RuntimeError("请保留断言。")
    print("四五维强分离匹配与标记数", marks())
    print("递归费用的等差缩减安排", schedules(), "双系统的分离与可行权值", weights())
    print("从物理测试消元并复核两端及同点法向位移", resultant_family())
    print("提前四维的两类链计数与整数余量", budget())
    before, after = twisted()
    print("五元结式总次数为七，物理次数为六。两套坐标中各验 84 项，非零项分别为", before, after)
    print("两端消元、链计数与曲线偏导的有限核验通过。")


if __name__ == "__main__":
    main()
