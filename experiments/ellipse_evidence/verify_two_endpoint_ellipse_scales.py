"""用有理数检查 38hm 至 38ht 的多列构造、投影公式和父弦拼接。"""

from fractions import Fraction as F
from itertools import combinations

from verify_private_returns_and_shape_secants import parabola


def circle(t):
    """单位圆的有理参数。"""
    return 2 * t / (1 + t * t), (1 - t * t) / (1 + t * t)


def value(poly, x):
    a, b, c = poly
    return (a * x + b) * x + c


def check_terminal_cone(increments):
    """消去末列门槛，用三个正向行列式认证无非零二维投影。"""
    ids = (0, 1, 12, 13, 15)
    last = ids[-1]

    def direction(i, j):
        a = increments[i][0] - increments[j][0]
        b = increments[j][1] - increments[i][1]
        return (i - j) / (2 * a), b / (2 * a)

    def det(x, y):
        return x[0] * y[1] - x[1] * y[0]

    # 对 R=1，所有末列方向必须在以下各法向量的非负侧。
    vectors = []
    for i, j in combinations(ids[:-1], 2):
        prior = direction(i, j)
        end = direction(j, last)
        for k in ids[1:-1]:
            other = direction(k, last)
            v = tuple(3 * x - 2 * y - z for x, y, z in zip(end, prior, other))
            vectors.append((v, (i + 1, j + 1, k + 1)))
    for (x, a), (y, b), (z, c) in combinations(vectors, 3):
        ds = det(x, y), det(y, z), det(z, x)
        if min(ds) > 0 or max(ds) < 0:
            print(f"五列末端方向锥只有零向量，三份约束下标为 {a}、{b}、{c}。")
            return
    raise AssertionError("未找到正组合证书")


def check_many_columns(m=16, base=1000):
    """一组真正的椭圆共用同一正有理扰动量，逐行验证独占关系。"""
    scale = [F(base) ** (i - m) for i in range(m + 1)]
    b = scale[0] / 16
    first = [i * b / m for i in range(m + 1)]

    def arc(t):
        return circle(F(1, 8) + t / 32)

    curves = [parabola([arc(first[i]), arc(b), arc(scale[i])]) for i in range(1, m)]
    increments = [(F(0), F(0), F(0))]
    for poly in curves:
        increments.append(tuple(x + y for x, y in zip(increments[-1], poly)))
    if m == 16 and base == 1000:
        check_terminal_cone(increments)
    x0, y0 = arc(F(0))
    kappa = 1 / (2 * y0**3)
    slopes = [-p[0] for p in curves]
    assert kappa < slopes[0] and all(x < y for x, y in zip(slopes, slopes[1:]))
    for i, j in combinations(range(m), 2):
        gap = (increments[i][0] - increments[j][0]) / (j - i) - kappa
        assert F(1, 1000) <= gap * (j - i) / scale[j] <= 1
    xb, yb = arc(b)
    assert all(value(poly, xb) == i * yb for i, poly in enumerate(increments))
    rows = []
    lam = F(1, 10**10 * m)
    for i in range(m):
        marks = [(first[i] + first[i + 1]) / 2, 2 * scale[i], scale[i + 1] / 2]
        p, q, end = (arc(t)[0] for t in marks)
        assert x0 < p < xb < q < end and 100 * (q - p) < end - p
        for t in marks:
            x, y = arc(t)
            vals = [j * y - value(poly, x) for j, poly in enumerate(increments)]
            v1, v2 = sorted(vals)[:2]
            assert v1 == vals[i] < v2
            shift = -(v1 + v2) / (4 * y)
            for j, v in enumerate(vals):
                linear = 2 * y * shift + v
                quadratic = shift * (shift + j)
                lam = min(lam, abs(linear) / (2 * (1 + abs(quadratic))))
            rows.append((t, i, x, y, shift))
    assert lam > 0
    for _, i, x, y, shift in rows:
        y1 = y + lam * shift
        owners = []
        for j, (a, b1, c) in enumerate(increments):
            gamma = 1 - lam * a
            h = lam * b1 / (2 * gamma)
            k = -j * lam / 2
            b2 = 1 + lam * c + gamma * h * h + k * k
            assert max(abs(h), abs(k), abs(gamma - 1), abs(b2 - 1)) < F(1, 10**8)
            assert h < x and k < y1
            if gamma * (x - h)**2 + (y1 - k)**2 < b2:
                owners.append(j)
        assert owners == [i]
    order = [i for _, i, *_ in sorted(rows)]
    assert order == list(range(m)) + [i for i in range(m) for _ in range(2)]
    print(f"共切点构造通过，{m} 列，{len(rows)} 行，{m * len(rows)} 枚真实包含判定。")


