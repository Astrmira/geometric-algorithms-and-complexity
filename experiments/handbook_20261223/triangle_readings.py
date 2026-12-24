"""对笔记 1435 至 1440 的整数读数、固定顶点面积、竖移和齐次和集做精确复算。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from random import Random


def dot(u, v):
    return sum(a * b for a, b in zip(u, v))


def check_cover():
    """逐次做有理正交投影，避免对数取整误差。"""
    rng = Random(1435)
    checked = steps = 0
    for q, h in [(1, 8), (2, 4), (3, 2), (4, 2), (5, 1), (6, 1)]:
        rows = list(product(range(-h, h + 1), repeat=q))
        bound = h * h * q
        for rep in range(12):
            y = [rng.randint(-10, 10) * (1 << (j * rep)) for j in range(q)]
            if rep == 0:
                y = [0] * q
            if rep == 1:
                y = [1] * q
            basis, cover = [], []
            prev, vol, ratio = F(0), F(1), F(1)
            for row in sorted(rows, key=lambda v: abs(dot(v, y))):
                val = dot(row, y) ** 2
                a = list(map(F, row))
                for v, sq in basis:
                    t = dot(a, v) / sq
                    a = [x - t * z for x, z in zip(a, v)]
                norm = dot(a, a)
                if norm:
                    basis.append((a, norm))
                    vol *= norm
                    cur = prev + bound * dot(a, y) ** 2 / norm
                    if cur > 0:
                        start = max(val, prev)
                        assert 0 < start <= cur <= 9 * bound * start / norm
                        cover.append((start, cur))
                        ratio *= cur / start
                    prev = cur
                    steps += 1
                if val:
                    assert any(left <= val <= right for left, right in cover)
                checked += 1
            assert len(basis) == q and vol >= 1 and ratio <= (9 * bound) ** q
    return checked, steps


def check_walsh():
    """反演全体符号行后，直接在原坐标重算限制行、短余量及商序列。"""
    counts = Counter()
    for h in [1, 7, 8, 13, 33, 65536]:
        for q in range(1, 10 if h < 8 else 21):
            width = (4 * q * h) ** (q + 2)
            gap = 8 * width.bit_length() + 10
            den = 1 if h < 8 else 1 << (gap * (q - 1))
            rows, signs, readings, bits, restricted = [], [], [], [], []
            first = 0
            for b in range(q.bit_length() - 1, -1, -1):
                if not (q >> b) & 1:
                    continue
                n = 1 << b
                for a in range(n):
                    i = first + a
                    row = [0] * q
                    for j in range(n):
                        row[first + j] = (-1) ** ((a & j).bit_count())
                    rows.append(row)
                    sign = (-1) ** a.bit_count()
                    signs.append(sign)
                    bits.append(a.bit_count())
                    group = [row]
                    mask = 0
                    for pos in range(b):
                        if (a >> pos) & 1:
                            mask |= 1 << pos
                            z = [0] * q
                            for j in range(n):
                                z[first + j] = row[first + j] if not j & mask else 0
                            group.append(z)
                    restricted.append(group)
                    if h < 8:
                        reading = sign * (1 << ((10 * q + 20) * (1 << i)))
                    elif i == 0:
                        reading = den
                    else:
                        residue = den >> (i * gap)
                        target = sign * ((h - 1) * abs(readings[-1]) + residue)
                        lower = sum(readings[first + j] for j in range(a) if j & a == j)
                        reading = (target << a.bit_count()) - lower
                    assert sign * reading > 0
                    if readings:
                        assert abs(reading) >= 5 * abs(readings[-1])
                    readings.append(reading)
                first += n
            # 统一乘以二进块的最大长度，保留全整数读数。
            mult = 1 << (q.bit_length() - 1)
            y = [sum(r * row[j] * (mult // dot(row, row))
                     for r, row in zip(readings, rows)) for j in range(q)]
            assert [dot(row, y) for row in rows] == [mult * v for v in readings]
            chains, deltas = [], []
            for i, group in enumerate(restricted):
                seq = [abs(dot(row, y)) for row in reversed(group)]
                assert all(v >= 2 * u for u, v in zip(seq, seq[1:]))
                counts["限制行"] += len(seq)
                if h >= 8:
                    for j in range(1, ((h - 1) // 2).bit_length()):
                        seq.append(abs(dot([v << j for v in rows[i]], y)))
                        assert 1 << j <= h
                    if i:
                        z = [signs[i] * x - (h - 1) * signs[i - 1] * v
                             for x, v in zip(group[-1], rows[i - 1])]
                        assert max(map(abs, z)) <= h
                        val = dot(z, y)
                        assert val == mult * (den >> (i * gap))
                        deltas.append(val)
                        counts["余量"] += 1
                chains.append(seq)
            full = sum(chains, [])
            assert all(b >= 2 * a for a, b in zip(full, full[1:]))
            if h >= 8:
                assert full[-1] <= mult * den * width
                ratios = [(u, v) for v in [full[0], *deltas] for u in full]
                ratios = [(v, u) for u, v in reversed(ratios[1:])] + ratios
                assert len(ratios) == 2 * q * len(full) - 1
            else:
                ratios = []
                for i, j in sorted(((i, j) for i in range(q) for j in range(q) if i != j),
                                   key=lambda t: (1 << t[0]) - (1 << t[1])):
                    ratios += [(x, chains[j][-1]) for x in chains[i]]
                    ratios += [(chains[i][-1], x) for x in reversed(chains[j][:-1])]
                assert len(ratios) == q * (q - 1) + 2 * (q - 1) * sum(bits)
            # 先在整数上消去二的幂，长余量在交叉乘积中只需移位。
            def multiply(x, y):
                if x & (x - 1) == 0:
                    return y << (x.bit_length() - 1)
                if y & (y - 1) == 0:
                    return x << (y.bit_length() - 1)
                return x * y

            assert all(multiply(c, b) >= 2 * multiply(a, d)
                       for (a, b), (c, d) in zip(ratios, ratios[1:]))
            counts["商"] += len(ratios)
    return counts


def determinant(a, b, c):
    return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])


def check_triangle():
    """逐点核查局部尺度、面积极值、竖移距离与梯形端点。"""
    rng = Random(1439)
    counts = Counter()
    for j in range(10):
        delta = 1 << (j + 10)
        for _ in range(65):
            starts = [-rng.randrange(delta, 2 * delta - 16), rng.randrange(delta, 2 * delta - 16)]
            groups = [[(x + i, rng.randint(4096, 8192)) for i in range(7)] for x in starts]
            points = sum(groups, [])
            masses = {p: rng.randint(1, 7000) for p in points}
            for x in range(-10, 11):
                masses[(delta * x // 2, 1)] = rng.randint(1, 1000)

            def mass(p, radius):
                return sum(w for q, w in masses.items() if abs(p[0] - q[0]) <= radius)

            group = min(groups, key=lambda g: max(mass(p, delta // 8) for p in g))
            a, b = points[0], points[-1]
            span = b[0] - a[0]
            c = max(points, key=lambda p: abs(determinant(a, b, p)))
            depth = F(abs(determinant(a, b, c)), span)
            assert 0 < depth <= 4096
            packets = {}
            for p in group:
                assert 2 * mass(p, delta // 8) <= mass(p, 8 * delta)
                i, k = max(combinations([a, b, c], 2),
                           key=lambda uv: abs(determinant(p, *uv)))
                det = abs(determinant(p, i, k))
                assert 3 * det >= depth * span and det <= 8 * depth * delta
                assert delta <= max(p[0], i[0], k[0]) - min(p[0], i[0], k[0]) <= 4 * delta
                shift = F(1 << (det.bit_length() - 1), 32 * delta)
                assert depth / 192 <= shift <= depth / 4
                err = F(determinant(a, b, p), span)
                part = min(2047, (err + depth) * 1024 // depth)
                low = -depth + part * depth / 1024 - depth / 4
                high = -depth + (part + 1) * depth / 1024 - depth / 192
                assert err - depth <= low <= err - shift <= high <= err
                packets.setdefault(part, []).append(p)
                counts["面积与移动"] += 1
            counts["梯形"] += len(packets)
    return counts


def bareiss(mat):
    """用整除消元计算方阵行列式，零主元时显式换行。"""
    a = [list(row) for row in mat]
    n = len(a)
    sign, old = 1, 1
    for i in range(n - 1):
        if not a[i][i]:
            k = next((k for k in range(i + 1, n) if a[k][i]), None)
            if k is None:
                return 0
            a[i], a[k] = a[k], a[i]
            sign = -sign
        for j in range(i + 1, n):
            for k in range(i + 1, n):
                val = a[i][i] * a[j][k] - a[j][i] * a[i][k]
                assert val % old == 0
                a[j][k] = val // old
        old = a[i][i]
    return sign * a[-1][-1]


def check_sums():
    """遍历满秩基，以行列式复算有向配对、共同平移和正锥展开。"""
    rng = Random(1440)
    counts = Counter()
    for r in range(2, 8):
        for rep in range(14):
            h = (r + 1) // 2
            pts = [tuple([int(i == j) for j in range(r - 1)] + [1]) for i in range(r)]
            for _ in range(6):
                lam = rng.choice([1, 1, 5, 17])
                pts.append(tuple([lam * rng.randint(-5, 5) for _ in range(r - 1)] + [lam]))
            base = max(combinations(pts, r), key=lambda mat: abs(bareiss(mat)))
            det = bareiss(base)
            assert det != 0
            # 取基和已知有理坐标的内部点，补足同一符号类内的不同大小与平局。
            raw = [tuple(rng.randint(1, 20) for _ in range(r)) for _ in range(8)]
            raw.extend([tuple([3] * r), tuple([7] * r)])
            base = [tuple(256 * x for x in b) for b in base]
            pts = [tuple(256 * x for x in p) for p in pts]
            pts.extend(tuple(sum(v * b[j] for v, b in zip(w, base)) // 256 for j in range(r))
                       for w in raw)
            det = bareiss(base)
            classes = {}
            for x in pts:
                u = tuple(F(bareiss(base[:i] + [x] + base[i + 1:]), det) for i in range(r))
                m = max(map(abs, u))
                assert 0 < m <= 1
                key = (tuple(v < 0 for v in u), next(i for i, v in enumerate(u) if abs(v) == m))
                classes.setdefault(key, []).append((x, u, m))
            for group in classes.values():
                good = Counter()
                weights = [rng.randrange(1, 30) for _ in group]
                for ix, (p, u, m) in enumerate(group):
                    for iy, (q, v, n) in enumerate(group):
                        diff = [x - m * y / n for x, y in zip(u, v)]
                        ids = [i for i, val in enumerate(diff) if val < 0]
                        if len(ids) > h - 1:
                            continue
                        good[iy] += weights[ix]
                        ids += [0] * (h - 1 - len(ids))
                        factors = [val + ids.count(i) for i, val in enumerate(diff)]
                        assert min(factors) >= 0
                        for j in range(r):
                            add = p[j] + sum(base[i][j] for i in ids)
                            cone = m * q[j] / n + sum(b[j] * z for b, z in zip(base, factors))
                            assert add == cone
                        counts["正锥展开"] += 1
                assert max(good.values()) * 2 >= sum(weights)
                counts["同类"] += 1
    return counts


def main():
    checked, steps = check_cover()
    w = check_walsh()
    t = check_triangle()
    u = check_sums()
    print(f"整数投影覆盖通过，共 {checked} 行、{steps} 次增秩。")
    print(f"符号构造通过，共 {w['限制行']} 个限制行、{w['余量']} 个余量、{w['商']} 个倍增商。")
    print(f"局部三角形通过，共 {t['面积与移动']} 个顶点移动、{t['梯形']} 个梯形。")
    print(f"和集平移通过，共 {u['同类']} 个同类集合、{u['正锥展开']} 次非负展开。")


if __name__ == "__main__":
    main()
