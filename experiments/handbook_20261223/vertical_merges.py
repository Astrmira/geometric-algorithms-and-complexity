"""复核 1405 的合并路径、1406 的组内计数与分条截线，全部使用有理数。"""

from collections import Counter, defaultdict, deque
from fractions import Fraction as Q
from itertools import combinations, product
from random import Random


def tree(depth, scale, shift):
    lines, rows = {}, []

    def visit(d, y, slope, height, addr):
        if not d:
            x = -1 if addr[-1] == "左" else 1
            lines[addr] = x, y, slope
            return addr, addr
        first, last = [], []
        for side, name, q in ((1, "左", 1000), (-1, "右", 2000)):
            gap = height / q
            left, right = visit(d - 1, y + gap, slope + side * gap,
                                height / 10000, addr + name)
            first.append(left)
            last.append(right)
        rows.append((y, height, slope, first[0], last[1]))
        return first[0], last[1]

    visit(depth, shift, 13 * shift - scale, scale, "")
    return lines, sorted(rows, reverse=True)


def verify_components(lines, rows):
    graph = defaultdict(list)
    blocks = {v: {v} for v in lines}
    mass = {v: Q(2 + i % 5, 2) for i, v in enumerate(lines)}
    cap = Q(1, 2)
    paths = 0
    reversals = 0
    longest = 0
    for rank, (top, height, slope, i, j) in enumerate(rows):
        if rank:
            assert top < rows[rank - 1][0] - rows[rank - 1][1]
        for key in (i, j):
            x, z, a = lines[key]
            assert z + a * x == top + slope * x
            assert top < z <= top + height / 40
            for end in (-201, 201):
                assert z + a * end >= top - height + slope * end
        assert lines[i][0] == -1 and lines[j][0] == 1
        drop = lines[i][2] - lines[j][2]
        assert drop == lines[i][1] + lines[j][1] - 2 * top
        assert drop * 80 <= height
        left, right = blocks[i], blocks[j]
        assert left.isdisjoint(right)
        # 两端的路径之外也检查中间顶点起步的路径，覆盖高度往返情形。
        extras = sorted(left | right)
        for origin in dict.fromkeys([i, j] + extras[::max(1, len(extras) // 5)]):
            queue = deque([(origin, (), (origin,))])
            seen = {origin}
            while queue:
                start, steps, trace = queue.popleft()
                for v, idx in graph[start]:
                    if v in seen:
                        continue
                    seen.add(v)
                    path = steps + (idx,)
                    route = trace + (v,)
                    assert len(set(path)) == len(path)
                    total = sum(rows[jj][1] for jj in path)
                    excess = max(rows[jj][0] for jj in path) - top
                    assert total <= excess <= lines[origin][1] - top + total / 40
                    assert abs(lines[origin][2] - lines[v][2]) * 80 <= total
                    for a, b, key in zip(path, path[1:], route[1:]):
                        assert rows[b][0] < lines[key][1] <= rows[a][0] + rows[a][1] / 40
                    reversals += any((a - b) * (b - c) < 0
                                     for a, b, c in zip(path, path[1:], path[2:]))
                    longest = max(longest, len(path))
                    paths += 1
                    queue.append((v, path, route))
            assert seen == blocks[origin]
        old = sum(min(cap, sum(mass[u] for u in b)) for b in (left, right))
        joined = left | right
        assert old - min(cap, sum(mass[u] for u in joined)) >= cap
        for v in joined:
            blocks[v] = joined
        graph[i].append((j, rank))
        graph[j].append((i, rank))
    assert len(blocks[i]) == len(lines)
    return paths, reversals, longest


def cap_pairs():
    rnd = Random(1406)
    tested = failed = 0
    for _trial in range(8):
        # 同一批基边三角形中少数点在另一点下方，故两种方向的失败都实际出现。
        base = rnd.randrange(-70, 70)
        s = rnd.randrange(-80, 80)
        points = []
        for a in range(80):
            for offset in (0, 1):
                x = 10 * a + offset + 100
                h = 1000000 - (2000 if offset == (a % 2) else 0)
                points.append((x, base + s * x + h))
        limit = 48
        traffic = Counter()
        grouped = Counter()
        for _ in range(4):
            order = list(range(len(points)))
            rnd.shuffle(order)
            load = Counter()
            for seq in (order[:52], order[52:]):
                passed = []
                excess = Counter()
                for i, j in combinations(sorted(seq), 2):
                    tested += 1
                    grouped[i, j] += Q(1, 4)
                    x, y = points[i]
                    z, a = points[j]
                    slope = Q(a - y, z - x)
                    left_ok = y - slope * x >= base
                    right_ok = y + slope * (1000 - x) >= base + s * 1000
                    assert left_ok == ((y - base) * z >= (a - base) * x)
                    assert right_ok == ((a - base - s * 1000) * (1000 - x)
                                        >= (y - base - s * 1000) * (1000 - z))
                    assert left_ok or right_ok
                    if not (left_ok and right_ok):
                        excess[i if left_ok else j] += 1
                        failed += 1
                    else:
                        passed.append((i, j))
                assert max(excess.values(), default=0) <= 1
                assert len(passed) * 4 >= len(seq)**2
                ratio = Q(limit, len(seq))
                for edge in passed:
                    traffic[edge] += ratio / 4
                    load[edge[0]] += ratio
            assert max(load.values()) <= limit
        assert all(w <= grouped[e] for e, w in traffic.items())
        assert sum(traffic.values()) >= limit * len(points) / 4
    assert failed > 0
    return tested, failed


def cuts():
    checks = 0
    for n in range(4, 11):
        depth = (n - 1).bit_length()
        for seq in product(range(3), repeat=n):
            w = sum(seq)
            if not w or max(seq) * 4 > w:
                continue
            interval = seq
            best = 0
            while len(interval) > 1:
                cut = len(interval) // 2
                l, r = interval[:cut], interval[cut:]
                best = max(best, min(sum(l), sum(r)))
                interval = l if sum(l) >= sum(r) else r
            assert best * 2 * depth >= w
            checks += 1
    return checks


if __name__ == "__main__":
    sums = [verify_components(*tree(d, Q(d + 1, 7), Q(10 - 3*d, d)))
            for d in range(2, 10)]
    assert sum(x[1] for x in sums) > 0
    print("合并路径、出现折返的路径、最长步数", sum(x[0] for x in sums),
          sum(x[1] for x in sums), max(x[2] for x in sums))
    print("组内点对与两端失败计数", *cap_pairs())
    print("分条权重和截线核验", cuts())
