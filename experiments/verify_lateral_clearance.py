"""用有理数复核笔记 444–448 的三点比较、通行方向、分岔计费和共同插值。"""

from collections import Counter, defaultdict
from dataclasses import dataclass
from fractions import Fraction as F
from itertools import combinations
from random import Random

from verify_continuous_channels import family
from verify_crossed_channels import arrangement, contacts, window
from verify_edge_clearance import boundary, diagram, level, power, value

stats = Counter()


def branch(x, y):
    """查找格长不超过点距六倍的分岔格。"""
    lo, hi = sorted((x, y))
    k = level(3 * (hi - lo)) + 1
    for shift in (F(0), F(1, 3)):
        if boundary(lo, shift, k) == boundary(hi, shift, k):
            while boundary(lo, shift, k - 1) == boundary(hi, shift, k - 1):
                k -= 1
            assert power(k) <= 6 * (hi - lo)
            return shift, k, boundary(lo, shift, k)
    raise ArithmeticError("两套格都没有包含这两个点")


def check_row(group, roof, floor):
    """在冻结行首尾同时检查整窗的正净空。"""
    tests = []
    for i, (x, key) in enumerate(group):
        if i:
            assert group[i - 1][0] < x
        heights = {j: a * (x - s) for j, (a, s) in roof.items()}
        h = heights[key]
        assert h > x * floor > 0
        assert all(t > h for j, t in heights.items() if j != key)
        tests.append((x, h - x * floor))
        stats["冻结行严格胜者"] += 1
    for sample in (tests, [(-1 / x, h / x) for x, h in tests]):
        for (a, x), (b, y), (c, z) in combinations(sample, 3):
            assert 16 * ((c - b) * x + (b - a) * z) < y * (c - a)
            stats["变换前后的严格三点比较"] += 1
        # 同一窗口内核对投影次序。
        assert all(x < y for (x, _), (y, _) in zip(sample, sample[1:]))


def sharp_table(m):
    """实现深度二的端口替换，所有旧行均重新求真胜者。"""
    if m == 1:
        return [F(1), F(1)], [(F(1), [0]), (F(2**12), [1])], [
            (F(1, 2), [(F(3), 0)]), (F(1, 2), [(F(3 * 2**12), 1)])]
    slopes, ports, rows = sharp_table(m - 1)
    end = max(x for _, group in rows for x, _ in group)
    target = [x / end for x, _ in ports]
    assert all(b > 256 * a for a, b in zip(target, target[1:]))
    # 保留旧的严格比较，分母按已构造表中的最大位长留出余量。
    bits = max(r.denominator.bit_length() + r.numerator.bit_length()
               for r in target + list(slopes) + [x for _, group in rows for x, _ in group])
    delta = power(-6 * bits - 20)
    xi = delta * target[0] ** 2
    high = F(m)
    merged, starts, result = [], [], []
    for t in (F(1), 2**16 * high / (delta * target[0])):
        offset = len(merged)
        merged.extend(slopes)
        first = len(merged)
        h = delta * t / high
        new = []
        for i, (a, (_, old)) in enumerate(zip(target, ports)):
            s = h * (a - xi / a) / (1 + delta * a / high)
            key = first + i
            merged.append(high + delta * a)
            assert merged[key] * s == delta * t * (a - xi / a)
            starts.append((s, [v + offset for v in old] + [key]))
            new.append((t * (1 + xi / a**2), key))
        for floor, group in rows:
            result.append((floor, [(x * h / end, key + offset) for x, key in group]))
        result.append((high, new[::-1]))
    return merged, starts, result


