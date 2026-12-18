"""用网格、离散排列和整数系数复核笔记 575 至 577 的计数。"""

from collections import Counter
from itertools import combinations_with_replacement, permutations, product
from math import factorial, prod
from random import Random


def grid(cells, marked, counts, leaves=None):
    """纵边为红，横边为蓝。内部另加缺口时不挖去相邻的格子。"""
    corners = Counter((x + i, y + j) for x, y in cells for i, j in product(range(2), repeat=2))
    stops = {v for v in corners if corners[v] != 4} | marked
    sides = {}
    for x, y in cells:
        for e in ((0, x, y), (0, x + 1, y), (1, x, y), (1, x, y + 1)):
            sides.setdefault(e, []).append((x, y))
    inner = {e for e in sides if len(sides[e]) == 2}
    intervals = [[], []]
    red_id = {}
    for color, x, y in sorted(inner):
        if (x, y) not in stops:
            continue
        line = []
        while (color, x, y) in inner:
            line.append((color, x, y))
            x, y = x + color, y + 1 - color
            if (x, y) in stops:
                break
            if color == 0:
                red_id[x, y] = len(intervals[0])
        assert (x, y) in stops
        intervals[color].append(line)
    red, blue = intervals
    assert Counter(e for line in red + blue for e in line) == Counter(inner)
    words = [tuple(red_id[x, y] for _, x, y in line[1:]) for line in blue]
    assert all(len(set(w)) == len(w) for w in words)

    if leaves is not None:
        for line in red + blue:
            assert len({leaves[x, y] for _, x, y in line[1:]}) <= 1
        counts["逐室核对的间隔"] += len(red) + len(blue)

    def cuts(active, extend):
        cut = {e for i in active for e in red[i]}
        for line, w in zip(blue, words):
            for path, order in ((line, w), (line[::-1], w[::-1])):
                for i, e in enumerate(path):
                    cut.add(e)
                    if i < len(order) and order[i] in extend:
                        break
        return cut

    def blocks(cut):
        graph = {v: set() for v in cells}
        for e in inner - cut:
            a, b = sides[e]
            graph[a].add(b)
            graph[b].add(a)
        result = []
        seen = set()
        for v in cells:
            if v in seen:
                continue
            stack = [v]
            part = {v}
            while stack:
                new = graph[stack.pop()] - part
                stack.extend(new)
                part.update(new)
            xx, yy = zip(*part)
            assert (max(xx) - min(xx) + 1) * (max(yy) - min(yy) + 1) == len(part)
            seen.update(part)
            result.append(part)
        border = sum(4 * len(s) - sum(len(graph[v]) for v in s) for s in result)
        assert border == sum(len(sides[e]) for e in sides.keys() - inner) + 2 * len(cut)
        assert border == sum(2 * (len({x for x, _ in s}) + len({y for _, y in s})) for s in result)
        return result

    all_red = set(range(len(red)))
    if len(red) <= 6:
        states = [{i for i in all_red if mask >> i & 1} for mask in range(1 << len(red))]
    else:
        states = [set(), all_red, {i for i in all_red if i % 2}]
    for active in states:
        old = blocks(cuts(active, active))
        if not active:
            assert all(len({y for _, y in s}) == 1 for s in old)
        if active == all_red:
            assert all(len({x for x, _ in s}) == 1 for s in old)
        for r in all_red - active:
            after = active | {r}
            common = blocks(cuts(after, active))
            new = blocks(cuts(after, after))
            a = len(common) - len(old)
            b = len(common) - len(new)
            assert a == len({i for i, s in enumerate(old) if any(s.issuperset(sides[e]) for e in red[r])})
            assert b >= 0
            assert all(sum(s <= u for u in old) == sum(s <= v for v in new) == 1 for s in common)
            assert all(len({x for x, _ in v}) == len({x for x, _ in s})
                       for v in new for s in common if s <= v)
            hits = sum(not active.intersection(w[:w.index(r)])
                       for word in words if r in word for w in (word, word[::-1]))
            assert a <= 1 + hits
            counts["单次插入"] += 1
            counts["拆分"] += a
            counts["合并"] += b
            counts["纪录数超过跨块次数"] += hits > a - 1
    counts["网格"] += 1


def coefficients(words, positions, counts):
    """独立穷举最优次序、带重数的合法选择和复制列后的积和式。"""
    q = len(words)
    suffixes = [w[i:] for i, w in zip(positions, words)]
    demand = Counter(s[0] for s in suffixes)
    z = sum(Counter(a) == demand for a in product(*suffixes))
    columns = list(demand.elements())
    permanent = sum(all(columns[k] in suffixes[i] for i, k in enumerate(perm))
                    for perm in permutations(range(q)))
    assert permanent == z * prod(factorial(c) for c in demand.values())

    def records(order):
        rank = {e: i for i, e in enumerate(order)}
        return sum(rank[e] == min(rank[f] for f in w[:j + 1])
                   for w in words for j, e in enumerate(w))

    best = min(records(order) for order in permutations(sorted(set().union(*words))))
    extra = best - sum(i + 1 for i in positions) - q
    if extra > 0:
        # 以 11/4 严格上界自然常数，避免浮点比较。
        assert 11**extra <= 4**extra * z
        counts["需用对数项"] += 1
    counts["指定重数表"] += 1
    counts["多种选择"] += z > 1


if __name__ == "__main__":
    totals = Counter()
    square = list(product(range(3), repeat=2))
    for mask in range(1, 1 << len(square)):
        grid({c for i, c in enumerate(square) if mask >> i & 1}, set(), totals)
    rng = Random(577)
    for _ in range(100):
        cells = set(product(range(7), range(6)))
        cells.difference_update(rng.sample(sorted(cells), rng.randrange(6)))
        grid(cells, set(rng.sample(list(product(range(1, 7), range(1, 6))), 4)), totals)
    for colors in product(range(3), repeat=6):
        leaves = dict(zip(product(range(1, 4), range(1, 3)), colors))
        # 每处变化只在一端作记号，同一处记号同时打断两色。
        marked = {(x, y) for (x, y), c in leaves.items()
                  if any(leaves.get(v, c) != c for v in ((x + 1, y), (x, y + 1)))}
        grid(set(product(range(4), range(3))), marked, totals, leaves)
    print("红蓝切口和分块复核通过", dict(totals))
    choices = [w for k in (1, 2, 3) for w in permutations(range(3), k)]
    for group in combinations_with_replacement(choices, 3):
        for marks in product(*(range(len(w)) for w in group)):
            coefficients(group, marks, totals)
    for n in (5, 6, 7):
        line = tuple(range(n))
        coefficients([line[i:] + line[:i] for i in range(n)], [0] * n, totals)
    # 此例的每种次序至少需要十三次纪录，超过位置和加表数。
    witness = [[0, 1, 4, 2, 5, 3], [1, 3, 5, 4, 2, 0], [2, 4, 0, 5, 1, 3],
               [3, 5, 0, 1, 2, 4], [4, 2, 3, 1, 0, 5], [5, 3, 4, 1, 2, 0]]
    coefficients(witness, [0] * 6, totals)
    assert totals["需用对数项"] > 0
    print("合法选择与复制列复核通过", dict(totals))
