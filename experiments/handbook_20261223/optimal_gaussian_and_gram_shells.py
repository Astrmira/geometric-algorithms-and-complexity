"""用向外取整的有理区间验证高斯极值、平移速率和秩一冲突的严格间隔。"""
from fractions import Fraction as Q
from math import ceil, floor, gcd
from itertools import product

UNIT = 10**36


class Box:
    def __init__(self, low, high=None):
        left = Q(low)
        right = left if high is None else Q(high)
        assert left <= right
        self.l = Q(floor(left * UNIT), UNIT)
        self.h = Q(ceil(right * UNIT), UNIT)

    def __add__(self, other):
        y = interval(other)
        return Box(self.l + y.l, self.h + y.h)

    __radd__ = __add__

    def __neg__(self):
        return Box(-self.h, -self.l)

    def __sub__(self, other):
        return self + (-interval(other))

    def __rsub__(self, other):
        return interval(other) - self

    def __mul__(self, other):
        y = interval(other)
        v = (self.l * y.l, self.l * y.h, self.h * y.l, self.h * y.h)
        return Box(min(v), max(v))

    __rmul__ = __mul__

    def __truediv__(self, other):
        y = interval(other)
        assert y.l > 0
        return self * Box(1 / y.h, 1 / y.l)

    def __rtruediv__(self, other):
        return interval(other) / self

    def square(self):
        return self * self


def interval(x):
    return x if isinstance(x, Box) else Box(x)


def log_small(q):
    """在一到二之间计算自然对数的上下界。"""
    assert 1 <= q <= 2
    t = Box((q - 1) / (q + 1))
    power = t
    s = Box(0)
    for k in range(40):
        s += 2 * power / (2 * k + 1)
        power *= t.square()
    return s + Box(0, (2 * power / (81 * (1 - t.square()))).h)


LN2 = log_small(Q(2))


def log_point(q):
    assert q > 0
    k = 0
    while q < 1:
        q *= 2
        k -= 1
    while q >= 2:
        q /= 2
        k += 1
    return log_small(q) + k * LN2


def log(x):
    y = interval(x)
    return Box(log_point(y.l).l, log_point(y.h).h)


def equation(beta, t):
    r = 1 - beta / 3
    k = 5 * beta / 6 - 1
    return t * (2 * r - 1 + t) * (5 * r - t) - (1 - t) * (2 * k - t) * (3 * r - t)


def parameters(beta, t):
    l = beta / 3
    r = 1 - l
    k = 5 * beta / 6 - 1
    c = 1 - k
    d = (2 * r - 1 + t) / (beta - 1)
    q = 2 * r / (5 * r - t)
    T = 1 - (1 - d) * q
    rho = (1 - c * T) / (1 + 2 * c * T)
    a = (1 - d) / 3
    z = beta * (1 - d) * T / ((1 + 2 * c * T) * q)
    return l, r, k, c, d, q, T, rho, a, z


def objective(beta, t):
    l, r, k, c, d, q, T, rho, a, z = parameters(beta, t)
    base = 2 * c * log(c) + beta * log(beta) - 3 * r * log(r) - 3 * l * log(l) - 2 * r * log(2 * r)
    val = base + 2 * r * log(d) + k * log((1 - d).square() * q / 3)
    return val + 3 * r * log(1 - q) + 3 * (l - k) * log(q) - log(T)


def bracket(beta):
    """对权参数的二次方程作精确二分，最后再取区间。"""
    lo, hi = Q("0.5414"), Q("0.5415")
    for _ in range(95):
        mid = (lo + hi) / 2
        if equation(beta, mid) < 0:
            lo = mid
        else:
            hi = mid
    assert equation(beta, lo) <= 0 <= equation(beta, hi)
    return Box(lo, hi)