def check_pair(start, sign, v, ratio):
    """把晚列在左锚的纵坐标也选成有理数，直接核验两条不同上弧的导数。"""
    u = v / ratio
    roots = [circle(start + t) for t in (u, 3 * u, v)]
    r1, r2, r3 = [p[0] for p in roots]
    poly = parabola(roots)
    x, y = circle(start + 2 * u)
    # 取经过 (x,y+offset) 的铅笔成员，从而无需对纵坐标开方。
    gap = y - value(poly, x)
    offset = -sign * gap / 10**10
    lam = -offset * (2 * y + offset) / (gap + offset)
    assert 0 < sign * lam < F(1, 10**8)
    a, b, c = poly
    gamma = 1 - lam * a
    h = lam * b / (2 * gamma)
    k = -lam / 2
    b2 = 1 + lam * c + gamma * h * h + k * k
    s = -a
    U = b / (2 * s)
    assert U == gamma * h / (gamma - 1) and h > 0
    assert U == h - (h - 0) / (1 / gamma - 1) / gamma
    for xx, yy in roots:
        assert (yy - k)**2 + gamma * (xx - h)**2 == b2 and yy > k
    p1, q1, end1, q2, end2 = [circle(start + t)[0] for t in
                              (u / 2, 4 * u, v / 2, 2 * v, 500 * v)]
    assert p1 < r1 < x < r2 < q1 < end1 < r3 < q2 < end2
    # 六个私有位置上的两弧高低次序由铅笔值的正负决定。
    for t, owner in [(u / 2, 0), (2 * u, 1), (4 * u, 0),
                     (v / 2, 0), (2 * v, 1), (500 * v, 1)]:
        xx, yy = circle(start + t)
        assert (lam * (yy - value(poly, xx)) < 0) == bool(owner)
    left, top = circle(start)
    for L, Y, g, center, level, height2, q, end in (
        (left, top, F(1), F(0), F(0), F(1), q1, end1),
        (x, y + offset, gamma, h, k, b2, q2, end2),
    ):
        assert (Y - level)**2 + g * (L - center)**2 == height2 and Y > level
        assert sign * (L - center) >= 0 and sign * (end - center) >= 0
        assert 100 * (q - L) < end - L
        D = abs(L - center)
        z1, z2, e = r1 - L, r2 - L, r3 - L
        delta = max(abs(z1), abs(z2))
        prime = -g * (L - center) / (Y - level)
        kappa = g * height2 / (2 * (Y - level)**3)
        rho = sign * (s - kappa)
        H = (lam * b - 2 * L * (gamma - 1) - prime * lam) / (2 * (gamma - 1 - kappa * lam))
        assert 0 < rho and abs(H - (z1 + z2) / 2) * e <= 10 * delta**2
        u0 = center + (L - center)**3 * g / height2
        assert u0 == L + prime / (2 * kappa)
        assert U - u0 == rho / s * (D * (1 - D * D * g / height2) + sign * H)
        for B, C in [(F(0), F(1)), (F(1), F(0)), (prime, F(1)), (F(-4), F(3))]:
            # 对真实两端分别检查 38hp 的任意方向分解，包括恰好临界的斜率。
            baseline = -B / (2 * kappa) + C * u0
            projected = -B / (2 * s) + C * U
            m = (B - C * prime) / (2 * kappa)
            assert projected == baseline + sign * rho / s * (m + C * H)
        product = g**2 / (2 * s)
        for (rx, ry), (tx, ty) in combinations(roots, 2):
            product *= (rx + tx - 2 * center) / (ry + ty - 2 * level)
        assert U - center == product
        assert F(1, 100) < (U - u0) / (e * (D + e) * (D + z2)) < 10


