"""核验同一标签共用一个方向时的逐点区间费用。"""

from fractions import Fraction as F
from itertools import product
from random import Random

from verify_slope_probes_and_guards import parts, probe, representatives, window


def contains(interval, t):
    a, b = interval
    return a < t and (b is None or t < b)


def cells(intervals):
    ends = sorted({F(0)} | {x for row in intervals for x in row if x is not None})
    return [(a + b) / 2 for a, b in zip(ends, ends[1:])] + [ends[-1] + 1]


def disjoint_count(rows):
    rows = sorted(rows, key=lambda row: (row[1] is None, row[1]))
    count, last = 0, F(0)
    for a, b in rows:
        if last is not None and a >= last:
            count += 1
            last = b
    return count


def conserved_cost(assigned, witness):
    return len({(p, t) for A, t in zip(witness, assigned) for p in A})


def hierarchy(rows, slopes):
    assignment = [None] * len(rows)
    candidates = sorted(representatives(rows))
    assert len(candidates) == disjoint_count(rows)
    def visit(indices, pivots):
        if not indices:
            return
        cut = len(pivots) // 2
        mid = pivots[cut]
        sub = [[], []]
        for i in indices:
            if contains(rows[i], mid):
                assignment[i] = mid
            else:
                sub[int(slopes[i] > mid)].append(i)
        visit(sub[0], pivots[:cut])
        visit(sub[1], pivots[cut+1:])
    visit(list(range(len(rows))), candidates)
    assert all(contains(row, t) for row, t in zip(rows, assignment))
    return assignment


def certify(rows, slopes, witness):
    choices = cells(rows)
    # 每个开区间交只要非空就含开段，枚举开段足以取得全局最优。
    ground = set.union(*witness)
    lower = sum(disjoint_count([row for row, A in zip(rows, witness) if p in A]) for p in ground)
    optimal = min(conserved_cost(x, witness) for x in product(
        *[[t for t in choices if contains(row, t)] for row in rows]))
    routed = conserved_cost(hierarchy(rows, slopes), witness)
    assert lower <= optimal <= routed <= disjoint_count(rows).bit_length() * lower
    return int(routed > optimal), int(optimal > lower)


def check():
    rng = Random(361509)
    total = strict1 = strict2 = mixed = 0
    for _ in range(340):
        m = rng.randrange(2, 6)
        rows = [tuple(map(F, sorted(rng.sample(range(8), 2)))) for _ in range(m)]
        slopes = [(a+b)/2 for a, b in rows]
        witness = [set(rng.sample(range(6), rng.randint(1, 4))) for _ in rows]
        d, e = certify(rows, slopes, witness)
        strict1 += d
        strict2 += e
        total += 1
    print(f"抽象区间表 {total} 张，中位分配超过最优 {strict1} 张，最优超过逐点下界 {strict2} 张")
    for capped in (False, True):
        for _ in range(60):
            P = rng.sample(list(product(range(1, 11), repeat=2)), 12)
            Q = rng.sample(list(product(range(4, 16), range(6, 25))), 12)
            rows, slopes, witness, free, actual, double = [], [], [], [], [], []
            for q in Q:
                T, Z = parts(P, range(len(P)), q, capped)
                if not T:
                    continue
                s = F(q[1], q[0])
                h = rng.randint(0, 1)
                A = set(rng.sample(sorted(T), rng.randint(1, len(T))))
                row = window(P, A, Z, s, len(A), h)
                assert contains(row, s)
                for t in cells([row]) + [x for x in row if x is not None and x > 0] + [s]:
                    assert contains(row, t) == (A <= probe(P, T, Z, t, h)[0])
                rows.append(row)
                slopes.append(s)
                witness.append(A)
                k = len(A)
                free.append(window(P, T, Z, s, k, h))
                actual.append((T, Z, h, k))
                if 2*k <= len(T):
                    double.append((window(P, T, Z, s, 2*k, h), s, T, Z, h, k))
                if len(rows) == 4:
                    break
            if rows:
                certify(rows, slopes, witness)
                allocation = hierarchy(free, slopes)
                selected = []
                for t, (T, Z, h, k) in zip(allocation, actual):
                    positives = sorted(probe(P, T, Z, t, h)[0])
                    assert len(positives) >= k
                    selected.append(set(positives[:k]))
                total_load = sum(disjoint_count([row for row, data in zip(free, actual) if p in data[0]])
                                 for p in range(len(P)))
                assert conserved_cost(allocation, selected) <= disjoint_count(free).bit_length() * total_load
                if double:
                    for limit in [1, 2]:
                        high = {p for p in range(len(P)) if disjoint_count([
                            w for w, _, T, _, _, _ in double if p in T]) > limit}
                        cheap = [data for data in double if len(data[2] & high) <= data[-1]]
                        if cheap:
                            wins = [data[0] for data in cheap]
                            assigned = hierarchy(wins, [data[1] for data in cheap])
                            paid = []
                            for t, (_, _, T, Z, h, k) in zip(assigned, cheap):
                                available = sorted(probe(P, T, Z, t, h)[0] - high)
                                assert len(available) >= k
                                paid.append(set(available[:k]))
                            assert conserved_cost(assigned, paid) <= len(P)*limit*disjoint_count(wins).bit_length()
                mixed += 1
    print(f"真实三角形的角度窗口与最优分配 {mixed} 张")

    # 三个标签足以使逐点最优与共用方向的最优严格分开。
    rows = [(F(0), F(2)), (F(0), F(4)), (F(2), F(4))]
    A = [{0}, {0, 1}, {1}]
    assert certify(rows, [F(1), F(2), F(3)], A)[1] == 1


if __name__ == "__main__":
    check()
