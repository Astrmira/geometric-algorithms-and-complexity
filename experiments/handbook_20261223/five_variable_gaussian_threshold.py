"""四列五变量高斯临界值。用定点整数盒、Bernstein 系数及分数对数夹逼。"""
from fractions import Fraction as Q
from functools import lru_cache
from itertools import product
from math import isqrt, lcm, prod

BETA = (Q("1.96514165485732755198"), Q("1.96514165485732755199"))
D_RANGE = tuple(3/b-1 for b in reversed(BETA))
S = 100*2**44
M = 2**16
D = 34511
A = M-D-1
E = 2*D-M
assert Q(D, M) < D_RANGE[0] < D_RANGE[1] < Q(D+1, M)


def up(x, y):
    """商向上取整，分母为正。"""
    assert y > 0
    return -(-x//y)


def mul(*xs):
    """非负数相乘，仅在末步向上取整。"""
    return up(prod(xs), S**(len(xs)-1))


def root(x):
    return isqrt(S*x-1)+1 if x else 0


@lru_cache(maxsize=180000)
def power(x, n, lower=False):
    """在零一之间计算 x 的 n/M 次幂，逐次平方根按指定方向取整。"""
    assert 0 <= x <= S and n >= 0
    v, k = S, M
    while n:
        while n >= k:
            v = v*x//S if lower else up(v*x, S)
            n -= k
        if n:
            x = isqrt(x*S) if lower else root(x)
            k //= 2
    return v


def constants():
    """K 的两个底数都不超过一，求分母下界时取较大指数。"""
    b = A*S//(M+D+1)
    c = 2*D*S//(M+D)
    den = power(b, A+1, True)*power(c, 2*(D+1), True)//S
    scale = up(S*S, den)
    limit = mul(up(M*S, M+D), power(up((D+1)*S, M+D+1), D))
    assert 1000*scale < 2574*S and 1000*limit < 375*S
    return scale, limit


K, FMAX = constants()


def clamp(lo, hi, x):
    return max(lo, min(hi, x))


@lru_cache(None)
def g(lo, hi, j):
    """在给定区间截取幂乘积的峰值点。"""
    x = clamp(lo, hi, S*(E+j*M)//(D+j*M))
    y = clamp(lo, hi, up(S*(E+2+j*M), D+1+j*M))
    value = mul(K, power(y, E+j*M), power(S-x, A))
    return min(S, value) if j == 1 else value


@lru_cache(None)
def speed(lo, hi):
    x = clamp(lo, hi, S*M//(3*M-D))
    y = clamp(lo, hi, up(S*M, 3*M-D-1))
    return mul(y, power(S-x, M+A))


def rho(u, p, point):
    return up(S*(S-u)*point, (S-u)*point+u*(S-p))


PARTS = (0, 3*S//5, 4*S//5, S)


@lru_cache(maxsize=65000)
def pair_bounds(c, C, z, Z):
    """计算正号对称均值的两种上界。"""
    L = min(up(3*S**3+max(x*x*(x-4*z) for x in (c, C)), 12*S*S), up(3*(S-z), 4))
    terms = []
    for v, t in zip(PARTS, PARTS[1:]):
        if c*z > S*t:
            continue
        h = power(C, 3*A)
        if v:
            if Z <= v:
                low = mul(C, C, C, power(up(S*Z, v), 3*D))
            else:
                low = up(C**3, S*power(S*v//Z, 3*(D+1), True))
            h = min(h, low)
        b = mul(up(3*S+h, 12), FMAX)
        upper = min(mul(root(mul(L, b)), root(power(Z, 3*D))), mul(b, power(t, D)))
        terms.append((t, upper))
    return L, tuple(terms)


def bound(box, mode):
    (u, U), (p, P), (c, C), (z, Z) = box
    w = S-u
    H = speed(u, U)
    R = rho(u, P, mul(C, Z))
    L, terms = pair_bounds(c, C, z, Z)
    if mode:
        # 端点比较必须保留未截断的三次式。
        assert c == C
        L = up(3*S**3+c*c*(c-4*z), 12*S*S)
    top = P if mode == 2 else max(3*S-3*z-p, P)
    first = mul(g(p, P, 1), power(mul(w, C), 2*M+A), power(Z, 2*D), power(R, D))
    second = mul(g(p, P, 0), top, top, H, power(C, M+A), power(Z, E), power(R, M+D))
    third = 10**6*S
    if c:
        third = up(L*power(Z, 2*D)*power(R, D), S*power(c, D+1, True))
    if mode == 0:
        alt = max(mul(x, power(rho(u, P, t), D)) for t, x in terms)
        third = min(third, alt)
    return first+second+mul(g(p, P, 0), 27*H, third)


def verify_boxes(mode):
    """三个区域依次为小均值、固定端点和等权时的第二个平方分支。"""
    K0 = 85*S//100
    cs = ((0, K0), (K0, K0), (S, S))[mode]
    full = ((0, S), (0, S), cs, (0, S))
    count = depth = 0
    todo = [(full, bound(full, mode), 0)]
    while todo:
        box, value, k = todo.pop()
        if value < S or (mode == 2 and 50*box[3][0] >= 49*S):
            count += 1
            depth = max(k, depth)
            continue
        assert k < 45, (box, value)
        best = None
        for j, (a, b) in enumerate(box):
            if a == b:
                continue
            assert not (a+b) % 2
            m = (a+b)//2
            cuts = [box[:j]+(t,)+box[j+1:] for t in ((a, m), (m, b))]
            options = [(v, bound(v, mode), k+1) for v in cuts]
            score = sum(t[1] for t in options)
            if best is None or score < best[0]:
                best = score, options
        todo.extend(best[1])
    print("上界区域", mode+1, "叶盒数", count, "最大深度", depth)


# 以下在三个变量上分别用三、二、二次的 Bernstein 系数。
CENTER = tuple(map(Q, ("0.239288791398937829", "0.174797364070869723", "0.418561896327817837")))
RADIUS = Q(1, 2000)
SECOND = (Q(1166, 10000), Q(616, 1000), Q(756, 1000))


def pieces(u, p, z):
    w, q = 1-u, 1-p
    t = 9-5*p-4*u*p
    n = p*w*z+u*(1-z)*t
    v = u*q+w*z
    dn = (-p*z+(1-z)*(t-4*u*p), w*z-u*(1-z)*(5+4*u), p*w-u*t)
    dv = (q-z, -u, w)
    return n, v, dn, dv


def gradients(u, p, z, d):
    n, v, dn, dv = pieces(u, p, z)
    return tuple(a*(x*v-(1+d)*y*n)+b*n*v for a, b, x, y in zip(
        (1-u, p*(1-p), z), (-2, 2*d-1-d*p, 3*d), dn, dv))


def lines(j):
    n = (4, 3, 3)[j]
    step = (9, 3, 1)[j]
    return tuple(tuple(k+i*step for i in range(n)) for k in range(36) if k//step % n == 0)


GROUPS = tuple(lines(j) for j in range(3))


def control(values):
    """由等距节点值精确恢复系数。"""
    for groups in GROUPS:
        for line in groups:
            if len(line) == 3:
                a, x, b = (values[i] for i in line)
                values[line[1]] = 2*x-(a+b)/2
            else:
                a, x, y, b = (values[i] for i in line)
                f, g = 27*x-8*a-b, 27*y-a-8*b
                values[line[1]] = (2*f-g)/18
                values[line[2]] = (2*g-f)/18
    scale = lcm(*(v.denominator for v in values))
    return [int(v*scale) for v in values]


def children(values, axis):
    """二分时省略同一个正分母。"""
    left, right = [0]*36, [0]*36
    for line in GROUPS[axis]:
        row = [values[i] for i in line]
        for first, last in zip(line, reversed(line)):
            left[first] = row[0] << (len(row)-1)
            right[last] = row[-1] << (len(row)-1)
            row = [x+y for x, y in zip(row, row[1:])]
    return left, right


def one_sign(a, b, box):
    """闭子盒的内部分界面也检查，零系数只允许在全局端面上。"""
    x, y = min(min(a), min(b)), max(max(a), max(b))
    if x < 0 < y:
        return False
    allowed = [range(int(s == 0), n-int(t == 1)) for (s, t), n in zip(box, (4, 3, 3))]
    for i, j, k in product(*allowed):
        index = 9*i+3*j+k
        if not a[index] or not b[index]:
            return False
    return True


def verify_stationary():
    """每次先看参数两端的同号性，再做三轴轮流二分。"""
    initial = []
    for d in D_RANGE:
        values = [gradients(Q(i, 3), Q(j, 2), Q(k, 2), d)
                  for i, j, k in product(range(4), range(3), range(3))]
        initial.extend(control(list(v)) for v in zip(*values))
    sid = Q(1, 200)
    small_box = tuple((int(S*(x-sid)), up((S*(x+sid)).numerator, (S*(x+sid)).denominator)) for x in SECOND)
    assert bound(small_box[:2]+((S, S),)+small_box[2:], 1) < S
    found = [0, 0, 0]
    depth = 0
    todo = [(initial, ((Q(0), Q(1)),)*3, 0)]
    while todo:
        co, box, k = todo.pop()
        depth = max(depth, k)
        if any(one_sign(co[i], co[i+3], box) for i in range(3)):
            found[0] += 1
            continue
        if all(x-RADIUS < a <= b < x+RADIUS for x, (a, b) in zip(CENTER, box)):
            found[1] += 1
            continue
        if all(x-sid < a <= b < x+sid for x, (a, b) in zip(SECOND, box)):
            found[2] += 1
            continue
        assert k < 60, box
        axis = k % 3
        a, b = box[axis]
        t = (a+b)/2
        split = zip(*(children(row, axis) for row in co))
        todo.extend((cs, box[:axis]+(s,)+box[axis+1:], k+1)
                    for cs, s in zip(split, ((a, t), (t, b))))
    assert min(found) > 0
    print("驻点排除盒、临界盒、严格小于一的副盒", *found, "最大深度", depth)


class Interval:
    """只对少数几个局部表达式使用精确分数区间。"""

    def __init__(self, a, b=None):
        self.lo = Q(a)
        self.hi = Q(a if b is None else b)
        assert self.lo <= self.hi

    def __add__(self, other):
        t = as_interval(other)
        return Interval(self.lo+t.lo, self.hi+t.hi)

    __radd__ = __add__

    def __neg__(self):
        return Interval(-self.hi, -self.lo)

    def __sub__(self, other):
        return self + (-other)

    def __rsub__(self, other):
        return other + (-self)

    def __mul__(self, other):
        t = as_interval(other)
        vals = [x*y for x in (self.lo, self.hi) for y in (t.lo, t.hi)]
        return Interval(min(vals), max(vals))

    __rmul__ = __mul__

    def inv(self):
        assert self.lo > 0
        return Interval(1/self.hi, 1/self.lo)

    def __truediv__(self, other):
        return self*as_interval(other).inv()

    def __rtruediv__(self, other):
        return self.inv()*other

    def maximum(self):
        return max(abs(self.lo), abs(self.hi))


def as_interval(x):
    return x if isinstance(x, Interval) else Interval(x)


def curvature():
    u, p, z = [Interval(c-RADIUS, c+RADIUS) for c in CENTER]
    d = Interval(*D_RANGE)
    w, q = 1-u, 1-p
    n, v, dn, dv = pieces(u, p, z)
    # 对 d 的偏导为此正数的自然对数。
    test = p*p*z*z*z*(1-d)*(1+d)/(4*d*d*q*v)
    assert 0 < test.lo and test.hi < Q(1, 10)
    a, b, c = -z-(1-z)*(5+8*u), -p-9+5*p+8*u*p, w+u*(5+4*u)
    d2n = ((-8*p*(1-z), a, b), (a, 0, c), (b, c, 0))
    d2v = ((0, -1, -1), (-1, 0, 0), (-1, 0, 0))
    diag = (-2/(w*w), -(2*d-1)/(p*p)-(1-d)/(q*q), -3*d/(z*z))
    for i in range(3):
        row = []
        for j in range(3):
            h = d2n[i][j]/n-dn[i]*dn[j]/(n*n)
            h -= (1+d)*(d2v[i][j]/v-dv[i]*dv[j]/(v*v))
            row.append(h)
        assert (diag[i]+row[i]).hi+sum(t.maximum() for j, t in enumerate(row) if j != i) < -1


def log_box(x):
    """逐项累加双曲反正切的前一百项，并以几何级数控制尾项。"""
    if x > 1:
        return -log_box(1/x)
    assert x > 0
    y = (1-x)/(1+x)
    scale = 10**37
    t, w = y, y*y
    value = 0
    for j in range(100):
        value += 2*scale*t.numerator//((2*j+1)*t.denominator)
        t *= w
    tail = 2*t/(201*(1-w))
    return Interval(Q(-value-100, scale)-tail, Q(-value, scale))


def endpoints():
    u, p, z = CENTER
    n, v, dn, dv = pieces(u, p, z)
    for i, beta in enumerate(BETA):
        d = 3/beta-1
        a, e = 1-d, 2*d-1
        L = e*log_box(p)+a*log_box(1-p)-a*log_box(a/(1+d))-2*d*log_box(2*d/(1+d))
        L += 2*log_box(1-u)+3*d*log_box(z)+log_box(n)-(1+d)*log_box(v)
        if i == 0:
            assert L.hi < -Q(1, 10**20)
        else:
            assert L.lo > Q(1, 10**20)
    d = Interval(*D_RANGE)
    vec = gradients(u, p, z, d)
    for val, factor in zip(vec, (1-u, p*(1-p), z)):
        assert (val/(factor*n*v)).maximum() < Q(1, 10**15)
    print("对数目标在临界盒内的二阶导数矩阵严格小于负单位矩阵，两个有理端点一负一正")


if __name__ == "__main__":
    for mode in range(3):
        verify_boxes(mode)
    verify_stationary()
    curvature()
    endpoints()
