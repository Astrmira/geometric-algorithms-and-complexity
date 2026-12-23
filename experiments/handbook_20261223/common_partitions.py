"""复核 1088–1090 的有限计数。一般渐近界见数学证明。"""
from collections import defaultdict
from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement, permutations, product
from math import ceil
from random import Random


def prefix_weights():
    # 固定一侧的远近次序，最后一项代表在另一侧的质量。
    total = 0
    for weights in permutations((1, 2, 3, 5, 9)):
        n = sum(weights)
        for r in range(1, 5):
            for size in range(1, 5):
                numerator = 0
                for draw in product(range(5), repeat=r):
                    prob = 1
                    for i in draw:
                        prob *= weights[i]
                    numerator += prob * sum(weights[:min(min(draw), size)])
                assert (r + 1) * numerator <= n ** (r + 1)
                total += 1
    return total


def partitions():
    # 允许多线共点、平行和重复抽样。条内用不等式直接识别开格。
    base = ((1, 0), (-1, 12), (0, 6), (1, -5), (2, -15), (-2, 20))
    points = [(x, F((x * 71) % 23) - F(5, 3)) for x in range(1, 25)]
    left, right = 0, 25
    border = F(25, 2)
    floor, roof = -100, 100
    r = 3
    b = ceil(F(len(points), r * r))

    def height(line, x):
        return line[0] * x + line[1]

    checked = occupied = crossed = ends = 0
    for draw in combinations_with_replacement(base, r):
        chosen = sorted(set(draw))
        original = defaultdict(list)
        for u in points:
            x, y = u
            signature = (x < border, tuple(y < height(line, x) for line in chosen))
            xp = x + F(1, 511)
            assert all((height(g, x) - y) * (height(g, xp) - y) > 0 for g in base)
            original[signature].append(u)
        vertices = [(border, height(g, border)) for g in chosen]
        for g, h in combinations(chosen, 2):
            if g[0] != h[0]:
                x = F(h[1] - g[1], g[0] - h[0])
                if left <= x <= right:
                    vertices.append((x, height(g, x)))
        for phase in range(1, b + 1):
            grouped = []
            walls = []
            for cell in original.values():
                current = []
                for pos, (x, y) in enumerate(cell, 1):
                    current.append((x, y))
                    if (pos - phase) % b == 0:
                        xp = x + F(1, 511)
                        heights = [floor, roof] + [height(g, xp) for g in chosen]
                        lo = max(h for h in heights if h < y)
                        hi = min(h for h in heights if h > y)
                        walls.append((xp, lo, hi))
                        grouped.append(current)
                        current = []
                if current:
                    grouped.append(current)
            assert sorted(sum(grouped, [])) == points
            assert max(map(len, grouped)) <= b
            for line, peak in product(base, (1, 6, 25)):
                # 一个三角形横穿整带，其下边为给定候选线。
                def inside(p):
                    x, y = p
                    return 0 <= y - height(line, x) <= F(peak, 12) * min(x, 25 - x)

                old = sum(any(map(inside, cell)) for cell in original.values())
                actual = sum(any(map(inside, cell)) for cell in grouped)
                on_base = sum(lo < height(line, x) < hi for x, lo, hi in walls)
                at_end = sum(inside((x, y)) for x, lo, hi in walls for y in (lo, hi))
                assert old <= 2 + len(chosen) + sum(map(inside, vertices))
                assert actual - old <= on_base + at_end
                occupied += actual > old
                crossed += on_base > 0
                ends += at_end > 0
                checked += 1
    assert occupied and crossed and ends
    return checked, occupied, crossed, ends


def turn(a, b, c):
    return (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])


def windows():
    # 独立按有向面积判定角序和弦的上下关系。
    rng = Random(1089)
    tested = nested = rays = failures = 0
    for trial in range(6):
        p, q = (0, 0), (10, 0)
        while True:
            pts = [(x, 300 * x * (10 - x) + rng.randrange(300 if trial < 2 else 8000))
                   for x in range(1, 10)]
            if all(turn(*t) for t in combinations([p] + pts + [q], 3)):
                break
        for order in (1, -1):
            seq = sorted(((x if order == 1 else 10 - x), y) for x, y in pts)
            for size in (2, 3, 4):
                def strip(x):
                    return (x[0] - 1) // size

                for mask in range(1, 1 << len(seq)):
                    selected = [u for j, u in enumerate(seq) if mask >> j & 1]
                    active, sets = [], {}
                    bad = 0
                    for u in selected:
                        early = [p] + [w for w in selected if strip(w) < strip(u)]
                        late = [q] + [w for w in selected if strip(w) > strip(u)]
                        if any(turn(a, u, z) >= 0 for a, z in product(early, late)):
                            continue
                        active.append(u)
                        sets[u] = {w for w in seq if w[0] > u[0] and turn(u, w, q) <= 0
                                   and all(turn(a, u, w) <= 0 for a in early)}
                        for v in active[:-1]:
                            if strip(v) == strip(u):
                                if u not in sets[v]:
                                    bad += 1
                                    # 失败时至少出现一种三角形或弦遮挡。
                                    assert turn(v, u, q) > 0 or any(turn(a, v, u) > 0 for a in early)
                                continue
                            assert u in sets[v] and sets[u] <= sets[v]
                            nested += 1
                            for w in sets[u]:
                                assert turn(v, w, q) <= 0 and turn(v, u, w) <= 0
                                rays += 1
                    failures += bad
                    tested += 1
    assert failures and rays
    return tested, nested, rays, failures


def cuts():
    checked = 0
    for s in (7, 16, 31, 64, 127):
        fees = defaultdict(set)
        for i, j, last in combinations(range(1, s + 1), 3):
            reverse = j - i > last - j
            a, m, z = (s + 1 - last, s + 1 - j, s + 1 - i) if reverse else (i, j, last)
            b = 1 << ((z - m).bit_length() - 1)
            d = ((m + b - 1) // b) * b
            assert m <= d < z and d - a + 1 <= 3 * b
            # 端点 a 到中位 m 之间任意细条都在相同的三个块内。
            fees[reverse, b, a].add(d)
            checked += 1
        assert max(map(len, fees.values())) <= 3
    return checked


if __name__ == "__main__":
    print("抽样前缀的加权期望", prefix_weights())
    print("分割、访问增量、开墙相交、端点计费", *partitions())
    print("正反点表、窗口包含、跨线见证、同条失配", *windows())
    print("首项、中位、末项的截线选择", cuts())
    print("通过。以上仅为有限检查。")
