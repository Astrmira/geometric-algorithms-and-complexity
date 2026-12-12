"""用整数核验公共阻挡点池、重路径、跨请求匹配和文献条带计数。"""

from bisect import bisect_left
from dataclasses import dataclass
from itertools import combinations, permutations
from random import Random


@dataclass
class Node:
    lo: int
    hi: int
    pool: tuple = ()
    children: tuple = ()


def sweep(order, b):
    """输入为按激活次序给出的横秩。每个快照只记录当时的活叶。"""
    n = len(order)
    s = max(1, b // 4)
    if b < 4:
        nodes = []

        def balanced(lo, hi):
            i = len(nodes)
            nodes.append(Node(lo, hi))
            if hi == lo:
                nodes[i].pool = (lo,)
            else:
                mid = (lo + hi) // 2
                nodes[i].children = (balanced(lo, mid), balanced(mid + 1, hi))
            return i

        balanced(0, n - 1)
        leaves = {v.lo: i for i, v in enumerate(nodes) if not v.children}
        return nodes, [tuple(leaves[x] for x in order[:t]) for t in range(n + 1)]

    nodes = [Node(0, n - 1)]
    live = {0: []}
    snapshots = [()]
    for t, x in enumerate(order, 1):
        i = next(i for i in live if nodes[i].lo <= x <= nodes[i].hi)
        xs = live[i]
        xs.insert(bisect_left(xs, x), x)
        if len(xs) == s and not nodes[i].pool:
            nodes[i].pool = tuple(xs)
        if len(xs) == 2 * s:
            mid = xs[s - 1]
            j = len(nodes)
            nodes[i].children = (j, j + 1)
            nodes.extend([Node(nodes[i].lo, mid, tuple(xs[:s])),
                          Node(mid + 1, nodes[i].hi, tuple(xs[s:]))])
            del live[i]
            live[j], live[j + 1] = xs[:s], xs[s:]
        snapshots.append(tuple(live) if t >= s else ())
    return nodes, snapshots


def heavy_paths(nodes):
    leaves, head, depth = {}, {0: 0}, {0: 0}
    for i in reversed(range(len(nodes))):
        leaves[i] = sum(leaves[j] for j in nodes[i].children) or 1
    for i, v in enumerate(nodes):
        if not v.children:
            continue
        heavy = max(v.children, key=leaves.get)
        for j in v.children:
            head[j] = head[i] if j == heavy else j
            depth[j] = depth[i] + (j != heavy)
    for i, v in enumerate(nodes):
        h = nodes[head[i]]
        assert h.lo <= v.lo <= v.hi <= h.hi
        assert (1 << depth[i]) <= leaves[0]
    for i, j in combinations(set(head.values()), 2):
        if depth[i] == depth[j]:
            assert nodes[i].hi < nodes[j].lo or nodes[j].hi < nodes[i].lo
    return head, depth


def check_windows(order, b, exhaustive, rng):
    n, s = len(order), max(1, b // 4)
    nodes, snapshots = sweep(order, b)
    assert sum(bool(v.pool) for v in nodes) <= 2 * (n // s)
    assert all(len(v.pool) in (0, s) for v in nodes)
    heavy_paths(nodes)
    active, verified = set(), 0
    for t, live in enumerate(snapshots):
        if t:
            active.add(order[t - 1])
        if t < b:
            continue
        intervals = ((l, h) for l in range(n) for h in range(l, n)) if exhaustive else (
            (0, n - 1), *[tuple(sorted(rng.sample(range(n), 2))) for _ in range(14)])
        for l, h in intervals:
            if sum(l <= x <= h for x in active) < b:
                continue
            eligible = [nodes[j] for j in live if l <= nodes[j].lo <= nodes[j].hi <= h]
            assert eligible and all(len(v.pool) == s and set(v.pool) <= active for v in eligible)
            verified += 1
    return verified


def check_thresholds():
    rng, exhaustive, larger = Random(3608), 0, 0
    for n in range(1, 7):
        for order in permutations(range(n)):
            for b in range(1, n + 1):
                exhaustive += check_windows(order, b, True, rng)
    for n in (16, 31, 48, 65):
        for order in (list(range(n)), list(reversed(range(n))), rng.sample(range(n), n)):
            for b in (7, 8, 9, 12, 16):
                larger += check_windows(order, b, False, rng)
    return exhaustive, larger


def check_geometry():
    points = [(x, y) for x in range(1, 20) for y in range(1, 19)]
    n = len(points)
    ranks = [sorted(range(n), key=lambda p: (points[p][axis], p)) for axis in (0, 1)]
    index = [{p: i for i, p in enumerate(row)} for row in ranks]
    b = 8
    trees = []
    for axis in (0, 1):
        activation = sorted(range(n), key=lambda p: (-points[p][1-axis], p))
        nodes, live = sweep([index[axis][p] for p in activation], b)
        head, _ = heavy_paths(nodes)
        trees.append((nodes, live, head))
    checked, outside = 0, 0
    for normalized in (False, True):
        for a in range(6, 20):
            for intercept in (range(16, 65, 4) if normalized else range(6, 19)):
                def passes_y(y):
                    return 4*y <= intercept if normalized else y < intercept
                true = {i for i, (x, y) in enumerate(points)
                        if x < a and passes_y(y) and intercept*x + a*y > a*intercept}
                t = len(true)
                if t < 8:
                    continue
                orders = [sorted(true, key=row.__getitem__) for row in index]
                start = 3*t // 4
                common = set(orders[0][:start]) & set(orders[1][:start])
                assert len(common) >= 2*start-t
                for axis in (0, 1):
                    fail = {p for p, (x, y) in enumerate(points)
                            if (not passes_y(y) if axis == 0 else x >= a)}
                    lo, hi = [index[axis][p] for p in (orders[axis][start], orders[axis][-1])]
                    if sum(lo <= index[axis][p] <= hi for p in fail) < b:
                        continue
                    nodes, live, head = trees[axis]
                    eligible = [j for j in live[len(fail)] if lo <= nodes[j].lo <= nodes[j].hi <= hi]
                    assert eligible
                    for j in eligible:
                        pool = {ranks[axis][k] for k in nodes[j].pool}
                        assert pool <= fail and pool.isdisjoint(true)
                        for p in pool:
                            x, y = points[p]
                            assert (x < a if axis == 0 else passes_y(y))
                            assert intercept*x + a*y > a*intercept
                        h = nodes[head[j]]
                        assert all(index[axis][p] < nodes[j].lo for p in common)
                        assert all(index[axis][p] < h.lo or h.lo <= index[axis][p] <= h.hi
                                   for p in common)
                        outside += sum(index[axis][p] < h.lo for p in common)
                        checked += 1
    assert checked and outside
    return checked, outside


def match(requests, parents):
    neighbors = [[i for i, h in enumerate(parents) if not h.isdisjoint(z)]
                 for z in requests]
    owner = {}

    def augment(i, seen):
        for j in neighbors[i]:
            if j in seen:
                continue
            seen.add(j)
            if j not in owner or augment(owner[j], seen):
                owner[j] = i
                return True
        return False

    for i in range(len(requests)):
        assert augment(i, set())
    assert set(owner.values()) == set(range(len(requests)))
    assert all(not parents[j].isdisjoint(requests[i]) for j, i in owner.items())


def check_matching():
    rng = Random(3638)
    n, b, r = 24, 8, 4
    parents = list(map(frozenset, combinations(range(n), 2)))
    d = min(sum(p in h for h in parents) for p in range(n))
    budget = d*(b//4)//(4*r)
    assert budget >= 2 and all(len(h) < 2*r for h in parents)
    count = 0
    for _ in range(100):
        requests = []
        for axis in (0, 1):
            by_rank = rng.sample(range(n), n)
            nodes, _ = sweep(rng.sample(range(n), n), b)
            loads = [0]*n
            for i in rng.sample(range(len(nodes)), len(nodes)):
                v = nodes[i]
                room = budget - max(loads[v.lo:v.hi+1])
                amount = rng.randrange(room + 1)
                requests.extend([frozenset(by_rank[j] for j in v.pool)]*amount)
                for j in range(v.lo, v.hi+1):
                    loads[j] += amount
        match(requests, parents)
        count += len(requests)
    return count


def check_aes():
    inside = set(range(26, 33)) | {40, 58} | set(range(66, 73))
    points = [(i, 65536+i*i if i in inside else 65536*(131+i*i)) for i in range(1, 129)]
    trace = {i for i, y in points if 65536*i+y < 130*65536}
    assert trace == inside and sum(i < 49 for i in trace) == 8
    assert sum(2*i > 65 for i in trace) == 9
    assert sum(65 < 2*i < 129 for i in trace) == 2 < 2*128//64


def check_repeated_pool():
    for s in (1, 2, 4, 9):
        for length in (3, 7, 25):
            n = (length + 1)*s
            last = tuple(range(n-s, n))
            nodes, _ = sweep([*last, *range(n-s)], 4*s)
            i = 0
            for _ in range(length):
                assert nodes[i].pool == last
                i = nodes[i].children[1]
            assert not nodes[i].children and nodes[i].pool == last


if __name__ == "__main__":
    exact, large = check_thresholds()
    geometric, outside = check_geometry()
    matching = check_matching()
    check_aes()
    check_repeated_pool()
    print(f"小排列重窗口 {exact} 个，较大实例重窗口 {large} 个。")
    print(f"实际三角形窗口的合格节点 {geometric} 个，区间外前缀关联计数 {outside}。")
    print(f"双轴路径预算下已实际匹配 {matching} 份需求；早稿条带计数为 9 与 2。")
