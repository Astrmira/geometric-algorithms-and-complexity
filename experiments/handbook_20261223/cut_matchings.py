"""逐割线匹配、二值前缀回溯与矩形覆盖权的有限核验。"""

from itertools import permutations
from random import Random


def build_steps(order, reverse):
    """在两条全序之间生成一次最短的相邻交换表。"""
    a = list(range(len(order)))
    steps = []
    for seq in (order, tuple(reversed(range(len(order))))):
        length = len(seq)
        for t in range(length):
            dest = length - t - 1 if reverse else t
            start = a.index(seq[dest])
            for offset in range(abs(start - dest)):
                i = start + offset if reverse else start - 1 - offset
                steps.append((i, a[i], a[i + 1]))
                a[i], a[i + 1] = a[i + 1], a[i]
        assert tuple(a) == seq
        if seq is order:
            midway = len(steps)
    assert len(steps) == length * (length - 1) // 2
    assert len({(x, y) for _, x, y in steps if x < y}) == len(steps)
    return steps, midway


def match_size(edges):
    """用独立增广路径计算二分图的最大匹配。"""
    adj = {}
    for a, b in edges:
        adj.setdefault(a, []).append(b)
    occ = {}

    def augment(a, seen):
        for b in adj[a]:
            if b in seen:
                continue
            seen.add(b)
            if b not in occ or augment(occ[b], seen):
                occ[b] = a
                return True
        return False

    return sum(augment(a, set()) for a in adj)


def check_sort(order, steps, midway, edges, counts, prefer_right):
    n = len(order)
    arr = list(range(n, 0, -1))
    log = []
    for i, a, b in steps:
        blocked = (a, b) in edges
        log.append((i + 1, blocked, min(arr[i], arr[i + 1]), max(arr[i], arr[i + 1])))
        if not blocked and arr[i] > arr[i + 1]:
            arr[i], arr[i + 1] = arr[i + 1], arr[i]

    inversions = sum(a > b for i, a in enumerate(arr) for b in arr[i + 1:])
    assert inversions >= len(edges)
    loss = 0
    for cut in range(1, n):
        counts[1] += 1
        d = sum(a > n - cut for a in arr[:n - cut])
        loss += d
        left = n - cut
        pos = [left]
        for gap, blocked, v, u in reversed(log):
            if not blocked and gap == left:
                if v > n - cut or (prefer_right and u > n - cut):
                    left += 1
                else:
                    left -= 1
            pos.append(left)
        pos.reverse()
        assert d == min(pos[0], cut) - sum(a > b for a, b in zip(pos, pos[1:]))
        j = pos[midway]
        start, mid = set(range(cut)), set(order[:j])
        core = start & mid
        deleted, shifts = set(), {}
        current = set(range(pos[0]))
        for step, (i, a, b) in enumerate(steps):
            new = pos[step + 1]
            if (a, b) in edges and new == i + 1:
                assert step >= midway and pos[step] == new
                current.remove(a)
                current.add(b)
                shifts[a] = b
            elif new == pos[step] - 1:
                assert new == i + 1
                current.remove(a)
                if step >= midway:
                    deleted.add(a)
            elif new == pos[step] + 1:
                assert new == i + 1
                current.add(b)
            if step + 1 == midway:
                assert current == mid
        assert current == set(range(cut, n))
        assert core - deleted <= shifts.keys()
        witnesses = {shifts[a] for a in core - deleted} - (start | mid)
        assert len(witnesses) >= d
        available = [(a, b) for a, b in edges if a in core and b not in start | mid]
        local = match_size(available)
        assert d <= len(witnesses) <= local
        counts[2] += d > 0
        counts[3] += local == d > 0
        counts[4] += local > d
    assert inversions <= 2 * loss
    counts[0] += 1


def exhaustive():
    counts = [0] * 5
    for n in range(2, 6):
        for order in permutations(range(n)):
            rank = {v: i for i, v in enumerate(order)}
            both = [build_steps(order, r) for r in (False, True)]
            for role in range(1 << n):
                eligible = [(a, b) for a in range(n) if role >> a & 1
                            for b in range(a + 1, n) if not (role >> b & 1) and rank[a] < rank[b]]
                for mask in range(1 << len(eligible)):
                    edges = {p for i, p in enumerate(eligible) if mask >> i & 1}
                    for t, (steps, midway) in enumerate(both):
                        check_sort(order, steps, midway, edges, counts, bool(t))
    print("两至五个标号全枚举的排序、割线、正位移、匹配取等、匹配有余量", *counts)


def larger():
    rng = Random(1473)
    counts = [0] * 5
    for _ in range(700):
        n = rng.randrange(6, 30)
        order = list(range(n))
        if rng.randrange(4):
            rng.shuffle(order)
        order = tuple(order)
        rank = {v: i for i, v in enumerate(order)}
        role = rng.randrange(1, 1 << n)
        density = rng.randrange(1, 11)
        edges = {(a, b) for a in range(n) if role >> a & 1
                 for b in range(a + 1, n) if not (role >> b & 1) and rank[a] < rank[b]
                 and rng.randrange(10) < density}
        for flag in (False, True):
            steps, midway = build_steps(order, flag)
            check_sort(order, steps, midway, edges, counts, flag)
    print("六至二十九个标号的排序、割线、正位移、匹配取等、匹配有余量", *counts)


if __name__ == "__main__":
    exhaustive()
    larger()
