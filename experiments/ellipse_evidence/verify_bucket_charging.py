"""用精确整数与有理数检查笔记 36a 的分区、护卫点与前缀计数。"""

from fractions import Fraction as F
from itertools import combinations


def dyadic(exponent):
    return F(2) ** exponent


def row(value):
    """返回正有理数所在的二进高度行，避免使用浮点对数。"""
    guess = value.numerator.bit_length() - value.denominator.bit_length()
    return guess - (value < dyadic(guess))


def inside(point, horn):
    x, y = point
    a, b = horn
    return x < a and 0 < y <= b / 4 and y > (b / a) * (a - x)


def check_partition():
    checked = 0
    for q in (-7, -1, 0, 4):
        h = dyadic(q)
        for j in range(8):
            left = 1 + F(j, 8)
            for a in (left, left + F(1, 32), left + F(15, 128)):
                for cap in (h, F(5, 4) * h, F(255, 128) * h):
                    b = 4 * cap
                    s = b / a
                    for x in (left - F(1, 64), left, left + F(1, 64),
                              a - F(1, 128), a, a + F(1, 128)):
                        heights = (h / 2, h, h + h / 64, cap, cap + h / 128,
                                   s * (a - x), s * (a - x) + h / 128)
                        for y in heights:
                            if y <= 0:
                                continue
                            if y < h:
                                reduced = x < a and -y < s * x - b
                            elif x < left:
                                reduced = y <= cap and -x < y / s - a
                            else:
                                reduced = x < a and y <= cap
                            assert inside((x, y), (a, b)) == reduced
                            checked += 1
    return checked


def protected_star(r, j_count, window):
    gap = window + 5 * j_count + 10
    center = (F(3, 2), F(6))
    horns, main, leaves = [center], [], []
    exponent = gap
    for j in range(r):
        y = dyadic(-exponent)
        x = center[0] - y / 8
        main.append((x, y))
        for i in range(j_count):
            horns.append((x + (i + 1) * y / (32 * (j_count + 1)), 5 * dyadic(5 * i) * y))
        exponent = 2 * exponent + gap + (64 * (j_count + 1)).bit_length()
    walls = sorted({a for a, _ in horns} | {x for x, _ in main})
    d = min(v - u for u, v in zip(walls, walls[1:]))
    slopes = [b / a for a, b in horns]
    z0 = min(main[-1][1], min(slopes) * d) / 32
    guards = {(main[j][0], dyadic(5 * j_count + 1) * main[j + 1][1]) for j in range(r - 1)}
    guards.update((x, z0) for x, _ in main)
    for (a, _), s in zip(horns[1:], slopes[1:]):
        group = []
        for l in range(r - 1):
            z = z0 * dyadic(-gap * l)
            group.append((a - z / (2 * s), z))
        leaves.append(group)
        guards.update((a, p[1]) for p in group)
        guards.update((p[0], t[1]) for p, t in zip(group, group[1:]))
    points = main + [p for group in leaves for p in group] + sorted(guards)
    assert len(set(points)) == len(points)
    return horns, main, leaves, set(guards), points


def box_contains(first, second, point):
    x, y = point
    return (min(first[0], second[0]) <= x <= max(first[0], second[0])
            and min(first[1], second[1]) <= y <= max(first[1], second[1]))


def check_star(r, j_count, window):
    horns, main, leaves, guards, points = protected_star(r, j_count, window)
    traces = [{p for p in points if inside(p, horn)} for horn in horns]
    assert traces[0] == set(main)
    assert len(points) == r + j_count*r*(r-1) + (r-1) + r + j_count*r*(r-2) + j_count*r*(r-1)
    assert all(F(3, 4) < x < 2 and y > 0 for x, y in points)
    for idx, tr in enumerate(traces[1:]):
        j = idx // j_count
        expected = {main[j], *leaves[idx]}
        assert expected == tr
    assert all(r <= len(tr) < 2*r for tr in traces)
    max_inter = max(len(t & u) for t, u in combinations(traces, 2))
    assert max_inter <= 1
    assert not any(tr & guards for tr in traces)
    for p in main:
        lower = {row(b/4) for a, b in horns[1:] if inside(p, (a, b))}
        assert len(lower) == j_count and max(lower) <= -5
    rows = sorted(row(y) for _, y in main)
    assert all(v-u > window for u, v in zip(rows, rows[1:]))

    # 两个不同高度的迹点，只要最小包围盒含有范围外的护卫点，就不可能同属合法矩形。
    pairs = 0
    for tr in traces:
        foreign = guards - tr
        for p, t in combinations(sorted(tr), 2):
            if p[1] == t[1]:
                continue
            assert any(box_contains(p, t, g) for g in foreign)
            pairs += 1
        assert len({p[1] for p in tr}) == r
    assert len({p[1] for p in points}) <= 3*r-2
    buckets = [row(b/4) for _, b in horns]
    density = 0
    for point in points:
        counts = {}
        for bucket, trace in zip(buckets, traces):
            if point in trace:
                counts[bucket] = counts.get(bucket, 0) + 1
        density += max(counts.values(), default=0)
    assert density >= j_count*r*(r-1)
    excess = max_rectangle_excess(points, guards)
    assert excess == 1
    return len(points), len(horns), max_inter, pairs, excess