def check_frozen():
    for m in (1, 2, 3, 4):
        slopes, ports, rows = sharp_table(m)
        origin = {key: x for x, group in ports for key in group}
        assert len(origin) == len(slopes)
        last = {key: group[-1][0] for _, group in rows for _, key in group}
        assert len(last) == len(slopes) == sum(len(g) for _, g in rows)
        for floor, group in rows:
            start, end = group[0][0], group[-1][0]
            assert all(x < start or end < x for x, _ in ports)
            roof = {key: (a, origin[key]) for key, a in enumerate(slopes)
                    if origin[key] < start <= last[key]}
            check_row(group, roof, floor)
    # 面片横跨多个窗时，只有投影端点所在的窗能按局部边收费。
    cells = [(4 * i, 4 * i + 2) for i in range(15)]
    for a, b in combinations(range(-2, 62), 2):
        partial = [(x, y) for x, y in cells if x < b and y > a and (x < a or y > b)]
        assert len(partial) <= 2
        stats["局部边的窗口计费"] += 1


def minimum(lines, t):
    return min(value(line, t) for line in lines)


def vertices(lines, length):
    return sorted({u for x, y, _ in diagram(lines, F(0), length) for u in (x, y)})


def bucket(lines, length, eps):
    """从整段有效的非负截距及非负斜率中选择支撑，再核查连续误差。"""
    chosen = {}
    for a, h in lines:
        assert a >= 0 and h >= 0
        if not h:
            key, order = (0,), a
        elif a * length <= 128 * h:
            key, order = (1, (a * length / h) // eps), h
        else:
            width = power(level(h / a))
            key, order = (2, width, (h / a) // (eps * width)), a
        chosen[key] = min((order, (a, h)), chosen.get(key, (order, (a, h))))
    keep = [line for _, line in chosen.values()]
    for t in set(vertices(lines, length) + vertices(keep, length)):
        assert minimum(lines, t) <= minimum(keep, t) <= (1 + eps) * minimum(lines, t)
        stats["近似包络端点"] += 1
    return keep


@dataclass
class Gap:
    start: F
    end: F
    low: list
    high: list

    def val(self, side, x):
        if side == 1:
            return minimum(self.high, x)
        return max(value(line, x) for line in self.low)

    def width(self, x):
        return self.val(1, x) - self.val(-1, x)

    def corners(self):
        out = {self.start, self.end}
        for lines in (self.high, [(-a, -b) for a, b in self.low]):
            out.update(x for x, _, _ in diagram(lines, self.start, self.end))
        return sorted(out)

    def active(self, side):
        lines = self.high if side == 1 else self.low
        signed = [(side * a, side * b) for a, b in lines]
        return {(side * a, side * b): (x + y) / 2
                for x, y, (a, b) in diagram(signed, self.start, self.end)}


def group_counts(gaps, side):
    records = defaultdict(list)
    pieces = defaultdict(list)
    cells = {}
    for i, g in enumerate(gaps):
        d = g.end - g.start
        v = g.val(side, g.end) / d
        top = max(side * (g.val(side, x) - v * (x - g.start)) for x in g.corners())
        for line, q in g.active(side).items():
            m, a = line
            if m <= 0:
                continue
            pieces[line].append((i, q))
            slope = side * (m - v)
            h = side * (m * g.start + a)
            if slope <= 0 or h <= 0 or h * 128 >= slope * d:
                continue
            if side < 0 and 2 * m <= v:
                continue
            assert 0 < h <= top
            records[line].append((i, h, top))
    for (m, a), entries in pieces.items():
        for (i, qi), (j, qj) in combinations(entries, 2):
            p, r = gaps[i], gaps[j]
            if side == 1:
                for g in gaps[i:j]:
                    assert qj > g.end
                    assert all(m * x + a >= g.val(1, x) for x in g.corners())
                    assert m * (g.end - r.start) <= g.val(1, g.end)
                    stats["上沿顺行"] += 1
            else:
                for g in gaps[i + 1:j + 1]:
                    assert qi > g.end
                    assert all(m * x + a <= g.val(-1, x) for x in g.corners())
                    assert m * (g.end - p.start) >= g.val(-1, g.end)
                    stats["下沿逆行"] += 1
    for (m, _), entries in records.items():
        for past, now in zip(entries, entries[1:]):
            if side < 0:
                past, now = now, past
            p, old, _ = past
            i, h, top = now
            x, y = gaps[p].start, gaps[i].start
            assert 128 * old < m * abs(x - y) <= h < 2 * m * abs(x - y)
            stats["上沿右移" if side > 0 else "下沿左移"] += 1
            if 64 * h < top:
                key = branch(x, y)
                assert cells.setdefault(key, i) == i
                stats["分岔格目标唯一"] += 1
    assert len(cells) <= max(0, 2 * len(gaps) - 2)


def interpolate(g, eps, eta):
    a, b = g.start, g.end
    corners = g.corners()
    peak, c = max((g.width(x), x) for x in corners)
    assert peak > 0 and g.val(-1, a) == 0
    knots = {a, c}
    if a < c:
        left = Gap(a, c, g.low, g.high)
        active = {s: left.active(s) for s in (-1, 1)}
        last = {s: max(row, key=row.get) for s, row in active.items()}
        v = (last[1][0] + last[-1][0]) / 2
        assert last[-1][0] <= v <= last[1][0]
        for side, row in active.items():
            chord = left.val(side, c) / (c - a)
            original, middle = [], []
            cap = side * (left.val(side, c) - v * (c - a))
            for m, z in row:
                h = side * (m * a + z)
                slope = side * (m - chord)
                if slope >= 0:
                    original.append((slope, h))
                else:
                    slope = side * (m - v)
                    assert 0 <= h <= cap <= h + slope * (c - a)
                    assert 0 <= slope * (c - a) <= cap
                    middle.append((slope, h))
            lifted = [(t + side * (chord - v), h)
                      for t, h in bucket(original, c - a, eps)] if original else []
            if middle:
                lifted.extend(bucket(middle, c - a, eps))
            knots.update(a + y for y in vertices(lifted, c - a))
        stats["共同切线段"] += 1
    # 在每个仿射小段上精确求等比下降的下一个截点。
    w = peak
    right = c
    limit = max(eta * peak, g.width(b))
    while w > limit:
        target = max(limit, (1 - eps) * w)
        for x, y in zip(corners, corners[1:]):
            if x >= c and g.width(x) > target >= g.width(y):
                right = x + (y - x) * (g.width(x) - target) / (g.width(x) - g.width(y))
                break
        assert g.width(right) == target
        knots.add(right)
        w = target
        stats["等比尾段"] += 1
    # 末端的正宽度平台也可保留。
    if g.width(b) >= eta * peak:
        right = b
        knots.add(right)
    grid = sorted(set(corners) | {right})
    area = tail = F(0)
    for x, y in zip(grid, grid[1:]):
        part = (y - x) * (g.width(x) + g.width(y)) / 2
        area += part
        if x >= right:
            tail += part
    assert b - right <= eta * (b - c)
    assert tail <= 2 * eta**2 * area
    ordered = sorted(knots)
    for x, y in zip(ordered, ordered[1:]):
        for t in (x, y, *(u for u in corners if x < u < y)):
            h = ((t - x) * g.width(y) + (y - t) * g.width(x)) / (y - x)
            assert (1 - eps) * g.width(t) <= h <= g.width(t)
            stats["整带插值比较"] += 1


def section_checks(items):
    gaps = sorted(items, key=lambda g: g.start)
    clipped = []
    for i, gap in enumerate(gaps):
        corners = gap.corners()
        assert min(gap.width(x) for x in corners) >= 0
        for h in gaps[:i]:
            if gap.start < h.end:
                assert all(h.val(-1, x) >= gap.val(1, x)
                           for x in h.corners() + corners if gap.start <= x <= min(h.end, gap.end))
                stats["相叠的横投影"] += 1
        c = max(corners, key=lambda x: (gap.width(x), x))
        if c > gap.start:
            clipped.append(Gap(gap.start, c, gap.low, gap.high))
        interpolate(gap, F(1, 5), F(1, 9))
        stats["侧向通道"] += 1
    for side in (-1, 1):
        group_counts(gaps, side)
        group_counts(clipped, side)


def synthetic():
    # 同一条真段在许多通道上重复出现。上沿按正向、下沿按反向安排。
    repeated = (F(1), F(0))
    upper, lower = [], []
    for i in range(8):
        d = power(24 * i)
        size = d * 2**18
        z = F(2**11) * d
        upper.append(Gap(d, d + size, [(d / size, -d * d / size)],
                         [repeated, (F(0), z)]))
        # 先沿缓斜率离开零，达到公共真段，再切换为略陡的支撑。
        lo = [(F(1, 4), d / 4), repeated, (F(2), -F(2**13) * d)]
        lower.append(Gap(-d, size - d, lo, [(F(0), 3 * size)]))
    section_checks(upper)
    section_checks(lower)


def random_inputs(rng):
    for _ in range(100):
        data, _ = family(rng, rng.randint(8, 19))
        original = dict(enumerate(data[:-1]))
        edge = data[-1]
        lines, bands = arrangement(original, window(original))
        groups = defaultdict(list)
        for band, (start, stop) in contacts(lines, bands, edge):
            for direction, x0, x1 in ((1, stop, band.spans[-1][1]),
                                      (-1, start, band.spans[0][0])):
                if x0 == x1 or x0 in edge[:2]:
                    continue
                def translate(j):
                    return F(direction * (lines[j][2] - edge[2])), F(lines[j][3] - edge[3])

                lo = sorted({translate(j) for _, _, j, _ in band.spans})
                hi = sorted({translate(j) for _, _, _, j in band.spans})
                a, b = F(direction * x0), F(direction * x1)
                if max(value(z, a) for z in lo) == 0:
                    sign = 1
                else:
                    assert minimum(hi, a) == 0
                    lo, hi = [(-m, -c) for m, c in hi], [(-m, -c) for m, c in lo]
                    sign = -1
                groups[direction, sign].append(Gap(a, b, lo, hi))
        for group in groups.values():
            section_checks(group)


def monotone_windows(rng):
    for _ in range(80):
        n = 12
        heights = sorted([F(rng.randrange(-20, 21)) for _ in range(n)], reverse=True)
        history = {}
        owners = {}
        data = []
        supports = []
        a = F(0)
        for i in range(n):
            length = power(rng.randint(-3, 5))
            w = F(rng.randrange(5))
            data.append((a, length, heights[i], w))
            for _ in range(3):
                m = F(rng.randint(1, 14))
                h = power(rng.randrange(-5, 4))
                supports.append((i, rng.randrange(i, n), (m, heights[i] + h - m * a)))
            a += length + F(1, 31)
        for i, (a, length, base, w) in enumerate(data):
            active = [line for left, right, line in supports if left <= i <= right]
            hull = diagram(active, a, a + length)
            cap = minimum(active, a + length) - base
            for _, _, line in hull:
                m, z = line
                h = m * a + z - base
                r = h / (m + w)
                assert h > 0
                if m <= w or r >= length:
                    continue
                if line in history:
                    p = history[line]
                    x, _, prev, _ = data[p]
                    if 2 * (prev - base) < h:
                        assert r / 6 < a - x <= 2 * r
                        stats["横距分岔"] += 1
                    else:
                        assert h / 2 <= prev - base <= h
                        if 32 * h < cap:
                            key = branch(prev, base)
                            assert owners.setdefault(key, i) == i
                        stats["高度分岔"] += 1
                history[line] = i


def main():
    rng = Random(444448)
    check_frozen()
    monotone_windows(rng)
    synthetic()
    random_inputs(rng)
    for item in ("上沿顺行", "下沿逆行", "上沿右移", "下沿左移", "分岔格目标唯一",
                 "横距分岔", "高度分岔", "等比尾段", "相叠的横投影"):
        assert stats[item], item
    print("三点比较、通道次序和联合插值的有理数复核通过")
    for key in sorted(stats):
        print(f"{key} {stats[key]:,}")


if __name__ == "__main__":
    main()
