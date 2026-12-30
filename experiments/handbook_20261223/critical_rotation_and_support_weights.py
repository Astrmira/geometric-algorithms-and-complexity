"""仅以整数外舍入和分数核验三列前缀的临界方程、权重和递推。

这个脚本不用浮点优化器。输入只包含旧高斯常数的包围区间和待核验的近似中心。
"""
from fractions import Fraction
from decimal import Decimal, localcontext
from functools import lru_cache

SCALE = 10**66
NVAR = 22


def ceil_div(a, b):
    return -((-a) // b)


def decimal_string(integer, digits=28):
    with localcontext() as ctx:
        ctx.prec = digits
        return str(Decimal(integer) / Decimal(SCALE))


class Interval:
    __slots__ = ("lo", "hi")

    def __init__(self, a, b=None):
        if b is None:
            value = Fraction(a) * SCALE
            self.lo = value.numerator // value.denominator
            self.hi = ceil_div(value.numerator, value.denominator)
        else:
            assert isinstance(a, int) and isinstance(b, int) and a <= b
            self.lo, self.hi = a, b

    def __repr__(self):
        return "[" + decimal_string(self.lo) + ", " + decimal_string(self.hi) + "]"

    def __neg__(self):
        return Interval(-self.hi, -self.lo)

    def __add__(self, b):
        if isinstance(b, Jet):
            return NotImplemented
        b = number(b)
        return Interval(self.lo + b.lo, self.hi + b.hi)

    __radd__ = __add__

    def __sub__(self, b):
        return self + (-b)

    def __rsub__(self, b):
        return (-self) + b

    def __mul__(self, b):
        if isinstance(b, Jet):
            return NotImplemented
        b = number(b)
        products = (self.lo * b.lo, self.lo * b.hi, self.hi * b.lo, self.hi * b.hi)
        return Interval(min(products) // SCALE, ceil_div(max(products), SCALE))

    __rmul__ = __mul__

    def inv(self):
        assert self.lo * self.hi > 0
        return Interval(SCALE**2 // self.hi, ceil_div(SCALE**2, self.lo))

    def __truediv__(self, b):
        if isinstance(b, Jet):
            return NotImplemented
        return self * number(b).inv()

    def __rtruediv__(self, b):
        return self.inv() * b

    def mag(self):
        return Interval(max(abs(self.lo), abs(self.hi)), max(abs(self.lo), abs(self.hi)))

    def inside(self, lower, upper):
        assert number(lower).hi < self.lo <= self.hi < number(upper).lo, (self, lower, upper)

    def positive(self):
        assert self.lo > 0, self

    def negative(self):
        assert self.hi < 0, self


def number(x):
    return x if isinstance(x, Interval) else Interval(x)


def enclosed(a, b):
    return Interval(number(a).lo, number(b).hi)


ZERO, ONE = number(0), number(1)


class Jet:
    """一阶区间自动微分，求导时其他外部参数视为常数。"""
    __slots__ = ("v", "d")

    def __init__(self, value, grad):
        self.v, self.d = value, grad

    def __neg__(self):
        return Jet(-self.v, [-x for x in self.d])

    def __add__(self, b):
        if isinstance(b, Jet):
            return Jet(self.v + b.v, [x+y for x, y in zip(self.d, b.d)])
        return Jet(self.v + b, self.d)

    __radd__ = __add__

    def __sub__(self, b):
        return self + (-b)

    def __rsub__(self, b):
        return (-self) + b

    def __mul__(self, b):
        if isinstance(b, Jet):
            return Jet(self.v * b.v, [x*b.v + y*self.v for x, y in zip(self.d, b.d)])
        return Jet(self.v * b, [x*b for x in self.d])

    __rmul__ = __mul__

    def inv(self):
        a = self.v.inv()
        return Jet(a, [-x * a * a for x in self.d])

    def __truediv__(self, b):
        if isinstance(b, Jet):
            return self * b.inv()
        return self * number(b).inv()

    def __rtruediv__(self, b):
        return self.inv() * b


def reduced_log(x):
    """区间 [1,2] 上用双曲反正切的正项级数，另加截断尾和的严格上界。"""
    b = (x - ONE)/(x + ONE)
    assert b.lo >= 0 and b.hi < SCALE // 2
    y = b
    t = ZERO
    for j in range(78):
        t += 2*y/(2*j+1)
        y = y*b*b
    tail = 2*y/157/(1-b*b)
    return Interval(t.lo, t.hi+tail.hi)


LOG2 = reduced_log(number(2))


@lru_cache(maxsize=None)
def point_log(a):
    assert a > 0
    n, d, shift = a, SCALE, 0
    while n < d:
        n *= 2
        shift -= 1
    while n >= 2*d:
        d *= 2
        shift += 1
    return reduced_log(number(Fraction(n, d))) + shift*LOG2


def log(x):
    if isinstance(x, Jet):
        return Jet(log(x.v), [d/x.v for d in x.d])
    x = number(x)
    return Interval(point_log(x.lo).lo, point_log(x.hi).hi)


def inverse_midpoint(rows):
    """对区间矩阵的有理中点作精确的消元，最后才转为有向舍入的区间。"""
    n = len(rows)
    t = [[Fraction(x.lo+x.hi, 2*SCALE) for x in row] +
         [Fraction(i == j) for j in range(n)] for i, row in enumerate(rows)]
    for j in range(n):
        h = next(i for i in range(j, n) if t[i][j])
        t[j], t[h] = t[h], t[j]
        v = t[j][j]
        t[j] = [a/v for a in t[j]]
        for i in range(n):
            if i != j and t[i][j]:
                s = t[i][j]
                t[i] = [a-s*b for a, b in zip(t[i], t[j])]
    return [[number(z) for z in row[n:]] for row in t]


def dot(a, b):
    assert len(a) == len(b)
    return sum((x*y for x, y in zip(a, b)), ZERO)


def mm(a, b):
    return [[dot(row, col) for col in zip(*b)] for row in a]


def mv(a, v):
    return [dot(row, v) for row in a]


def vm(v, a):
    return [dot(v, col) for col in zip(*a)]


def root_data(beta):
    """先包住旧的高斯参数。三次项相消，第一导数直接用区间定号。"""
    r = 1-beta/3
    k = 5*beta/6-1
    c = 1-k

    def polynomial(t):
        return t*(2*r-1+t)*(5*r-t)-(1-t)*(2*k-t)*(3*r-t)

    t = enclosed("0.5414", "0.5415")
    tjet = Jet(t, [ONE])
    polynomial(tjet).d[0].positive()
    left, right = t.lo, t.hi
    for _ in range(110):
        mid = (left+right)//2
        f = polynomial(Interval(mid, mid))
        if f.lo > 0:
            right = mid
        elif f.hi < 0:
            left = mid
        else:
            break
    polynomial(Interval(left, left)).negative()
    polynomial(Interval(right, right)).positive()
    t = Interval(left, right)
    d = (2*r-1+t)/(beta-1)
    q = 2*r/(5*r-t)
    a = 1-(1-d)*q
    rho = (1-c*a)/(1+2*c*a)
    w = (1-rho)*(1-rho)/3
    alpha = (1-d)/3
    nu = beta*(1-d)*a/((1+2*c*a)*q)
    f = 3*(1+2*rho)
    u = nu+f*alpha*alpha
    y = 1+u-2*f*alpha/3
    h, p = log(nu)/2-log(w)/4, log(u)/2-log(w)/4
    v = 2*p/3-log(y)/2
    return rho, w, p, h, v, beta*(h+v)-2*p+log(f*w)/2

CENTER = """
2.282123587965459891599930815 4.746982709295425523210418626 1.469584307448853123526069295
0.353835914049150063667746097 0.1227577518450543372656674885 0.001096617449309206223260675561 0.37327901399000174610394725
2.282205608038241899215674855 4.758687344965962821057895837 1.482088383322086722482599718
0.3532445734943327951193960399 0.1238360994418553086749308126 0.003104471834412161361779469633 0.37102273688525233106907458
2.282175295314931511086770228 4.758637821180429014933389779 1.482076238516791204121055549
0.3532487122504772463142528736 0.1238317867673756462977327187 0.003105295698391570034194537185 0.3710212023050467161085095392
0.00298206664632378962451503991223
"""


def parameters(xs, rho, w):
    """逐相位计算余量以及消掉后的支撑权重。"""
    tau = xs[0:21:7]
    product = tau[0]*tau[1]*tau[2]
    phases = []
    eqs = []
    for l in range(3):
        growth, kap, t, b0, b1, b2, v = xs[7*l:7*l+7]
        eta = xs[21] if l == 0 else ZERO
        a = [b0, b1, b2]
        mu = [rho*sum(a)+(1-rho)*ai for ai in a]
        u = v+dot(a, mu)
        y = [1+u-2*z for z in mu]
        costs = [log(z)/2 for z in y]
        p, h = log(u)/2-log(w)/4, log(v)/2-log(w)/4
        d = [z/(1-1/product) for z in (ONE, 1/tau[l-1], growth/product)]
        total = sum(d)
        weights = [yy*(ai/v+(4*eta if j == 0 else 0)) for j, (yy, ai) in enumerate(zip(y, a))]
        minus = u*((1-sum(a))/v+2*eta)
        coeff = [1+minus-ww for ww in weights]
        eqs.append(total-kap*p)
        eqs.extend(total-x-t-kap*yj for x, yj in zip(d, costs))
        eqs.extend((t+kap*h-growth, sum(weights)-1, h-minus*p-dot(weights, costs)))
        if l == 0:
            eqs.append(3*u-4*mu[0])
        phases.append((minus, weights, coeff, d, h, p, 3*u-4*mu[l], 8*eta*y[0]))
    return eqs, phases


def verify_root(rho, w):
    x = list(map(number, CENTER.split()))
    assert len(x) == NVAR
    radius = number("1e-15")
    box = [Interval(z.lo-radius.hi, z.hi+radius.hi) for z in x]
    jets = [Jet(z, [ONE if i == j else ZERO for j in range(NVAR)]) for i, z in enumerate(box)]
    jacobian = [f.d for f in parameters(jets, rho, w)[0]]
    inverse = inverse_midpoint(jacobian)
    err = mv(inverse, parameters(x, rho, w)[0])
    contraction = mm(inverse, jacobian)
    norm = max(sum((e-int(i == j)).mag().hi for j, e in enumerate(row))
               for i, row in enumerate(contraction))
    displacement = max(e.mag().hi for e in err)
    print("中心位移上界", decimal_string(displacement), "导数无穷范数上界", decimal_string(norm))
    assert norm * 50_000_000_000 < SCALE
    assert displacement * 200_000_000_000_000_000 < SCALE
    assert displacement * 2 < radius.lo
    return box


def verify_schedule(box, beta, rho, w, p_star):
    product = box[0]*box[7]*box[14]
    rate = enclosed("2.282168163521657", "2.282168163521661")
    lo, hi = Interval(rate.lo, rate.lo), Interval(rate.hi, rate.hi)
    (product-lo*lo*lo).positive()
    (hi*hi*hi-product).positive()
    r = 1-beta/3
    entropy = -r*log(r)-(1-r)*log(1-r)
    xi = 1+13*beta/12+3*entropy/log(product)
    print("平均增长倍数", rate, "三重对数指数", xi)
    xi.inside("3.888865079179699", "3.888865079179702")
    phases = parameters(box, rho, w)[1]
    matrices = []
    box[21].positive()
    for l, (minus, wj, row, d, h, p, gap, extra) in enumerate(phases):
        print("相位", l, "负号权", minus, "正号权", wj, "平方权", extra)
        print("递推系数", row)
        minus.inside("0.78", "0.79")
        for z in wj:
            z.inside("0.003", "0.70")
        (wj[0]-extra).positive()
        (1-minus-extra).positive()
        if l != 0:
            gap.inside("0.4", "0.7")
        else:
            extra.inside("0.01", "0.02")
        for z, (a, b) in zip(row, (("1.09", "1.11"), ("1.47", "1.49"), ("1.77", "1.79"))):
            z.inside(a, b)
        h.inside("0.16", "0.18")
        p.inside("0.37", "0.38")
        ta, kap, t, _, _, _, v = box[7*l:7*l+7]
        ta.inside("2.28", "2.29")
        kap.inside("4.74", "4.77")
        t.inside("1.46", "1.49")
        v.inside("0.37", "0.38")
        (ta*box[(l+1)%3*7+1]/kap).inside("1.4", "3")
        matrices.append([[row[0], row[1], 1+row[2]], [ONE, ZERO, ZERO], [ZERO, ONE, ZERO]])
    end = number("0.16")*(1-1/product)
    (box[1]*end).inside("0.69", "0.70")
    (box[0]*end).inside("0.33", "0.34")
    for j, z in enumerate(phases[0][3]):
        (p_star/3-z*end).inside("0.24" if j == 2 else "0.10", "0.25")

    # 先用第二、三列解归一化的左特征向量，第一列由正的右特征向量保证。
    a = mm(matrices[2], mm(matrices[1], matrices[0]))
    b, c = product-a[1][1], -a[2][1]
    d, e = -a[1][2], product-a[2][2]
    det = b*e-c*d
    det.positive()
    p0 = [ONE, (e*a[0][1]-c*a[0][2])/det, (b*a[0][2]-d*a[0][1])/det]
    p2 = [x/rate for x in vm(p0, matrices[2])]
    p1 = [x/rate for x in vm(p2, matrices[1])]
    pot = [p0, p1, p2]
    for l, phase in enumerate(phases):
        print("相位", l, "线性势的系数", pot[l])
        for z in pot[l]:
            z.inside("0.999", "1.23")
        for j in (0, 1):
            order = [j] + [x for x in range(3) if x != j]
            nxt = order.index(l)
            mat = [[number(int(x == y)) for y in range(3)] for x in order]
            mat[0] = [x+y for x, y in zip(mat[0], phase[2])]
            diff = [x-rate*y for x, y in zip(vm(pot[nxt], mat), pot[l])]
            upper = ("-0.17", "0", "0.23") if j == 0 else ("0.0001", "-0.216", "0.222")
            for z, t in zip(diff, upper):
                (z-number(t)).negative()
            print("重新选择的列", j, "势函数之差的系数", diff)
    # 宽松的有理数逐项复核统一损失。
    ratio = Fraction(1005, 1000)
    loss = Fraction(1, 10000)
    lead = Fraction(109, 100)
    cap = Fraction(123, 100)
    rate_hi, rate_lo = Fraction(229, 100), Fraction(228, 100)
    assert (Fraction(17, 100)-Fraction(23, 100)/2/lead)*ratio > (ratio-1+loss)*rate_hi*cap*(1+1/lead)
    assert Fraction(61, 10000) < ((1-loss)*ratio-1)*rate_lo*Fraction(999, 1000)
    assert Fraction(216, 1000)-Fraction(222, 1000)/lead-Fraction(54, 100000) > loss*rate_hi*cap*Fraction(74, 10)
    print("三种转移的定量严格损失核验通过")


def main():
    left = number("1.94007526274942999305")
    right = number("1.94007526274942999306")
    root_data(left)[-1].negative()
    root_data(right)[-1].positive()
    beta = enclosed(left, right)
    rho, w, p_star, h_star, v_star, _ = root_data(beta)
    print("高斯相关系数", rho, "体积参数", w)
    p_star.inside("0.81", "0.83")
    h_star.inside("0.65", "0.67")
    v_star.inside("0.39", "0.40")
    box = verify_root(rho, w)
    verify_schedule(box, beta, rho, w, p_star)


if __name__ == "__main__":
    main()
