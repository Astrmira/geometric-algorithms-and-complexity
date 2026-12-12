"""用有限词与有理运算检查私弦、跨组二次式、三平面交点与整窗排除。"""

from fractions import Fraction as Q
from itertools import combinations
from math import isqrt


def extensions(word, limit):
    """只按首次出现顺序给名字编号，去掉相邻重复与五项交替。"""
    yield word
    if len(word) >= limit:
        return
    for new in range(min(5, max(word, default=-1) + 2)):
        if word and word[-1] == new:
            continue
        for old in set(word) - {new}:
            current = new
            changes = 0
            for item in reversed(word):
                if item in (old, new) and item != current:
                    current = item
                    changes += 1
            if changes >= 4:
                break
        else:
            yield from extensions(word + (new,), limit)


def cross(a, b):
    u, v = sorted((a, b))
    return u[0] < v[0] < u[1] < v[1]


def check_projections():
    words = equal = crossed = pairs = 0
    for word in extensions((), 12):
        first = {x: word.index(x) for x in set(word)}
        last = {x: len(word) - 1 - word[::-1].index(x) for x in first}
        marks = sorted(set(first.values()) | set(last.values()))
        prev = {}
        gaps = {}
        for q, name in enumerate(word):
            if name in prev:
                p = prev[name]
                indices = [m for m in marks if p < m < q]
                assert indices
                gaps[p, q] = (indices[0], indices[-1])
            prev[name] = q
        assert len(set(gaps.values())) == len(gaps)
        for g, h in combinations(gaps, 2):
            pairs += 1
            if gaps[g] == gaps[h]:
                equal += 1
                raise AssertionError("私弦投影重复")
            if cross(gaps[g], gaps[h]):
                crossed += 1
                assert cross(g, h)
            if cross(g, h):
                (p, q), (a, b) = sorted((g, h))
                assert p < first[word[a]] <= a < q <= last[word[p]] < b
        words += 1
    assert equal == 0 and crossed > 0
    return words, pairs, equal, crossed


