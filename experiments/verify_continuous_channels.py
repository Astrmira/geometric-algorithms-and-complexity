"""用原段与端点竖线独立复核连续通道的加权计数。"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations
from math import prod
from random import Random

stats = Counter()


def value(s, x):
    return s[2] * x + s[3]


def cross(a, b):
    if a[2] == b[2]:
        return None
    x = F(b[3] - a[3], a[2] - b[2])
    return x if max(a[0], b[0]) < x < min(a[1], b[1]) else None


def side(s, points):
    """分别在各条弦的两个裁剪端点比较高度。"""
    signs = set()
    for (a, u), (b, v) in combinations(points, 2):
        if a > b:
            a, b, u, v = b, a, v, u
        if a == b:
            continue
        left, right = max(a, s[0]), min(b, s[1])
        if left > right:
            continue
        for x in (left, right):
            diff = (value(s, x) - u) * (b - a) - (v - u) * (x - a)
            signs.add(int(diff > 0) - int(diff < 0))
    if not signs:
        return None
    return signs.pop() if len(signs) == 1 else 0


def path_total(lines, a, b, weights):
    """直接列转移的局部事件，独立核算出现、缺席和自由三类标签。"""
    if not lines:
        return 1
    nodes = defaultdict(list)
    for i, s in lines.items():
        if s[0] == a:
            nodes[a].append((i, weights[i][0]))
    turns = defaultdict(list)
    for i, j in combinations(lines, 2):
        x = cross(lines[i], lines[j])
        if x is None:
            continue
        if lines[i][2] < lines[j][2]:
            i, j = j, i
        turns[i].append((x, j))
        nodes[x]
    for i, s in lines.items():
        if s[1] == b:
            turns[i].append((b, None))
    total = prod(weights[i][1] for i in lines)
    for start in sorted(nodes):
        merged = Counter()
        for i, coefficient in nodes[start]:
            merged[i] += coefficient
        for i, coefficient in merged.items():
            current = lines[i]
            for end, new in turns[i]:
                if end <= start:
                    continue
                w = coefficient
                for k, s in lines.items():
                    if k == i:
                        continue
                    left, right, slope, _ = s
                    present, absent = weights[k]
                    if start <= left < end:
                        if value(s, left) < value(current, left):
                            w *= absent
                            stats["左端阻挡"] += 1
                        elif slope > current[2]:
                            w *= present + absent
                            stats["左端严格最小"] += 1
                    if start < right <= end and slope < current[2] and value(s, right) > value(current, right):
                        w *= present + absent
                        stats["右端严格最小"] += 1
                    x = cross(current, s)
                    if x is not None and start < x < end and slope < current[2]:
                        w *= absent
                        stats["中途向下"] += 1
                    if new is not None and lines[new][2] < slope < current[2]:
                        if left < end < right and value(s, end) > value(current, end):
                            w *= present + absent
                            stats["拐点严格最小"] += 1
                if new is None:
                    total += w
                    stats["结束转移"] += 1
                else:
                    nodes[end].append((new, w * weights[new][0]))
                    stats["换面转移"] += 1
    return total


def fast_total(lines, a, b, weights):
    """概率归一化后，只保存当前在每条线上的前缀总权。"""
    norm = {i: sum(weights[i]) for i in lines}
    keep = {i: F(weights[i][0], norm[i]) for i in lines}
    miss = {i: F(weights[i][1], norm[i]) for i in lines}
    live = {i: keep[i] if line[0] == a else F(0) for i, line in lines.items()}
    events = []
    for i, line in lines.items():
        for j, other in lines.items():
            if i == j:
                continue
            x = other[0]
            if line[0] <= x < line[1] and value(other, x) < value(line, x):
                events.append((x, False, i, j))
            if line[2] > other[2] and (x := cross(line, other)) is not None:
                events.append((x, True, i, j))
    for _, move, i, j in sorted(events):
        if move:
            live[j] += live[i] * keep[j]
        live[i] *= miss[j]
    ans = prod(miss.values()) + sum(live[i] for i, line in lines.items() if line[1] == b)
    return ans * prod(norm.values())


def validate(segments, a, b):
    """明确拒绝证明未包含的端点重合、平行或竖向并列。"""
    events = [x for s in segments for x in s[:2]]
    if any(s[0] >= s[1] for s in segments):
        raise ValueError("输入必须是正横向长度的线段")
    if len(set(z[2] for z in segments)) < len(segments):
        raise ValueError("本程序要求斜率互异")
    if any(value(s, x) == value(z, x) for s in segments for x in s[:2]
           for z in segments if z != s and z[0] <= x <= z[1]):
        raise ValueError("原段端点与另一条原段重合")
    events += [x for i, j in combinations(segments, 2) if (x := cross(i, j)) is not None]
    if len(events) != len(set(events)) or a in events or b in events:
        raise ValueError("横坐标事件必须分离并避开测试边界")


def dynamic(segments, points, weights):
    a, b = min(p[0] for p in points), max(p[0] for p in points)
    validate(segments, a, b)
    above, below = {}, {}
    w = 1
    for i, s in enumerate(segments):
        direction = side(s, points)
        if direction is None:
            w *= sum(weights[i])
        elif direction == 0:
            w *= weights[i][1]
        else:
            dest = above if direction == 1 else below
            dest[i] = max(s[0], a), min(s[1], b), direction * s[2], direction * s[3]
    for entries in (above, below):
        slow = path_total(entries, a, b, weights)
        assert slow == fast_total(entries, a, b, weights)
        stats["合并状态"] += 1
        w *= slow
    return w


def direct(segments, points):
    """从每个端点向目标的垂直截区间走，列出在中间真正相交的标签。"""
    stop = 0
    guards = []
    for i, s in enumerate(segments):
        if side(s, points) == 0:
            stop |= 1 << i
            continue
        for x in s[:2]:
            heights = []
            for (a, u), (b, v) in combinations(points, 2):
                if min(a, b) < x < max(a, b):
                    heights.append(u + (v - u) * F(x - a, b - a))
            if not heights:
                continue
            z = value(s, x)
            edge = min(heights) if z < min(heights) else max(heights)
            block = sum(1 << j for j, line in enumerate(segments)
                        if j != i and line[0] <= x <= line[1]
                        and min(z, edge) < value(line, x) < max(z, edge))
            guards.append((1 << i, block))
    return [not (mask & stop) and all(not (mask & bit) or (mask & block)
                                      for bit, block in guards)
            for mask in range(1 << len(segments))]


def family(rng, n):
    while True:
        endpoints = rng.sample(range(-40, 41), 2*n)
        slopes = rng.sample(range(-16, 17), n)
        segments = [(*sorted(endpoints[2*i:2*i+2]), slopes[i], rng.randrange(-130, 131))
                    for i in range(n)]
        if any(value(s, x) == value(z, x) for s in segments for x in s[:2]
               for z in segments if z != s):
            continue
        abscissas = set(endpoints)
        good = True
        for s, z in combinations(segments, 2):
            x = cross(s, z)
            if x is not None:
                if x in abscissas:
                    good = False
                    break
                abscissas.add(x)
        if good:
            return segments, abscissas


def run_trial(rng, n):
    segments, events = family(rng, n)
    weights = [(rng.randint(1, 7), rng.randint(1, 9)) for _ in segments]
    mass = [prod(weights[i][0 if mask >> i & 1 else 1] for i in range(n))
            for mask in range(1 << n)]
    query = [(F(-700, 53), rng.randint(-100, 100)), (F(701, 53), rng.randint(-100, 100))]
    if rng.randrange(2):
        query.append((F(110, 53), rng.randint(-70, 70)))
    edge = F(-1700, 53), F(1700, 53), F(1, 67), F(131, 37)
    points = sorted({edge[0], edge[1]} |
                    {x for s in segments for x in s[:2] if edge[0] < x < edge[1]} |
                    {x for s in segments if (x := cross(s, edge)) is not None})
    reps = []
    for a, b in zip(points, points[1:]):
        x = F(a + b, 2)
        while x in events:
            x = F(a + x, 2)
        reps.append((x, value(edge, x)))

    def compare(vertices):
        res = direct(segments, vertices)
        w = dynamic(segments, vertices, weights)
        assert w == sum(v for v, yes in zip(mass, res) if yes), (segments, vertices)
        stats["单凸包"] += 1
        stats["子样本"] += len(res)
        return w, res

    compare(query)
    seen = [False] * len(mass)
    found = [0] * len(mass)
    actual = 0
    for x in reps:
        w, row = compare(query + [x])
        actual += w
        for mask, yes in enumerate(row):
            found[mask] += bool(yes)
            seen[mask] |= bool(yes)
    for x, y in zip(reps, reps[1:]):
        w, row = compare(query + [x, y])
        actual -= w
        for mask, yes in enumerate(row):
            found[mask] -= bool(yes)
    assert found == seen
    assert actual == sum(w for w, yes in zip(mass, found) if yes)
    stats["连续原边"] += len(found)
    stats["成功到访"] += sum(found)


def planted():
    """七片连续折线，左右端没有单一贯穿段，额外三条段可能遮住一处换面。"""
    segments = [(F(10*i-8), F(10*i+8), -2*i, 1000+10*i*i) for i in range(7)]
    segments.extend([(F(-12), F(67), -3, 1030), (F(1), F(37), -5, F(10611,10)),
                     (F(27), F(69), -9, F(12043,10))])
    q = [(F(-1), F(0)), (F(61), F(0))]
    for t in range(1, 12):
        weights = [(t + i, 1 + 2*i) for i in range(len(segments))]
        legal = direct(segments, q)
        assert legal[(1 << 7) - 1]
        expected = sum(prod(weights[i][0 if mask >> i & 1 else 1]
                            for i in range(len(segments)))
                       for mask, ok in enumerate(legal) if ok)
        assert dynamic(segments, q, weights) == expected
        stats["七片长链"] += len(legal)


def main():
    try:
        validate([(0, 2, 0, 0), (1, 3, 1, -1)], -1, 4)
    except ValueError as error:
        assert "端点" in str(error)
    else:
        raise AssertionError("没有拒绝端点落在另一段上的退化输入")
    planted()
    rng = Random(255)
    for n in range(4, 10):
        for _ in range(14):
            run_trial(rng, n)
    assert all(stats[name] for name in ("左端阻挡", "中途向下", "拐点严格最小", "换面转移"))
    print("平面通道的加权枚举核对通过")
    for key, value_ in stats.items():
        print(f"{key} {value_:,}")


if __name__ == "__main__":
    main()
