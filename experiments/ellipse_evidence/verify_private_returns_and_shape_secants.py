"""用有理数检查多分布行权、单列多尺度返回和真实椭圆的割线。"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations


def check_words():
    """穷举到长度 11、至多六个字母的规范三阶词，检查分块、块交及禁对删弦计数。"""
    checked = 0
    crossings = 0

    def visit(word, names):
        nonlocal checked, crossings
        if word:
            checked += 1
            blocks = []
            for letter in word:
                if not blocks or letter in blocks[-1]:
                    blocks.append([])
                blocks[-1].append(letter)
            assert len(blocks) <= 2 * names + 1
            kept = [set() for _ in blocks]
            chords = []
            for c in range(names):
                sites = [j for j, block in enumerate(blocks) if c in block][1:-1]
                for j in sites:
                    kept[j].add(c)
                chords.extend((a, b, c) for a, b in zip(sites, sites[1:]))
            assert all(len(a & b) <= 1 for a, b in combinations(kept, 2))
            pairs = set()
            for (a, b, c), (d, e, f) in combinations(chords, 2):
                if a < d < b < e or d < a < e < b:
                    pair = tuple(sorted((c, f)))
                    assert c != f and pair not in pairs
                    pairs.add(pair)
                    crossings += 1
        if len(word) >= 11:
            return
        for c in range(min(6, names + 1)):
            if word and word[-1] == c:
                continue
            # 新添的字母只改变含该字母的二元投影。
            for d in range(names):
                if d == c:
                    continue
                previous = -1
                runs = 0
                for x in word + (c,):
                    if x in (c, d) and x != previous:
                        previous = x
                        runs += 1
                if runs > 4:
                    break
            else:
                visit(word + (c,), max(names, c + 1))

    visit((), 0)
    total = checked
    # 另插入互不复用的间隔字母，保证删掉首末后确实还有一对内交弦。
    sample = (0,)
    for k, c in enumerate((0, 1, 1, 0, 0, 1, 1), 1):
        sample += (2 * k, 2 * k + 1, 2 * k, c)
    for a, b in combinations(range(16), 2):
        seq = [x for x in sample if x in (a, b)]
        assert sum(x != y for x, y in zip(seq, seq[1:])) <= 3
    previous = crossings
    visit(sample, 16)
    assert crossings == previous + 1
    print(f"三阶词核验通过，穷举 {total} 个规范词，另检验一组保留交叉弦的长词")


def check_common_load(levels):
    """抽象表只核对行权及列负载的记法，不声称这张表有椭圆实现。"""
    size = 2 ** (levels + 1)
    rows = range(size)
    owners = [set() for _ in rows]
    groups = defaultdict(list)
    for k in range(1, levels + 1):
        step = 1 << k
        for left in range(0, size, 2 * step):
            for a in range(left, left + step, 2):
                g = (a, a + 1, a + step, a + step + 1)
                groups[k].append(g)
                for i, j in zip(g[:2], g[2:]):
                    owners[i].add((i, j))
                    owners[j].add((i, j))
    columns = set().union(*owners)
    assert all(len(o) == levels for o in owners)
    assert max(len(a & b) for a, b in combinations(owners, 2)) == 1
    weight = F(1, levels)
    total = len(columns) * weight
    assert total == F(size, 2)
    assert all(sum(F(1, 2) for a in owners if c in a) == 1 for c in columns)
    for strategy in range(levels + 1):
        exposure = Counter()
        selection = Counter()
        depth = Counter()
        for k in groups:
            prob = weight if strategy == 0 else F(k == strategy)
            for g in groups[k]:
                c1, c2 = (g[0], g[2]), (g[1], g[3])
                assert [owners[p] & {c1, c2} for p in g] == [{c1}, {c2}] * 2
                for p, c in zip(g, [c1, c2] * 2):
                    exposure[p] += prob / 2
                    selection[p, c] += prob / 2
                for p in range(g[0], g[-1] + 1):
                    depth[p] += prob / 2
        assert all(exposure[p] == F(1, 2) for p in rows)
        for p in rows:
            for c in owners[p]:
                prob = weight if strategy == 0 else F(c[1] - c[0] == 1 << strategy)
                assert selection[p, c] == prob * exposure[p]
        assert max(depth.values()) <= size // 4
        assert sum(exposure.values()) == total
        # 给全覆盖列零分数权也必须检查其容量；旧行权按总量缩放恰好可行。
        assert total > 1 and sum(v / total for v in exposure.values()) == 1
    print(f"行权核验通过，行数 {size}，列数 {len(columns)}，分布数 {levels + 1}，全覆盖列将总容量限制到 1")


def parabola(points):
    """返回过三个有理点的二次、一次及常数项。"""
    (x, y), (u, v), (z, h) = points
    slope = (v - y) / (u - x)
    a = ((h - v) / (z - u) - slope) / (z - x)
    b = slope - a * (u + x)
    return a, b, y - x * (a * x + b)


def check_real_returns(count, m, base):
    """在单位圆同一侧构造首末锚点都独占的多组真实返回。"""
    sign = 1 if base > 0 else -1
    scales = [F(m ** (6 * j)) for j in range(1, count + 1)]
    end = m * m * scales[-1]
    extent = end * end
    factor = abs(base) / (2 * extent)

    def xy(t):
        z = base + t * factor
        return 2 * z / (1 + z * z), (1 - z * z) / (1 + z * z)

    # 0 为中心列，负编号为两枚较早伙伴，正编号为较晚伙伴。
    curves = {0: (F(0), F(0), F(0), F(0))}
    marks = {F(0): 0, end: 0}
    groups = []

    def score(c, t):
        k, a, b, d = curves[c]
        x, y = xy(t)
        return k * (y - (a * x + b) * x - d)

    def add_partner(c, roots, witnesses):
        coeff = parabola([xy(t) for t in roots])
        direction = sign * (1 if c > 0 else -1)
        curves[c] = (F(direction), *coeff)
        amp = F(1)
        for t in witnesses:
            val = score(c, t)
            assert val < 0
            for old in curves:
                if old != c:
                    amp = max(amp, 2 + score(old, t) // val)
        curves[c] = (direction * amp, *coeff)

    for j, d in enumerate(scales, 1):
        e, middle, far = d / m**4, d / m**2, end * d
        first, second = -2 * j, 1 - 2 * j
        add_partner(second, [-e, 5 * middle / 2, 2 * d], [-2 * e, 3 * middle, d])
        add_partner(first, [-3 * e, 4 * e, 2 * middle], [-4 * e, 5 * e, middle])
        add_partner(j, [2 * e, 7 * e / 2, far], [3 * e, 2 * far, m * m * far])
        pos = [-4 * e, -2 * e, e, 3 * e, 5 * e, 3 * middle, 3 * d, 2 * far]
        assert pos == sorted(pos)
        group = [first, second, 0, j]
        groups.append((pos, group))
        marks.update(zip(pos, group * 2))
        marks[middle], marks[d], marks[m * m * far] = first, second, j

    assert len(marks) == 11 * count + 2
    # 将所有一阶严格不等式共同落实为同一份正有理缩放。
    offsets = {}
    lam = F(1)
    for t, owner in marks.items():
        x, y = xy(t)
        ranked = sorted((score(c, t), c) for c in curves)
        assert ranked[0][1] == owner and ranked[0][0] < ranked[1][0]
        dy = offsets[t] = -(ranked[0][0] + ranked[1][0]) / (4 * y)
        for val, c in ranked:
            linear = 2 * y * dy + val
            quad = dy * (dy + curves[c][0])
            assert (linear < 0) == (owner == c)
            lam = min(lam, abs(linear) / (2 * (1 + abs(quad))))
        lam = min(lam, F(1, 1000) / (1 + abs(dy)))
    for k, a, b, d in curves.values():
        lam = min(lam, F(1, 10**8) / (1 + abs(k) * (1 + abs(a) + abs(b) + abs(d))))
    assert lam > 0
    lam = F(1, 1 << ((1 // lam) + 1).bit_length())
    eq = {}
    for c, (k, a, b, d) in curves.items():
        C = lam * k
        gamma, B, J = 1 - C * a, -C * b, -1 - C * d
        h = -B / (2 * gamma)
        radius_sq = C * C / 4 + gamma * h * h - J
        assert gamma > 0 and radius_sq > 0
        assert max(abs(gamma - 1), abs(B), abs(C), abs(J + 1)) <= F(1, 10**8)
        eq[c] = gamma, B, C, J, h, radius_sq
    real_support = defaultdict(list)
    for t, owner in sorted(marks.items()):
        x, y = xy(t)
        y += lam * offsets[t]
        assert abs(x) < F(4, 5) and y > F(1, 2)
        for c, (gamma, B, C, J, h, _) in eq.items():
            value = y * y + gamma * x * x + B * x + C * y + J
            assert value != 0 and (value < 0) == (owner == c)
            if value < 0:
                assert sign * (x - h) > 0
                real_support[c].append(x)

    # 对正数平方比较，避免对真实上弧的二阶导数作浮点开方。
    def compare_kappa(c, val):
        g, _, _, _, h, r2 = eq[c]
        x = real_support[c][0]
        sq = r2 - g * (x - h) ** 2
        assert sq > 0 and val > 0
        return val * val * 4 * sq**3 - g * g * r2 * r2

    last = None
    previous_slope = previous_limit = None
    for pos, group in groups:
        p = [xy(t)[0] for t in pos[:4]]
        q = [xy(t)[0] for t in pos[4:]]
        left = [real_support[i][0] for i in group]
        right = [real_support[i][-1] for i in group]
        for i in range(4):
            assert q[i] - left[i] < (right[i] - left[i]) / m
        if last is not None:
            assert p[2] - left[2] > m * (last - left[2])
        last = q[2]
        slopes = {}
        for i, j in combinations(range(4), 2):
            assert left[i] <= p[i] < left[j] <= p[j] < q[i] <= right[i] < q[j] <= right[j]
            g1, _, c1, *_ = eq[group[i]]
            g2, _, c2, *_ = eq[group[j]]
            assert sign * (c2 - c1) > 0
            slope = slopes[i, j] = (g2 - g1) / (c2 - c1)
            for k in (i, j):
                c = group[k]
                distance = abs(left[k] - eq[c][4])
                a, b = right[i] - left[k], q[j] - left[k]
                lo, hi = a * (distance + a) / 100, 100 * b * (distance + b)
                assert sign * compare_kappa(c, slope - sign * lo) > 0
                assert sign * compare_kappa(c, slope - sign * hi) < 0
        for i, j, k in combinations(range(4), 3):
            assert sign * (slopes[j, k] - slopes[i, j]) > 0
        if previous_slope is not None:
            # 检查中心列的割线档分离和第三列候选斜率区间不交。
            kappa = 1 / (2 * xy(0)[1] ** 3)
            assert sign * (slopes[1, 2] - kappa) > m * sign * (previous_slope - kappa)
            assert sign * (slopes[1, 2] - previous_limit) > 0
        previous_slope = slopes[1, 2]
        previous_limit = previous_slope + m * (previous_slope - slopes[0, 1])
    print(f"真实椭圆核验通过，基准参数 {base}，返回 {count} 份，列数 {len(curves)}，行数 {len(marks)}，倍率大于 {m}")


def check_terminal_slopes():
    """用相邻曲率密度差超过四倍的三次例及其反射核对真实末列切点。"""
    roots = [(F(3, 2), F(7, 2), F(1500)), (F(5, 2), F(7, 2), F(1500000))]
    left = [F(0), F(2), F(3)]
    right = [F(1000), F(1000000), F(10**10)]
    first = [F(1), F(2), F(3)]
    second = [F(4), F(2000), F(2000000)]

    def values(x):
        vals = [F(0)]
        for r, s, t in roots:
            vals.append(vals[-1] + (x - r) * (x - s) * (x - t))
        return vals

    for positions in (left, first, second, right):
        for idx, x in enumerate(positions):
            vals = values(x)
            assert vals[idx] > max(v for k, v in enumerate(vals) if k != idx)
    s1, s2 = [sum(r) / 3 for r in roots]
    shape = [F(0), s1, s1 + s2]
    for ratio in (1, 7, 103, 9999):
        # 两个单位区间上分别用正的常数二阶导数插值，斜率在中点相接。
        mid = s1 + (s2 - s1) / (ratio + 1)
        tangent = [2 * s1 - mid, mid, 2 * s2 - mid]
        assert (tangent[2] - mid) / (mid - tangent[0]) == ratio
        for direction in (1, -1):
            for i, j in combinations(range(3), 2):
                sec = (shape[j] - shape[i]) / (direction * (j - i))
                ldef = direction * (sec - direction * tangent[i])
                rdef = direction * (direction * tangent[j] - sec)
                assert min(ldef, rdef) > 0 and max(ldef, rdef) <= ratio * min(ldef, rdef)
            s, t = direction * s1, direction * s2
            terminal = direction * tangent[2]
            assert 0 <= direction * (terminal - t) <= ratio * direction * (t - s)
            span = direction * (terminal - direction * left[2])
            lower = span / (4 * (1 + ratio))
            upper = 8 * span
            cuts = [lower]
            while 2 * cuts[-1] < upper:
                cuts.append(2 * cuts[-1])
            cuts.append(upper)
            assert any(first[2] <= x + left[2] <= second[2] for x in cuts)
    print("末列切点核验通过，形状曲率比为 1、7、103、9999，包含反射次序")


if __name__ == "__main__":
    check_words()
    check_terminal_slopes()
    for levels in (2, 4, 6):
        check_common_load(levels)
    for base in (F(1, 8), F(-1, 8), F(1, 10**6), F(-1, 10**6)):
        check_real_returns(5, 1000, base)