def max_rectangle_excess(points, guards):
    """在压缩坐标上精确求所有矩形的最大差值，普通点计正一、护卫点计负一。"""
    xs = {x: i for i, x in enumerate(sorted({x for x, _ in points}))}
    ys = {y: i for i, y in enumerate(sorted({y for _, y in points}))}
    matrix = [[0]*len(xs) for _ in ys]
    for x, y in points:
        matrix[ys[y]][xs[x]] += -1 if (x, y) in guards else 1
    maximum = 0
    for lo in range(len(ys)):
        sums = [0]*len(xs)
        for hi in range(lo, len(ys)):
            current = 0
            for col, value in enumerate(matrix[hi]):
                sums[col] += value
                current = max(0, current + sums[col])
                maximum = max(maximum, current)
    return maximum


def check_row_windows():
    """枚举有大间隔的非空行，验证空档前缀以及见证点可参与的类别数。"""
    checked = 0
    for levels in ((-75, -5, 0, 1, 87), (-8,), (-90, -89, -2, 1, 100)):
        for width in range(1, len(levels)+1):
            assigned = [set() for _ in levels]
            for start in range(len(levels)-width+1):
                end = start + width-1
                for q in range(levels[start], levels[end]+1):
                    if q in levels:
                        label = ('行', levels.index(q))
                    else:
                        rank = sum(k < q for k in levels)
                        label = ('空档', rank)
                        cap = F(3,2)*dyadic(q)
                        assert all((F(7,4)*dyadic(k) <= cap) == (k < q) for k in levels)
                    for i in range(start, end+1):
                        if levels[i] <= q:
                            assigned[i].add(label)
                            checked += 1
            assert max(map(len, assigned)) <= 2*width-1
    return checked


def check_prefixes():
    count = 0
    for n in range(2, 54):
        for depth in range(1, 6):
            b = 2
            while b**depth < n:
                b += 1
            blocks = []
            for level in range(depth):
                width = b ** (depth - level)
                for left in range(0, n, width):
                    for t in range(1, b + 1):
                        blocks.append((left, min(n, left + t * (width // b))))
            blocks.extend((p, p+1) for p in range(n))
            assert max(sum(l <= p < u for l, u in blocks) for p in range(n)) <= b*depth + 1
            for end in range(1, n+1):
                p, left = end - 1, 0
                pieces = []
                for level in range(depth):
                    step = b**(depth-level-1)
                    split = left + ((p-left)//step)*step
                    if split != left:
                        pieces.append((left, split))
                    left = split
                pieces.append((p, p+1))
                assert len(pieces) <= depth+1 and all(piece in blocks for piece in pieces)
                assert [idx for l, u in pieces for idx in range(l,u)] == list(range(end))
                count += 1
    return count


if __name__ == "__main__":
    print(f"单桶分区精确比对通过，共 {check_partition()} 个边界与内点组合。")
    print(f"前缀分解及点重复数检查通过，共 {check_prefixes()} 个前缀。")
    print(f"非空行窗口与空档类别检查通过，共 {check_row_windows()} 个指定点与类别组合。")
    for r, j_count, window in [(2, 1, 5), (3, 3, 9), (4, 2, 12), (5, 2, 10), (5, 3, 81)]:
        n, m, cross, pairs, excess = check_star(r, j_count, window)
        print(f"护卫构造通过：层重 {r}，低桶数 {j_count}，窗口 {window}，"
              f"{n} 点、{m} 个范围，最大两两交集 {cross}，核验跨高度点对 {pairs} 个，所有矩形的最大差值 {excess}。")