def check_scales():
    count = 0
    for sign, start in [(1, F(0)), (1, F(1, 10**22)), (1, F(1, 8)), (-1, -F(1, 8))]:
        for v in [F(1, 10**i) for i in (5, 10, 25)]:
            for ratio in (10000, 10**9, 10**18):
                check_pair(start, sign, v, ratio)
                count += 1
    print(f"双端投影通过，{count} 对真实椭圆，含水平切线、左右两侧和极小间距。")


def check_parent_splice():
    """枚举两组之间所有尚未指定的命中位，允许同列相邻弦共端。"""
    cases = valid = 0
    for shared_left in (False, True):
        for shared_right in (False, True):
            marks = ["甲首", "左锚", "前首", "乙首", "前末"]
            if not shared_left:
                marks.append("中首")
            if not shared_right:
                marks.append("中末")
            marks.extend(["后首", "甲末", "后末", "右锚", "乙末"])
            center = set(marks) - {"甲首", "甲末", "乙首", "乙末"}

            def choices(owner, group):
                nonlocal cases
                must = {owner + "首", owner + "末"}
                forbidden = {"左锚", "右锚", group + "首", group + "末"}
                free = sorted(set(marks) - must - forbidden)
                for mask in range(1 << len(free)):
                    cases += 1
                    rows = must | {r for k, r in enumerate(free) if mask & (1 << k)}
                    private = [r in rows for r in marks if (r in center) != (r in rows)]
                    if sum(a != b for a, b in zip(private, private[1:])) <= 3:
                        yield rows

            earlier = list(choices("甲", "后"))
            later = list(choices("乙", "前"))
            assert earlier and later
            for a in earlier:
                for b in later:
                    assert not a.intersection({"乙首", "乙末"})
                    assert not b.intersection({"甲首", "甲末"})
                    valid += 1
    print(f"父弦拼接通过，枚举 {cases} 份单列补全，核对 {valid} 份成对补全。")


def check_parent_ratio(start, sign):
    """沿固定单位圆弧，对两批父弧的真实高度差作有理数夹逼。"""
    step = F(1, 10**40)
    outer = F(1, 1000)
    lam = F(1, 10**12)
    middle = [2**k * step for k in range(10, 114, 8)]

    def parents(direction):
        group = []
        for shift in (1, 2, 3, 4):
            if direction == -1:
                offsets = [-shift * step, outer / (shift + 2), outer]
            else:
                offsets = [shift * step, (shift + 5) * step, 2 * outer]
            coeff = parabola([circle(start + t) for t in offsets])
            group.append((sign * direction * lam * shift, coeff))
        return group

    def bounds(x, y, curve):
        delta, coeff = curve
        residual = delta * (y - value(coeff, x))
        height = y + delta / 2
        # 隐式值等于上弧间距与到底弧距离之积，底弧距离在高度的一到两倍之间。
        assert 0 < residual < height**2 and height > 0
        return residual / (2 * height), residual / height

    low, high = parents(-1), parents(1)
    origin = circle(start)[0]
    rows = []
    for t in middle:
        x, y = circle(start + t)
        first = [bounds(x, y, v) for v in low]
        last = [bounds(x, y, v) for v in high]
        y1 = y - min(b[0] for b in first + last) / 2
        assert x**2 + y1**2 < 1
        for delta, coeff in low + high:
            assert x**2 + y1**2 - 1 + delta * (y1 - value(coeff, x)) > 0
        rows.append((x - origin, [(c / b, d / a) for a, b in first for c, d in last]))
    count = 0
    for (a, left), (b, right) in combinations(rows, 2):
        for (_, upper), (lower, _) in zip(left, right):
            assert lower > upper and 16 * a * lower > b * upper
            count += 1
    return count