def global_checks():
    beta = Box("1.94007", "1.94008")
    t = Box("0.5414", "0.5415")
    assert equation(beta, Box(t.l)).h < 0 < equation(beta, Box(t.h)).l
    derivative = -(5 * beta.square() - 24 * beta + 2 * (15 * beta - 18) * t) / 9
    assert derivative.l > 1
    l, r, k, c, d, q, T, rho, alpha, z = parameters(beta, t)
    assert 0 < d.l <= d.h < 1 and 0 < q.l <= q.h < 1
    e, a, b = l - k, r - t / 2, t / 2
    assert min(a.l, b.l, e.l, (2 * k - t).l, (2 * r - 1 + t).l) > 0
    # 多项式 k B C (B+C) - 4x (a k-b e)^2 的低三项正定。
    coef = [Box(0) for _ in range(4)]
    for i, j, h in product((0, 1), repeat=3):
        coef[i + j + h] += k * (a, b)[i] * (e, k)[j] * (a + e, b + k)[h]
    coef[1] -= 4 * (a * k - b * e).square()
    assert min(coef[i].l for i in (0, 2, 3)) > 0
    assert (coef[1].square() - 4 * coef[0] * coef[2]).h < -Q(1, 100000)
    end = -k * LN2 + b * log(r * (a + e) / a) + k * log(l * (a + e) / e)
    assert end.h < -Q(7, 100)
    print("全参数区间核验通过，权方程严格递增，导数判别式为负，端点导数小于负百分之七。")


def rates(beta, t):
    l, r, k, c, d, q, T, rho, alpha, z = parameters(beta, t)
    f = 3 * (1 + 2 * rho)
    w = (1 - rho).square() / 3
    u = z + f * alpha.square()
    y = 1 + u - 2 * f * alpha / 3
    h = log(z) / 2 - log(w) / 4
    p = log(u) / 2 - log(w) / 4
    v = 2 * p / 3 - log(y) / 2
    rate = h + v
    cost = 2 * p - log(f * w) / 2
    check = rate * beta - cost - objective(beta, t) / 2
    assert check.l <= 0 <= check.h
    assert Q(54, 100) < rho.l <= rho.h < Q(55, 100)
    assert h.l > Q(65, 100) and p.l > Q(81, 100) and v.l > Q(39, 100)
    assert Q(105, 100) < rate.l <= rate.h < Q(106, 100)
    print("条件平移、负号移后与自由平移的自然对数速率分别超过 0.65、0.81、0.39，总速率在 1.05 与 1.06 之间。")


def root_checks():
    lo = Q("1.94007526274942999305")
    hi = Q("1.94007526274942999306")
    t0, t1 = bracket(lo), bracket(hi)
    assert objective(Box(lo), t0).h < 0 < objective(Box(hi), t1).l
    print("高斯临界指数严格介于 1.94007526274942999305 和 1.94007526274942999306。")
    rates(Box("1.94007", "1.94008"), Box("0.5414", "0.5415"))


def rank_checks():
    """核对本原方向的投影系数和小尺寸下线性抽取的两种碰撞概率。"""
    pairs = 0
    for a, b in product(range(-32, 33), repeat=2):
        if gcd(a, b) != 1:
            continue
        v = (a, b, -a - b)
        m = sum(x * x for x in v)
        assert m >= 2 and 3 < m**2
        # 约去一减相关系数后，方向上的二次型等于 m。
        for rho in (Q(54, 100), Q(55, 100)):
            val = sum(x * y * (1 if i == j else rho)
                      for i, x in enumerate(v) for j, y in enumerate(v))
            assert val == (1 - rho) * m
        pairs += 1
    counts = [0, 0, 0]
    rows = list(product(range(5), repeat=2))
    for x, y in product(rows, repeat=2):
        rank = 2 if (x[0] * y[1] - x[1] * y[0]) % 5 else int(any(x) or any(y))
        collisions = sum(all((i * z[0] + j * z[1]) % 5 == 0 for z in (x, y)) for i, j in rows)
        assert collisions == 5 ** (2 - rank)
        counts[rank] += 1
    assert pairs == 2592 and counts == [1, 144, 480]
    print(f"本原方向投影通过 {pairs} 组，模五的零秩、秩一及秩二碰撞核验数为 {counts}。")


if __name__ == "__main__":
    global_checks()
    root_checks()
    rank_checks()
