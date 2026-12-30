"""复算跨截止步的隐根、二阶行列式与变长方向组给出的每一阶。"""
from itertools import product


def plus(*series):
    z = {}
    for a in series:
        for j, x in a.items():
            z[j] = z.get(j, 0) + x
    return {j: x for j, x in z.items() if x}


def mul(a, b, limit):
    z = {}
    for j, x in a.items():
        for k, y in b.items():
            if j+k <= limit:
                z[j+k] = z.get(j+k, 0)+x*y
    return {j: x for j, x in z.items() if x}


def scale(a, c):
    return {j: c*x for j, x in a.items() if c*x}


def quotient(num, den, limit):
    """本例分母的首系数为一，按幂递增作整数除法。"""
    pos = min(den)
    assert den[pos] == 1
    rem = dict(num)
    out = {}
    while rem:
        j = min(rem)
        assert j >= pos
        if j-pos > limit:
            break
        out[j-pos] = rem[j]
        rem = plus(rem, mul({j-pos: -rem[j]}, den, limit+pos))
    return out


def check_order(h, g):
    levels, speeds, dets = set(), set(), set()
    for l, i, j, k in product(range(g), range(h), range(h), range(h)):
        speed = l
        bend = 2*h+h*(i+1)+h*h*j+h**3*k-l
        limit = bend+speed+2*h

        def coordinates(t):
            low = {m: 11+m+(m == l)*t for m in range(g)}
            y = {h*(m+1): 7+2*m+(m == i)*t for m in range(h)}
            b = {2*h+h*h*m: 4+3*m+(m == j)*t for m in range(h)}
            c = {h**3*m: 16+m+(m == k)*t for m in range(h)}
            return plus(low, mul(b, c, limit)), y

        x0, y0 = coordinates(0)
        x1, y1 = coordinates(1)
        xm, ym = coordinates(-1)
        dx2 = plus(x1, scale(xm, -1))
        assert all(v % 2 == 0 for v in dx2.values())
        dx = {r: v//2 for r, v in dx2.items()}
        dy = plus(y1, scale(y0, -1))
        ddx = plus(x1, xm, scale(x0, -2))
        ddy = plus(y1, ym, scale(y0, -2))
        det = plus(mul(dx, ddy, limit), scale(mul(dy, ddx, limit), -1))
        assert min(dx) == speed
        assert det == {bend+speed: -2}
        slope = quotient(dy, dx, limit)
        for arg in (-3, 1, 4):
            x, y = coordinates(arg)
            residual = plus(y, scale(y0, -1), scale(mul(slope, plus(x, scale(x0, -1)), limit), -1))
            assert min(residual) == bend and residual[bend] == -arg**2
        levels.add(bend)
        speeds.add(speed)
        dets.add(min(det))
    assert (len(levels), len(speeds), len(dets)) == (g*h**3, g, h**3)
    return len(levels)


def check_root():
    """用重根方程在已知标量处的偏导，同时读出两列和尾项。"""
    n = 0
    for u, v, c1, c2, c3, e in product(range(1, 5), range(5), (1, 4),
                                       (-2, 3), (2, 7), (1, 2, 3)):
        values = (u*u, v+u, v*v+9)
        w = sum(z*c for z, c in zip(values, (c1, c2, c3)))
        y = w+11
        # 方程为 (W-w)^e(W-y)，取 e-1 阶偏导后，只保留一阶项。
        def derivative(x):
            # 二重指标依次为 W-w 与指定参数增量的次数。
            f = {(1, 0): 1, (0, 0): w-y}
            for _ in range(e):
                result = {}
                for (j, k), v0 in f.items():
                    for jj, kk, z0 in ((j+1, k, v0), (j, k+1, -x*v0)):
                        result[jj, kk] = result.get((jj, kk), 0) + z0
                f = result
            for _ in range(e-1):
                f = {(j-1, k): j*z0 for (j, k), z0 in f.items() if j}
            assert f.get((0, 0), 0) == 0
            return f[1, 0], f.get((0, 1), 0)
        for x in values:
            den, dc = derivative(x)
            assert den and -dc == x*den
        n += 1
    return n


if __name__ == "__main__":
    cases = [check_order(h, g) for h in range(1, 6) for g in range(1, h+1)]
    print("隐根读数、面积阶数与首次偏离的整数复算通过。")
    print("隐根情形", check_root(), "组，方向组", len(cases),
          "批，各批的相异层数相加为", sum(cases), "。")