def check_reference_word(sign, count=5):
    """按 38ht 的顺序构造单目标的多个真实空隙，所有参考端点都严格独占。"""
    size = F(1, 100 ** (2 * count + 4))

    def xy(t):
        return circle(F(sign, 8) + size * t)

    curves = {0: (F(0), (F(0), F(0), F(0)))}
    first = F(1, 2)
    marks = {first: 0}
    gaps = []

    def residual(c, t):
        x, y = xy(t)
        amp, coeff = curves[c]
        return amp * (y - value(coeff, x))

    def add(c, roots, p, q):
        coeff = parabola([xy(t) for t in roots])
        direction = F(sign if c > 0 else -sign)
        curves[c] = (direction, coeff)
        scale = F(1)
        for t in (p, q):
            val = residual(c, t)
            assert val < 0
            for old in curves:
                if old != c:
                    scale = max(scale, F(2 + residual(old, t) // val))
            marks[t] = c
        curves[c] = (direction * scale, coeff)

    for j in range(1, count + 1):
        u, far = F(100**(j - 1)), F(100**(count + j))
        p, r, s, last, q = -2 * u, 3 * u / 2, 7 * u, 12 * u, 3 * far
        assert p < first < r < s < last < q
        add(-j, (-u, 5 * u, 10 * u), p, s)
        add(j, (u, 2 * u, far), r, q)
        marks[last] = 0
        gaps.append((p, first, r, s, last, q))
        first = last

    # 一次性缩小全部扰动。保留目标真行，删去的行验证参考列独占最高。
    lam = F(1)
    offsets = {}
    for amp, coeff in curves.values():
        lam = min(lam, F(1, 10**9) / (1 + abs(amp) * (1 + sum(map(abs, coeff)))))
    for t in marks:
        x, y = xy(t)
        ranked = sorted((residual(c, t), c) for c in curves)
        (v1, c1), (v2, _) = ranked[:2]
        assert v1 < v2 and c1 == marks[t]
        shift = offsets[t] = -(v1 + v2) / (4 * y)
        lam = min(lam, F(1, 1000) / (1 + abs(shift)))
        for v, c in ranked:
            lin = 2 * y * shift + v
            quad = shift * (shift + curves[c][0])
            lam = min(lam, abs(lin) / (2 * (1 + abs(quad))))
    assert lam > 0
    lam = F(1, 1 << ((1 // lam) + 1).bit_length())
    owners = {}
    for t in sorted(marks):
        x, y = xy(t)
        y += lam * offsets[t]
        hits = []
        for c, (amp, coeff) in curves.items():
            g = 1 - lam * amp * coeff[0]
            h = lam * amp * coeff[1] / (2 * g)
            k = -lam * amp / 2
            b2 = 1 + lam * amp * coeff[2] + g * h * h + k * k
            assert g > 0 and b2 > 0 and sign * (x - h) > 0 and y > k
            val = g * (x - h)**2 + (y - k)**2 - b2
            assert val
            if val < 0:
                hits.append(c)
        assert hits == [marks[t]]
        owners[t] = hits[0]
    for j, gap in enumerate(gaps, 1):
        assert [owners[t] for t in gap] == [-j, 0, j, -j, 0, j]
    letters = [c for c in owners.values() if c]
    assert len(letters) == 4 * count and all(a != b for a, b in zip(letters, letters[1:]))
    print(f"单目标参考交替通过，方向 {sign}，{count} 个空隙，{len(letters)} 个独占位置。")


if __name__ == "__main__":
    for side in (-1, 1):
        check_reference_word(side)
    total = sum(check_parent_ratio(F(side, 8), side) for side in (-1, 1))
    print(f"两批固定父弧高度比核验通过，{total} 份跨位置有理上下界比较。")
    check_parent_splice()
    check_many_columns()
    check_scales()
