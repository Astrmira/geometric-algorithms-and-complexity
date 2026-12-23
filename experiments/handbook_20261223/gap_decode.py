"""笔记 938、939。按原始有理交点逐格追踪，不把旧表交给解码器。"""
from collections import Counter
from fractions import Fraction as F
from functools import cache
from itertools import combinations
from random import Random


if not __debug__:
    raise RuntimeError("请保留断言")


def choices(items):
    for k in range(1, len(items) + 1):
        yield from combinations(items, k)


def model(seed, n=8):
    rng = Random(seed)
    # 横坐标限制在 (0,100)，端点横坐标与横穿点都要互异。
    while True:
        lines = [(0, 100, -1, 101), (0, -100, -1, 101)]
        for j in range(n):
            up = j % 2 == 0
            b = (rng.randrange(105, 270) if up else rng.randrange(-220, 60))
            m = (-1 if up else 1) * F(rng.randrange(70, 520), 100)
            lo = rng.choice((-1, rng.randrange(2, 51)))
            hi = rng.choice((101, rng.randrange(52, 99)))
            lines.append((m, b, lo, hi))
        lines.extend([(F(7, 10), -39, -1, 101), (F(-9, 4), 237, -1, 101)])
        if len({b for m, b, lo, hi in lines}) != len(lines):
            continue
        marks = [F(0), F(100)] + [F(t) for m, b, lo, hi in lines
                                  for t in (lo, hi) if 0 < t < 100]
        for (m, b, *_), (s, a, *_) in combinations(lines, 2):
            if m != s:
                x = F(a-b, m-s)
                if 0 < x < 100:
                    marks.append(x)
        if len(marks) == len(set(marks)):
            return lines, sorted(marks)


def verify(seed):
    n = 8
    lines, ticks = model(seed, n)
    ids = tuple(range(2, n+2))
    allids = range(len(lines))
    upper = [b >= 100 for _, b, *_ in lines]
    active = [[lo < y < hi for m, b, lo, hi in lines]
              for y in ((x+z)/2 for x, z in zip(ticks, ticks[1:]))]
    val = [[m*x+b for m, b, *_ in lines] for x in ticks]
    stats = Counter()

    @cache
    def trace(state):
        # 在跳变或首次闭合前的支持对，始终按固定起点的相对侧别计算。
        grid = []
        for u, here in enumerate(active):
            present = (0, 1) + tuple(i for i in state if here[i])
            v = val[u]
            order = lambda i: v[i]+val[u+1][i]
            roof = min((i for i in present if upper[i]), key=order)
            floor = max((i for i in present if not upper[i]), key=order)
            if grid:
                oldroof, oldfloor = grid[-1]
                for prev, nxt in ((oldroof, roof), (oldfloor, floor)):
                    if v[prev] != v[nxt]:
                        i = nxt if lines[nxt][2] == ticks[u] else prev
                        assert ticks[u] in lines[i][2:]
                        return grid, ("跳", i)
            if order(roof) <= order(floor):
                return grid, ("合", floor)
            grid.append((roof, floor))
            if val[u+1][roof] == val[u+1][floor]:
                return grid, ("合", floor)
        return grid, ("末", None)

    def groups(orig, g):
        grid, _ = trace(orig)
        out = {}
        for i in ids:
            if i == g or i in orig:
                continue
            for k, (roof, floor) in enumerate(grid[:-1], 1):
                v = val[k]
                if v[i] == v[g] and v[floor] < v[g] < v[roof] and active[k][i]:
                    key = (upper[i], val[0][i] > val[0][g])
                    out.setdefault(key, []).append(i)
        return out

    @cache
    def candidates(new, g, side):
        grid, stop = trace(new)
        on_top, starts_above = side
        choices = set()
        if stop[0] == "跳":
            choices.add(stop[1])
        for k in range(1, len(grid)):
            i = grid[k][0 if on_top else 1]
            if val[k][i] == val[k][g] and (val[k-1][i] > val[k-1][g]) == starts_above:
                choices.add(i)
                break
        return frozenset(choices)

    @cache
    def decode(new, g, side, size):
        if not size:
            return {frozenset()}
        result = set()
        for i in candidates(new, g, side):
            if i in new:
                for s in decode(new-{i}, g, side, size-1):
                    result.add(s | {i})
        assert len(result) <= 2**size
        return result

    def star(new, size):
        removed = []
        while len(removed) < size:
            _, (kind, i) = trace(new)
            assert kind != "末" and i in new
            if not upper[i]:
                return {(i, s | frozenset(removed)) for s in
                        decode(new-{i}, i, (True, True), size-len(removed))}
            assert kind == "跳"
            stats["先读高端"] += 1
            removed.append(i)
            new = new-{i}
        return {(next(iter(s)), frozenset(removed)) for s in
                decode(new, removed[-1], (False, False), 1)}

    # 标签以三分之一概率为真，其余取单位权，乘以公共分母 3^n。
    weighted = Counter()
    for bits in range(2**n):
        orig = frozenset(i for j, i in enumerate(ids) if (bits >> j) & 1)
        here = 2**(n-len(orig))
        for g in allids:
            if g < 2 or g in orig:
                continue
            table = groups(orig, g)
            for side, actual in table.items():
                for subset in choices(actual):
                    chosen = frozenset(subset)
                    k = len(chosen)
                    new = orig | chosen
                    assert chosen in decode(new, g, side, k)
                    stats["检验"] += 1
                    stats["多项检验"] += k > 1
                    stats["双候选"] += len(candidates(new, g, side)) == 2
                    if g >= n+2:
                        weighted[g, side, k] += here
                    if g in ids and not upper[g] and side[0]:
                        # 固定中心只有在实际交点位于其自身区间时才计。
                        def both(i):
                            m, b, lo, hi = lines[g]
                            a, c, *_ = lines[i]
                            return lo < F(c-b, m-a) < hi
                        if all(both(i) for i in chosen):
                            assert (g, chosen) in star(new | {g}, k)
                            stats["整星"] += 1
                            stats["多邻"] += k > 1
                            weighted["星", None, k+1] += here
    for (_, side, k), num in weighted.items():
        assert num <= 3**n * 4**k
    stats["权和"] = len(weighted)
    return stats


if __name__ == "__main__":
    counts = Counter()
    for seed in range(24):
        counts.update(verify(91390 + seed))
    for key in ("检验", "多项检验", "双候选", "整星", "多邻", "先读高端", "权和"):
        print(key, counts[key])
        assert counts[key] > 0
