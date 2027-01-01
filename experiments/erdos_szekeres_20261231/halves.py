"""按连续点簇压缩凸六边形禁集。"""

from binary import example
from verify_shortcuts import area, hull, require
from itertools import combinations, product
from collections import Counter
from math import comb, prod

B = (1, 2, 1, 1, 2, 1, 2, 1, 2, 2, 1, 1, 3, 3, 4, 5)
P = example()
J = tuple(i for i, w in enumerate(B) for j in range(w))
blocks = [tuple(k for k, a in enumerate(J) if i == a) for i in range(len(B))]


def check():
    d = {}
    for i, j, k in combinations(range(32), 3):
        v = area(P[i], P[j], P[k])
        r = (J[i], J[j], J[k])
        require(v and d.setdefault(r, v > 0) == (v > 0))


def lift(t):
    return tuple(j for b, v in zip(blocks, t) for j in b[:v])


def prepare():
    check()
    H = []

    def gen(t, r):
        i = len(t)
        if not r:
            t = t + (0,) * (len(B) - i)
            if hull(P[j] for j in lift(t)) == 6:
                H.append(t)
        elif i < len(B):
            for z in range(min(B[i], r) + 1):
                gen(t + (z,), r - z)

    gen((), 6)
    w = sum(ways(t) for t in H)
    require(w == 12129)
    return H


def ways(t):
    return prod(comb(x, y) for x, y in zip(B, t))


def good(H, minimum=16):
    order = sorted(range(len(B)), key=lambda i: B[i])
    # 只向后传尚未被前缀排除的禁集编号。
    end = [0] * len(B)
    enc = []
    for j, t in enumerate(H):
        end[max(i for i, a in enumerate(order) if t[a])] |= 1 << j
    for a in order:
        enc.append([sum(1 << j for j, t in enumerate(H) if t[a] <= v) for v in range(B[a] + 1)])
    r = [0] * len(B)

    def visit(i, remain, mask):
        if i == len(B):
            yield tuple(r)
            return
        a = order[i]
        for v in range(max(0, B[a] - remain), B[a] + 1):
            m = mask & enc[i][v]
            if m & end[i]:
                break
            r[a] = v
            yield from visit(i + 1, remain - B[a] + v, m)

    yield from visit(0, 32 - minimum, (1 << len(H)) - 1)


def cycle(t):
    chosen = lift(t)
    pts = set(chosen)
    H = {
        i: j
        for i in pts
        for j in pts
        if i != j and all(area(P[i], P[j], P[k]) > 0 for k in pts if i != k != j)
    }
    i = min(H)
    C = [i]
    while H[C[-1]] != i:
        C.append(H[C[-1]])
    require(len(H) == len(C))
    return [(J[i], blocks[J[i]].index(i)) for i in C]


def halves(S):
    X = (1 << 32) - 1
    side = {
        (i, j): sum(1 << k for k in range(32) if area(P[i], P[j], P[k]) < 0)
        for i in range(32)
        for j in range(32)
        if i != j
    }

    def extra(Q, C):
        H = [Q[i][j] for i, j in C]
        m = X
        for a, b in zip(H, H[1:] + H[:1]):
            m &= ~side[a, b]
        return m.bit_count() - 16

    group = {}
    for a, b in enumerate(blocks):
        for c in range(len(b) + 1):
            group[a, c] = [(y, tuple(k for k in b if k not in y)) for y in combinations(b, c)]
    counts = Counter()
    paired = Counter()
    for t in S:
        C = cycle(t)
        u = tuple(b - x for b, x in zip(B, t))
        D = cycle(u)
        for slot in product(*(group[a, c] for a, c in enumerate(t))):
            A, L = zip(*slot)
            f, g = extra(A, C), extra(L, D)
            counts[f, g] += 1
            if u in S:
                paired[f, g] += 1
    return counts, paired


def small_closed(Q, side):
    require(len(Q) == len(set(Q)) == 15 and all(i in range(32) for i in Q))
    require(all(hull(P[i] for i in T) < 6 for T in combinations(Q, 6)))
    X = set(range(32))
    C = set(Q) if side else X - set(Q)
    # 对每个外点找证实它在凸包外的支撑边。
    edges = [(i, j) for i in C for j in C if i != j and all(area(P[i], P[j], P[k]) >= 0 for k in C)]
    require(all(any(area(P[i], P[j], P[k]) < 0 for i, j in edges) for k in X - C))


def test():
    H = prepare()
    require(len(H) == 393)
    S = set(good(H))
    require(len(S) == 1066 and all(sum(t) == 16 for t in S))
    require(sum(map(ways, S)) == 128302)
    n = sum(tuple(b - c for b, c in zip(B, t)) in S for t in S)
    require(n == 16)

    def deviation(t):
        return sum(max(0, x - (b + 1) // 2, b // 2 - x) for b, x in zip(B, t))

    require(min(map(deviation, S)) == 2)
    counts, paired = halves(S)
    require(sum(counts.values()) == 128302 and sum(paired.values()) == 8832)
    require(min(x for x, y in counts) == min(y for x, y in counts) == 1)
    require(min(x + y for x, y in counts) == 8)
    require(min(max(x, y) for x, y in counts) == 5)
    require(min(x for x, y in paired) == min(y for x, y in paired) == 2)
    require(min(x + y for x, y in paired) == 16)
    require(min(max(x, y) for x, y in paired) == 10)
    small_closed([8, 9, 10, 13, 14, 15, 16, 17, 18, 19, 23, 24, 25, 26, 27], True)
    small_closed([1, 2, 3, 4, 13, 14, 15, 23, 24, 25, 27, 28, 29, 30, 31], False)
    print(
        "凸六边形点数向量", len(H), "可保留向量", len(S), "可保留的十六点子集", sum(counts.values())
    )
    for C in [counts, paired]:
        print(
            "子集数",
            sum(C.values()),
            "凸包额外点数的三个最小值",
            min(x for x, y in C),
            min(y for x, y in C),
            min(x + y for x, y in C),
            "较多一侧最少",
            min(max(x, y) for x, y in C),
        )


if __name__ == "__main__":
    test()
