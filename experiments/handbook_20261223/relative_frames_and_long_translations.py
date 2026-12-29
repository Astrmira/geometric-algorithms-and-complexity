"""用有理数复核相对邻域的夹取、退化宽度、长距离平移及物理坐标变换。"""

from fractions import Fraction as Q
from itertools import product, combinations
from random import Random


def interval(c, r):
    return c - r * abs(c), c + r * abs(c)


def nested():
    """零坐标不动，正负中心用同一个相对半径。"""
    count = 0
    for q, a in product(range(3, 21), (0, 1, -2, 10**18, -Q(1, 10**14))):
        eta = Q(1, q)
        lo, hi = interval(a, eta / 16)
        outer_lo, outer_hi = interval(a, eta)
        for j in range(25):
            y = lo + (hi - lo) * Q(j, 24)
            left, right = interval(y, eta / 3)
            assert outer_lo <= left <= lo <= hi <= right <= outer_hi
            count += 1
    return count


def widths():
    """曲线在三维中只有两个仿射方向，第三方向宽度精确为零。"""
    count = flat = 0
    for a, eta in product((-3, Q(1, 10**6), 10**5), (Q(1, 4), Q(1, 37))):
        inner = interval(a, eta / 16)
        outer = interval(a, eta)
        size = max(map(abs, inner))
        for x, y, z in product(range(-3, 4), repeat=3):
            u, v = x + z, y + 2*z
            terms = abs(u)*size + abs(v)*size**2
            w = max(abs(u*(t-a) + v*(t*t-a*a)) for t in outer)
            # 在两端取奇偶部分，分别估计线性项和二次项。
            assert abs(v*a*a)*eta**2 <= w
            assert abs(u*a + 2*v*a*a)*eta <= w
            assert terms <= 8*w/eta**2
            if w == 0:
                assert terms == 0 and x == -z and y == -2*z
                flat += 1
            count += 1
    assert flat > 6
    return count, flat


def determinant(rows):
    if not rows:
        return 1
    return sum((-1)**i * value * determinant([row[:i]+row[i+1:] for row in rows[1:]])
               for i, value in enumerate(rows[0]))


def simplex():
    """替换最大单形的一个顶点，再对差向量作线性基替换。"""
    rng = Random(2015)
    count = 0
    for n in (1, 2, 3):
        for _ in range(9):
            pts = [tuple(int(i == j) for i in range(n)) for j in range(n+1)]
            pts.extend(tuple(rng.randint(-8, 8) for _ in range(n)) for _ in range(4))
            hull = [p+(1,) for p in pts]
            for vs in (hull, [tuple(a-b for a, b in zip(p, pts[-1])) for p in pts]):
                r = len(vs[0])
                basis = max(combinations(vs, r), key=lambda b: abs(determinant(b)))
                den = determinant(basis)
                assert den
                for p in vs:
                    num = [determinant(basis[:i]+(p,)+basis[i+1:]) for i in range(r)]
                    assert max(map(abs, num)) <= abs(den)
                    assert all(sum(num[i]*basis[i][j] for i in range(r)) == p[j]*den
                               for j in range(r))
                    count += 1
    return count


def interpolate(nodes, values):
    """按升幂恢复拉格朗日插值系数。"""
    result = [Q(0)]*len(nodes)
    for i, t in enumerate(nodes):
        row = [values[i]]
        for j, s in enumerate(nodes):
            if i == j:
                continue
            nxt = [Q(0)]*(len(row)+1)
            for k, a in enumerate(row):
                nxt[k] -= s*a/(t-s)
                nxt[k+1] += a/(t-s)
            row = nxt
        result = [a+b for a, b in zip(result, row)]
    return result


def derivatives():
    """在两个半区间上分别恢复混合系数及去掉末端常数的水平偏导。"""
    rng = Random(2016)
    count = 0
    for degree, sign, radius in product(range(1, 8), (-1, 1), (4, 19, 10**8)):
        nodes = [sign*Q(degree+i, 2*degree) for i in range(degree+1)]
        coeff = {(i, j): Q(rng.randint(-5, 7), 19**(i+j))
                 for i in range(1, degree+1) for j in range(degree-i+1)}
        b = Q(13, 31)
        for j in range(degree+1):
            if j:
                vals = [sum(a*(radius*z)**i for (i, k), a in coeff.items() if k == j)
                        for z in nodes]
                true = [coeff.get((i, j), 0)*radius**i for i in range(degree+1)]
            else:
                vals = [radius*(sum(i*a*(radius*z)**(i-1)
                                    for (i, k), a in coeff.items() if k == 0)-b)
                        for z in nodes]
                true = [(i+1)*coeff.get((i+1, 0), 0)*radius**(i+1)
                        for i in range(degree+1)]
                true[0] -= radius*b
            assert interpolate(nodes, vals) == true
            count += 1
    return count


