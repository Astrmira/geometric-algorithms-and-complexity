"""复核第 1478、1479 篇的森林势、逐点删去以及抽样计数。"""
from itertools import combinations, permutations


def scan(entries, reverse_ties=False):
    # 非空区间由右端点索引。点编号使用原始时间，子表不重编号。
    marks = []
    used = set()
    active = {}
    loads = {}
    for t, (x, y) in enumerate(entries, 1):
        marks.append((x, y))
        active = {v: (max(y, l) if y < v else l) for v, l in active.items()}
        short = sorted((v for v in active if v < y), reverse=True)
        roots = []
        for v in short:
            if not roots or v <= active[roots[-1]]:
                roots.append(v)
        if roots:
            height = max(loads[v] for v in roots)
            tallest = sorted((v for v in roots if loads[v] == height), reverse=reverse_ties)
            for v in tallest[:2]:
                assert v not in used and v < y
                marks.append((x, v))
                used.add(v)
                del active[v]
        active[y] = 0
        loads = {}
        for v in sorted(active):
            inside = [u for u in loads if active[v] < u]
            assert all(active[u] >= active[v] for u in inside)
            loads[v] = 1 + max((loads[u] for u in inside), default=0)
        assert sum(1 << h for h in loads.values()) <= 2*t
    return marks


def verify(entries, reverse_ties):
    marks = scan(entries, reverse_ties)
    assert len({v for _, v in marks}) == len(entries)
    assert all(sum(1 for t, _ in marks if t == x) <= 3 for x, _ in entries)
    counts = 0
    for t in range(1, len(entries)+1):
        for _, a in entries:
            missed = sum(
                y >= a and not any(x < r <= t and a <= c <= y for r, c in marks)
                for x, y in entries[:t]
            )
            assert (1 << missed) <= 2*t
            counts += 1
    return counts


def misses(i, subset, cutoff, a):
    x, y = i
    return x <= cutoff and y >= a and not any(
        x <= r <= cutoff and a <= c <= y for r, c in scan(subset)
    )


def deletion_counts(entries):
    trials = 0
    for size in range(1, len(entries)+1):
        for t, a in entries:
            left = sum(
                misses(i, tuple(v for v in sample if v != i), t, a)
                for sample in combinations(entries, size) for i in sample
            )
            right = sum(
                misses(i, sample, t, a)
                for sample in combinations(entries, size-1)
                for i in entries if i not in sample
            )
            assert left == right
            trials += 1
    return trials


def main():
    scans = checks = trials = removed = 0
    for n in range(1, 8):
        for order in permutations(range(1, n+1)):
            entries = tuple(enumerate(order, 1))
            for reverse in (False, True):
                scans += 1
                checks += verify(entries, reverse)
            if n <= 5:
                trials += deletion_counts(entries)
    for r in range(1, 42):
        order = tuple(v for j in range(1, r+1) for v in (j, 2*r+1-j))
        entries = tuple(enumerate(order, 1))
        for i in entries[::2]:
            assert misses(i, tuple(v for v in entries if v != i), 2*r, 1)
            removed += 1
    print("包含森林扫描、严格晚到查询、删点计数等式、交错排列删去低点", scans, checks, trials, removed)


if __name__ == "__main__":
    main()