def root_interval(q, bits):
    """以整数平方根构造闭区间。"""
    factor = 1 << bits
    h = isqrt((q.numerator * factor**2) // q.denominator)
    a, b = Q(h, factor), Q(h + 1, factor)
    assert 0 <= a and a * a <= q <= b * b
    return a, b


def check_reversed_chain(k, ratio):
    """真实圆和共同纵中心参考，夹住每个上根后逐一核对所有列。"""
    x0, y0 = Q(3, 5), Q(4, 5)
    cubic = x0 / (2 * y0**5)
    theta = Q(1, 32)
    base = Q(1, ratio ** (2 * k + 2))
    omega = 1 / (base * cubic)
    eps = base**2
    s = [base / ratio**(2 * (k - i)) for i in range(k)]
    q = [2 * base * ratio**(2 * (k - 1 - i)) for i in range(k)]
    a = [Q(0)]
    for i in range(1, k):
        a.append(a[-1] + 3 * (s[i] - s[i - 1]) / (ratio * q[i]))
    kappa = 1 / (2 * y0**3)
    coeff = [(Q(1), Q(0), Q(0), Q(-1))]
    for y, t in zip(a, s):
        # 以局部横坐标为变量展开隐式式。
        g = 1 + eps * (1 + y + omega * kappa)
        h = 2 * x0 + eps * (-3 * t + omega * x0 / y0)
        d = x0**2 - 1 + eps * (2 * t**2 - omega * y0)
        coeff.append((g, h - 2 * g * x0, eps * omega, d - h * x0 + g * x0**2))
    bits = 12 * base.denominator.bit_length() + 64
    for i, (g, h, c, d) in enumerate(coeff):
        assert abs(g - 1) < Q(1, 1000) and d < 0 and g > 0
        if i:
            assert g - 1 - kappa * c == eps * (1 + a[i - 1])
            assert -(2 * (g - 1) * x0 + h - c * x0 / y0) == 3 * eps * s[i - 1]

    def surface(i, z):
        x = x0 + z
        g, h, c, d = coeff[i]
        m, n = root_interval(c * c - 4 * (g * x * x + h * x + d), bits)
        return (m - c) / 2, (n - c) / 2

    claims = {}

    def mark(z, owner):
        assert z not in claims
        claims[z] = owner

    for z in [-2 * s[0], -s[0], 0, base / 2, 3 * base / 5, 2 * base / 3]:
        mark(z, 0)
    for i, (t, endpoint) in enumerate(zip(s, q)):
        for z in (t / 4, 4 * t):
            mark(z, 0)
        for z in (11 * t / 10, 23 * t / 20, 6 * t / 5, 3 * t / 2, endpoint,
                  ratio * endpoint / 4, ratio * endpoint / 3, ratio * endpoint / 2):
            mark(z, i + 1)
        left = 6 * t / 5
        right = ratio * endpoint / 4
        assert endpoint - left < theta * (right - left)
        assert 4 * t < theta * base / 2
    for z, owner in claims.items():
        bounds = [surface(i, z) for i in range(k + 1)]
        others = max(hi for i, (_, hi) in enumerate(bounds) if i != owner)
        assert others < bounds[owner][0]
        height = (others + bounds[owner][0]) / 2
        x = x0 + z
        for i, (g, h, c, d) in enumerate(coeff):
            value = height**2 + g * x**2 + h * x + c * height + d
            assert value < 0 if i == owner else value > 0

    def at_target(v, z):
        # 目标圆上的隐式式含一个根号，在正纵坐标上两边平方比较。
        x = x0 + z
        g, h, c, d = coeff[v + 1]
        threshold = -((g - 1) * x**2 + h * x + d + 1) / c
        assert threshold > 0
        return 1 - x * x - threshold**2

    roots = []
    for i in range(k):
        low, high = 2 * base / 3, 2 * base
        assert at_target(i, low) > 0 > at_target(i, high)
        for _ in range(4 * (ratio**k).bit_length() + 12):
            mid = (low + high) / 2
            if at_target(i, mid) > 0:
                low = mid
            else:
                high = mid
        roots.append((low, high))
    tests = 0
    for w, l in combinations(range(k), 2):
        assert a[w] < a[l] and q[w] > q[l]
        assert roots[l][1] < roots[w][0]
        assert roots[w][1] - roots[l][0] < 20 * s[l]
        delta = 3 * eps * (s[l] - s[w])
        assert eps * (a[l] - a[w]) <= 2 * delta / q[l]
        for t in s:
            probe = 3 * t / 2
            # 纵中心相同，所以沿任意探针曲线的导数差都不含根式。
            g1, b1, _, _ = coeff[w + 1]
            g2, b2, _, _ = coeff[l + 1]
            slope = -(2 * (g2 - g1) * (x0 + probe) + b2 - b1)
            assert abs(slope - delta) <= 4 * delta * s[-1] / q[-1]
            tests += 1
    # 目标的保留窗覆盖所有参考的首探针，每个参考都要和全部真行比较。
    retained = sorted(z for t in s for z in (t / 4, 4 * t))
    radius = retained[-1] - retained[0]
    assert radius < theta * base / 2

    def gate(v, z, derivative=False):
        """在单位圆目标上读整窗二次式或导数，唯一根号用整数夹逼。"""
        g, h, c, d = coeff[v + 1]
        p = x0 + 3 * s[v] / 2
        x = x0 + z
        shift = x - p
        discr = c * c - 4 * (g * p**2 + h * p + d)
        slope = 2 * g * p + h
        bend = g + slope**2 / discr
        left, right = root_interval(discr, bits)
        charge = 100 * radius * (abs(p + h / (2 * g)) + radius)
        if derivative:
            part = 2 * (1 - g) * x - h - 2 * c * charge * shift
            num = c * (slope + 2 * bend * shift)
        else:
            part = (1 - g) * x**2 - h * x - 1 - d + c**2 / 2 - c * charge * shift**2
            num = -c * (discr / 2 - slope * shift - bend * shift**2)
        endpoints = (part + num / left, part + num / right)
        return min(endpoints), max(endpoints)

    for i, t in enumerate(s):
        probe = 3 * t / 2
        own = gate(i, probe)[0]
        assert own > 0 and all(own > gate(j, probe)[1] for j in range(k) if i != j)
        assert all(gate(i, z)[0] > 0 for z in (101 * t / 100, 199 * t / 100))
        for z in retained:
            assert gate(i, z)[1] < 0
            low, high = gate(i, z, derivative=True)
            assert low > 0 if z < probe else high < 0
    return len(claims), tests, k * len(retained)


def check_foreign_pair(before):
    """在同一逆序样本中增加一枚外来交错者，分别覆盖前、后两种左标。"""
    x0, y0 = Q(3, 5), Q(4, 5)
    ratio = 4096
    base = Q(1, ratio**6)
    eps = base**2
    cubic = x0 / (2 * y0**5)
    kappa = 1 / (2 * y0**3)
    s = base / ratio**2
    little = s / ratio**2
    last, far = 2 * base, 2 * base * ratio**2
    inc = 3 * (s - little) / (ratio * last)
    # 按 z 的二次、一次、常数和 Y 的一次系数排列，Y 的平方系数恒为一。
    target = (Q(1), 2 * x0, x0**2 - 1, Q(0))

    def perturb(origin, strength, r, t, bend, extra=Q(0)):
        vec = (1 + extra + bend * kappa, -r - t + bend * x0 / y0,
               r * t - bend * y0, bend)
        return tuple(x + strength * y for x, y in zip(origin, vec))

    h = perturb(target, eps, little, 2 * little, 1 / (base * cubic))
    w = perturb(target, eps, s, 2 * s, 1 / (base * cubic), inc)
    if before:
        r, t, eta, pa = Q(0), 3 * s, 2 * eps, -s
    else:
        r, t, eta, pa = 11 * s / 10, 17 * s / 10, 26 * eps / 25, 9 * s / 10
    bend = 1 / (65536 * s * cubic)
    a = perturb(w, -eta, r, t, bend)
    coeff = [target, h, w, a]
    bits = 12 * base.denominator.bit_length() + 64

    def height(poly, z):
        g, b, d, c = poly
        m, n = root_interval(c * c - 4 * (g * z * z + b * z + d), bits)
        return (m - c) / 2, (n - c) / 2

    ph, pw, qa = 3 * little / 2, 3 * s / 2, 6 * s
    rows = [
        [-2 * little, -little, 0, little / 4, 4 * little, s / 4,
         131072 * s, base / 2, 3 * base / 5, 2 * base / 3],
        [11 * little / 10, 23 * little / 20, 6 * little / 5, ph,
         far, ratio * far / 4, ratio * far / 3, ratio * far / 2],
        [11 * s / 10, 23 * s / 20, 6 * s / 5, pw,
         last, ratio * last / 4, ratio * last / 3, ratio * last / 2],
        [pa - 3 * s / 100, pa - 2 * s / 100, pa - s / 100, pa, qa,
         512 * s, 513 * s, 514 * s],
    ]
    assert (pa < ph) == before and pa < pw < qa < last < far
    flat = [z for row in rows for z in row]
    assert len(flat) == len(set(flat))
    for i, row in enumerate(rows):
        assert sorted(row) == row
        assert max(row[3:-3]) - row[2] < (row[-3] - row[2]) / 32
        for z in row:
            lo = height(coeff[i], z)[0]
            assert all(lo > height(poly, z)[1] for j, poly in enumerate(coeff) if j != i), (i, z / s)
    # 用有理端点夹住 a 与 w 的三根，各自核对两侧符号。
    boxes = [(r - s / 100, r + s / 100), (t - s / 100, t + s / 100),
             (60000 * s, 70000 * s)]
    for i, (left, right) in enumerate(boxes):
        for z, above in ((left, i % 2 == 0), (right, i % 2 == 1)):
            high, low = (a, w) if above else (w, a)
            assert height(high, z)[0] > height(low, z)[1]
    assert pa < boxes[0][0] < boxes[0][1] < rows[2][2] < pw
    assert pw < boxes[1][0] < boxes[1][1] < qa < rows[3][-3] < boxes[2][0] < boxes[2][1] < last
    assert pw - ph < boxes[2][0] / 1000
    # 用上弧判别式计算真实曲率，避免把目标的切二次式代替 w 的曲率。
    g, b, d, c = w
    anchor = rows[2][2]
    lo, hi = height(w, anchor)
    lower, upper = 2 * lo + c, 2 * hi + c
    xpart = (2 * g * anchor + b)**2
    kmin = (g + xpart / upper**2) / upper
    kmax = (g + xpart / lower**2) / lower
    amin = g - a[0] - kmax * (c - a[3])
    amax = g - a[0] - kmin * (c - a[3])
    assert 0 < amin <= amax
    vmin = 3 * eps * (s - little) / (height(w, 0)[1] + h[3] + height(h, 0)[1])
    vmax = 3 * eps * (s - little) / (height(w, 0)[0] + h[3] + height(h, 0)[0])
    tmin = amin * (boxes[0][0] - pa + boxes[1][0] - ph) / (hi + a[3] + height(a, anchor)[1])
    tmax = amax * (boxes[0][1] - pa + boxes[1][1] - ph) / (lo + a[3] + height(a, anchor)[0])
    if before:
        assert tmin > 2 * vmax
    else:
        assert tmax < 3 * vmin / 4
    assert height(a, qa)[0] - height(h, qa)[1] > 9 * vmin * (qa - pw) / 10
    return len(flat)


def check_interval_order(kind):
    """以 w 为单位圆，同时核对四种端点次序各自的真椭圆样本。"""
    x0, y0 = Q(3, 5), Q(4, 5)
    cubic = x0 / (2 * y0**5)
    kappa = 1 / (2 * y0**3)
    scale = Q(1, 2**80)
    # 依次给出左标、右标、右锚、扰动的二次项两根、远处尺度和倍率。
    small = (-1, 64, 2**13, Q(-1, 4), 1, 2**15, 2)
    large = (-16, 2**18, 2**25, -4, 128, 2**28, 1)
    early = (-16, 1024, 2**17, -4, 8, 2**20, 4096)
    late = (-1, 2**26, 2**33, Q(-1, 4), 2**13, 2**36, 1)
    a, j = [(small, large), (large, small), (early, late), (late, early)][kind]
    w = (Q(1), 2 * x0, x0**2 - 1, Q(0))

    def make(spec):
        _, _, _, left, right, end, mult = spec
        omega = 1 / (end * scale * cubic)
        delta = (1 + omega * kappa, -(left + right) * scale + omega * x0 / y0,
                 left * right * scale**2 - omega * y0, omega)
        return tuple(u - mult * scale**2 * v for u, v in zip(w, delta))

    coeff = [make(a), make(j), w]

    def value(index, z):
        g, b, d, c = coeff[index]
        t = scale * z
        lo, hi = root_interval(c**2 - 4 * (g * t**2 + b * t + d), 480)
        return (lo - c) / 2, (hi - c) / 2

    def higher(i, j, z):
        return value(i, z)[0] > value(j, z)[1]

    rows = []
    unit = Q(1, 100)
    for x, y, end in [a[:3], j[:3], (0, 2**42, 2**49)]:
        row = [x - 3 * unit, x - 2 * unit, x - unit, Q(x), Q(y), end, end + 1, end + 2]
        assert row[4] - row[2] < (row[5] - row[2]) / 32
        rows.append(row)
    for i, row in enumerate(rows):
        for z in row:
            assert all(higher(i, other, z) for other in range(3) if other != i), (kind, i, z)

    boxes = []
    for i, (_, _, _, left, right, end, _) in enumerate((a, j)):
        pair = [(left - unit, left + unit), (right - unit, right + unit),
                (9 * Q(end) / 10, 11 * Q(end) / 10)]
        for k, (u, v) in enumerate(pair):
            top, low = (i, 2) if k % 2 == 0 else (2, i)
            assert higher(top, low, u) and higher(low, top, v)
        assert rows[i][3] < pair[0][0] < pair[0][1] < rows[2][2]
        assert rows[2][3] < pair[1][0] < pair[1][1] < rows[i][4]
        assert rows[i][5] < pair[2][0] < pair[2][1] < rows[2][4]
        boxes.append(pair)
    pa, qa = rows[0][3:5]
    x, y = rows[1][3:5]
    assert x - rows[1][2] <= (boxes[1][0][0] - rows[1][2]) / 2
    assert y - rows[1][2] >= 4 * (boxes[1][1][1] - rows[1][2])
    assert [x < pa < qa < y, pa < x < y < qa, pa < x < qa < y, x < pa < y < qa][kind]

    def secant(i, j):
        return (coeff[j][0] - coeff[i][0]) / (coeff[j][3] - coeff[i][3])

    if kind < 2:
        inner, outer = (0, 1) if kind == 0 else (1, 0)
        assert boxes[outer][0][1] < boxes[inner][0][0]
        assert boxes[inner][1][1] < boxes[outer][1][0]
    else:
        i, j = (0, 1) if kind == 2 else (1, 0)
        assert coeff[i][3] < coeff[j][3] < coeff[2][3]
        assert secant(i, j) < secant(i, 2) < secant(j, 2)
    return sum(map(len, rows))


def check_independent_orders(first, second):
    """两套直线共同提升为真椭圆，对所有指定位置比较根号区间。"""
    assert sorted(first) == sorted(second) == list(range(len(first)))
    n = len(first)
    factor = 1024
    root_r = 2**(10 * (n + 6))
    scale_r = root_r**2
    tau = Q(1, scale_r**3)
    eps = tau**6
    x0, y0 = Q(3, 5), Q(4, 5)
    cubic = x0 / (2 * y0**5)
    kappa = 1 / (2 * y0**3)
    bits = 8 * tau.denominator.bit_length() + 64

    def lines(order, boundary):
        result, intercept = {}, Q(0)
        for i, name in enumerate(order, 1):
            result[name] = intercept, i
            intercept -= boundary(i)
        return result

    left = lines(first, lambda i: i + Q(1, 2))
    right = lines(second, lambda i: factor**i)
    polys = []
    for name in range(n):
        a, b = left[name]
        c, d = right[name]
        omega = d / (cubic * tau**3 * root_r**3)
        # 以 X-X_* 为横坐标，Y 的平方系数已经归一化。
        poly = (1 - eps * (c / (root_r * tau**2) - omega * kappa),
                2 * x0 - eps * (b / tau - omega * x0 / y0),
                x0**2 - 1 - eps * (a + omega * y0), eps * omega)
        assert abs(poly[0] - 1) < Q(1, 1000) and poly[2] < 0
        polys.append(poly)

    def top(v, z):
        a, b, d, c = polys[v]
        u = tau * z
        lo, hi = root_interval(c * c - 4 * (a * u**2 + b * u + d), bits)
        return (lo - c) / 2, (hi - c) / 2

    rows = 0
    for name in range(n):
        i, k = left[name][1], right[name][1]
        endpoint = scale_r * factor**k
        mark = 2 * scale_r * factor**(k - 1)
        assert mark - i + Q(1, 16) < (endpoint / Q(2) - i + Q(1, 16)) / 32
        probes = [i - Q(j, 16) for j in (3, 2, 1, 0, -4)]
        probes += [Q(mark), Q(endpoint, 2), Q(2 * endpoint, 3), Q(3 * endpoint, 4)]
        for z in probes:
            own = top(name, z)[0]
            assert all(own > top(u, z)[1] for u in range(n) if u != name)
            rows += 1
    pairs = 0
    for i, u in enumerate(first):
        for v in first[i + 1:]:
            if right[u][1] < right[v][1]:
                # 在两个中间横标读出第二根前后的真实高低次序。
                dl = left[v][1] - left[u][1]
                dr = right[u][0] - right[v][0]
                z = dl * root_r / dr
                assert n + 1 < z / 2 < 2 * z < scale_r
                assert top(v, z / 2)[0] > top(u, z / 2)[1]
                assert top(v, 2 * z)[1] < top(u, 2 * z)[0]
                pairs += 1
    return rows, pairs


def check_repeated_quadratics(count, start, ratio=16384):
    """同一单位圆被多次借用，在有理圆弧上插值并夹住二次式的大根。"""
    unit = Q(1, 2**32)
    a = [Q(ratio**(2 * i + 1)) for i in range(count)]
    b = [v * ratio for v in a]
    u = [Q(2**i) for i in range(count)]
    step = 1 / (b[-1] * ratio**3)

    def point(z):
        p = start + step * z
        return 2 * p / (1 + p**2), (1 - p**2) / (1 + p**2)

    x0, y0 = point(0)
    kappa = 1 / (2 * y0**3)
    probes = []
    for i in range(count):
        x, y = zip(*(point(z) for z in (-u[i], a[i], b[i])))
        s0 = (y[1] - y[0]) / (x[1] - x[0])
        s1 = (y[2] - y[1]) / (x[2] - x[1])
        bend = (s1 - s0) / (x[2] - x[0])
        # 三点插值按 X-L 展开，后续只读这三个有理系数。
        slope = s0 - bend * (x[1] + x[0] - 2 * x0)
        value = y[0] - slope * (x[0] - x0) - bend * (x[0] - x0)**2
        assert 0 < 1 + unit * bend < 1
        probes.append((bend, slope, value))

    def read(i, z):
        x, y = point(z)
        t = x - x0
        g, h, d = probes[i]
        return y - ((g * t + h) * t + d)

    rows = []

    def mark(z, owner):
        values = [read(i, z) for i in range(count)] + [Q(0)]
        top = values[owner]
        other = max(v for i, v in enumerate(values) if i != owner)
        assert top > other, (start, z, owner)
        x, y = point(z)
        height = y + unit * (top + other) / (4 * y)
        base = height**2 + x**2 - 1
        checks = [base - unit * (v + height - y) for v in values[:-1]] + [base]
        assert all(v < 0 if i == owner else v > 0 for i, v in enumerate(checks))
        rows.append(z)

    for z in (-Q(1, 2), -Q(1, 4), Q(0), 2048 * b[-1], 2049 * b[-1], 2050 * b[-1]):
        mark(z, count)
    for i in range(count):
        assert all(read(i, z) == 0 for z in (-u[i], a[i], b[i]))
        for z in (-19 * u[i] / 10, -18 * u[i] / 10, -17 * u[i] / 10,
                  -16 * u[i] / 10, 16 * a[i], b[i] / 2, 2 * b[i] / 3, 3 * b[i] / 4):
            mark(z, i)
        mark(a[i] / 2, count)
        mark(2 * b[i], count)
    assert len(set(rows)) == len(rows)

    actual_a = [point(z)[0] - x0 for z in a]
    actual_b = [point(z)[0] - x0 for z in b]
    actual_u = [x0 - point(-z)[0] for z in u]
    amp = [-g - kappa for g, _, _ in probes]
    assert all(v > 0 for v in amp)
    # 逐点校验两端的切二次夹逼，对两个方向及相等的纵中心都作符号检查。
    xr, yr = point(2048 * b[-1])
    checks = 0
    for z in rows:
        x, y = point(z)
        if x0 <= x <= xr:
            dl = x - x0
            dr = x - xr
            left = y0 - x0 * dl / y0 - kappa * dl**2
            right = yr - xr * dr / yr - dr**2 / (2 * yr**3)
            assert right <= y <= left
            for k in range(count):
                for sign in (-1, 0, 1):
                    # 附加两种系数方向只用于检验仿射夹逼，不改变借用者的表。
                    nominal = -read(k, z)
                    f0 = nominal + sign * (left - y)
                    f1 = nominal + sign * (right - y)
                    assert min(f0, f1) <= nominal <= max(f0, f1)
                    if min(f0, f1) > 0:
                        assert nominal > 0
                    checks += 1

    for k in range(count):
        g, h, d = probes[k]
        # 真实上弧与左侧切二次式的差决定裁剪后的唯一正根。
        linear, constant = -x0 / y0 - h, y0 - d
        assert constant < 0
        left = actual_a[k] * (1 - Q(16, ratio))
        right = actual_a[k]
        assert (amp[k] * left + linear) * left + constant < 0
        assert (amp[k] * right + linear) * right + constant > 0

    def plane(index):
        g, h, _ = probes[index]
        strength = unit * (1 + Q(index % 3, 4))
        return 1 + strength * g, strength * (h - 2 * g * x0), -strength

    roots = {}
    bits = 6 * step.denominator.bit_length() + 128
    for i, k in combinations(range(count), 2):
        g, h, d = [v - w for v, w in zip(probes[k], probes[i])]
        assert g == amp[i] - amp[k] < 0
        lo, hi = root_interval(h**2 - 4 * g * d, bits)
        v0, v1 = (-h - lo) / (2 * g), (-h - hi) / (2 * g)
        assert actual_b[i] < v0 <= v1 < actual_a[k]
        roots[i, k] = (v0, v1)
        p, q = actual_a[k], actual_b[k]
        estimate = p * (x0 + p) / (q * (x0 + q)) * p / (p + actual_u[k])
        assert estimate / 8 < (p - v1) / (p - actual_b[i])
        assert (p - v0) / (p - actual_b[i]) < 8 * estimate

        # 在绝对坐标里由三平面求交，再与相对坐标中的顶点作精确对照。
        gi, bi, ci = plane(i)
        gk, bk, ck = plane(k)
        slope, offset = (gi - 1) / ci, bi / ci
        den = 2 * (1 - gk + slope * ck)
        num = bk - offset * ck
        center = num / den - x0
        assert den > 0 and center == -h / (2 * g)
        assert abs(center - (p - actual_u[k]) / 2) < 16 * (p + actual_u[k]) / ratio
        assert (3 * center - v1) / 2 > -actual_u[k]
        assert (center + v1) / 2 < p
        assert min((g * z + h) * z + d for z in (p / 4, p / 2)) > 0
        if i + 1 < k:
            common = point(2 * b[i])[0] - x0
            assert (g * common + h) * common + d > 0
            assert v0 - common > p * (1 - Q(16, ratio))

    # 在同一个首标处作切二次式，检验各次的左右保留比例和整段后缀读数。
    xp, yp = point(a[0] / 2)
    matrix = []
    for k in range(count):
        g, h, d = probes[k]
        xleft = point(-16 * u[k] / 10)[0]
        xright = point(16 * a[k])[0]
        radius = xright - xleft
        charge = 100 * radius * (xp + radius)
        shift = xp - x0
        const = (g * shift + h) * shift + d - yp
        lin = 2 * g * shift + h + xp / yp
        lead = -g - 1 / (2 * yp**3) + charge
        assert lead > 0 and const > 0
        for pos in (xleft, xright):
            z = pos - xp
            assert const + z * (lin - lead * z) < 0
        for pos in (x0 - actual_u[k], x0 + actual_a[k]):
            z = (pos - xp) * Q(3, 4)
            assert const + z * (lin - lead * z) > 0
        matrix.append((const, lin, lead))
    suffix_tests = 0
    for i in range(count):
        z = point(16 * a[i])[0] - xp
        assert 10 * (actual_u[i] + actual_a[i]) < z < actual_b[i] / 256
        for k, (const, lin, lead) in enumerate(matrix):
            value = (const + z * (lin - lead * z)) / (lead * z**2)
            assert abs(value + 1) < Q(3, 10) if k <= i else value > Q(256, 3)
            suffix_tests += 1

    def difference(i, j, k):
        return roots[j, k][0] - roots[i, k][1], roots[j, k][1] - roots[i, k][0]

    triples = quadruples = 0
    for i, j, k in combinations(range(count), 3):
        assert roots[i, j][1] < roots[i, k][0] < roots[j, k][0]
        m0, m1 = difference(i, j, k)
        estimate = (amp[j] - amp[i]) * actual_a[k]**2 / (amp[k] * (actual_a[k] + actual_u[k]))
        assert (1 - Q(16, ratio)) * estimate < m0 <= m1 < (1 + Q(16, ratio)) * estimate
        triples += 1
    for i, j, k, l, m in combinations(range(count), 5):
        x, y = difference(i, j, l), difference(i, k, m)
        z, t = difference(i, j, m), difference(i, k, l)
        assert x[0] * y[0] > (1 - Q(64, ratio)) * z[1] * t[1]
        assert x[1] * y[1] < (1 + Q(64, ratio)) * z[0] * t[0]
        quadruples += 1
    return len(rows), len(roots), triples, quadruples, checks, suffix_tests


if __name__ == "__main__":
    words, pairs, equal, crossed = check_projections()
    print(f"首末投影核验通过，检查 {words} 份词和 {pairs} 对私弦，"
          f"其中 {equal} 对同投影，{crossed} 对投影严格内交。")
    for size in (3, 6, 10):
        rows, comparisons, gates = check_reversed_chain(size, 4096)
        print(f"{size} 枚参考的逆序真实表通过，逐点复核 {rows} 枚独占行，"
              f"另检查 {comparisons} 个探针斜率差、{gates} 组整窗排除和导数方向。")

    for before in (True, False):
        count = check_foreign_pair(before)
        side = "之前" if before else "之后"
        print(f"外来交错弦的左标在前置参考{side}，通过 {count} 枚独占行、三根与斜率阈值核验。")

    counts = [check_interval_order(i) for i in range(4)]
    print(f"四种端点次序通过，共检查 {sum(counts)} 枚独占行，以及相应的交点区间和割线方向。")

    total_rows = total_pairs = 0
    for r in (2, 4, 6):
        alternating = list(range(2 * r))
        grouped = alternating[::2] + alternating[1::2]
        for first in (alternating, grouped):
            for second in (alternating, grouped):
                rows, pairs = check_independent_orders(first, second)
                total_rows += rows
                total_pairs += pairs
    print(f"两轮独立排列通过，共核对 {total_rows} 处独占高度和 {total_pairs} 对第二根两侧的比较。")

    for start in (Q(1, 3), Q(1, 2**240)):
        rows, roots, triples, ratios, tests, cuts = check_repeated_quadratics(9, start)
        print(f"重复借用核验通过，检查 {rows} 枚独占行、{roots} 个二次式较大根及其三平面交点、"
              f"{triples} 个根距和 {ratios} 个交叉比、{tests} 次双端夹逼和 {cuts} 个后缀读数。")