def translations():
    """检查具有混合项的长距离平移以及删去两种条件后的反例。"""
    count = 0
    for length, sign, scale in product((4, 10**3, 10**15), (-1, 1), (6, 12)):
        delta = Q(1, 10**scale)
        eta = Q(1, 10**3)
        p = delta/(2*length)
        c = eta/(16*length)
        q = p*c
        # 方程为 (1+cX)(Y-pX)，两个参考端点的斜率比较可直接复核。
        b0 = -p-2*q*sign+c*p*sign
        for j in range(33):
            x = sign*(1+Q(j, 32)*(length-1))
            y = p*x
            b = -p-2*q*x+c*y
            assert y-p*x-q*x*x+c*x*y == 0
            assert abs(b-b0) <= eta*abs(b0)
            assert abs(c*x) <= eta and abs(y) <= delta
            assert length*min(abs(b0), abs(p)) <= delta
            count += 1
        # 独立计算两种删减情形的端点、导数和误差放大率。
        for i in (1, 2):
            x = sign*length
            y = delta*x**i
            values = [w-delta*t**i for t, w in ((0, 0), (x, y))]
            assert values == [0, 0]
            b_zero, b_ref, b_end = [((y-delta*(t+1)**i)-(y-delta*(t-1)**i))/2
                                    for t in (0, sign, x)]
            if i == 1:
                assert b_end == b_ref == b_zero
                assert length*min(abs(b_zero), abs(b_ref)) > delta
                assert abs(y)/delta == length
            else:
                assert b_zero == 0 and abs(b_end-b_ref) > eta*abs(b_ref)
                assert abs(y)/delta == length**2
    return count


def physical():
    """直接求物理多项式与剪切归一化后的值和两端导数。"""
    rng = Random(2017)
    count = 0
    for _ in range(450):
        a, b, c, d, z, u, v, slope = [Q(rng.randint(-20, 20), 7) for _ in range(8)]
        g, h = [Q(rng.randint(1, 15), rng.randint(1, 12)) for _ in range(2)]
        r, s = u-c*z, v-d*z
        x, y = (r-a)/g, (s-b-slope*(r-a))/h

        def value(i, j):
            return i**2+j**3+c*i*j+d**2*j+j

        def pp(i, j):
            return 2*i+c*j, 3*j*j+c*i+d*d+1

        base = pp(a, b)[1]
        if not base or not pp(r, s)[1]:
            continue

        def normalized(t, w):
            return value(a+g*t, b+g*slope*t+h*w)/(h*base)

        assert normalized(x, y) == value(u-c*z, v-d*z)/(h*base)
        for i, j, t, w in ((a, b, 0, 0), (r, s, x, y)):
            p1, p2 = pp(i, j)
            rho = -p1/p2
            # 对三次式用四点中心差分，线性系数精确恢复。
            def diff(fun):
                return (fun(-2)-8*fun(-1)+8*fun(1)-fun(2))/12

            assert diff(lambda k: normalized(t+k, w)) == g*(slope-rho)*p2/(h*base)
            assert diff(lambda k: normalized(t, w+k)) == p2/base
            count += 1
        da, db, dc, dd = [Q(rng.randint(-15, 15), 9) for _ in range(4)]
        shifted = (v-(b+db)-(d+dd)*z-slope*(u-(a+da)-(c+dc)*z))/h
        assert (y-shifted)*h == db+dd*z-slope*(da+dc*z)
    return count


def main():
    if not __debug__:
        raise RuntimeError("请保留断言。")
    print("相对区间的两层包含关系", nested())
    n, zero = widths()
    print("曲线投影宽度", n, "其中精确零宽度", zero)
    print("仿射单形与线性基替换", simplex())
    print("两个半区间的系数恢复", derivatives())
    print("长距离平移", translations(), "并核对直线和抛物线的位移增长。")
    print("物理坐标的端点和偏导数", physical())
    print("相对邻域、平移与斜率的有限核验通过。")


if __name__ == "__main__":
    main()
