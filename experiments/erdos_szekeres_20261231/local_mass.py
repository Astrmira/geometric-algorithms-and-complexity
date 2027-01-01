"""以经过每个点的最大凸多边形为权，复核六点判据及全部取等例。"""

from functools import cmp_to_key
from itertools import combinations

from cube import build as construct
from pentagons import build
from verify_shortcuts import POINTS, area, hull, require


TEN = [
    (0, 698),
    (1, -698),
    (2, -501),
    (3, -300),
    (4, -133),
    (5, 320),
    (6, 245),
    (7, 508),
    (8, 619),
    (9, 698),
]


SAVE_TEN = [
    (0, 22),
    (1, -22),
    (2, -17),
    (3, -22),
    (4, -13),
    (5, 1),
    (6, -2),
    (7, 1),
    (8, 16),
    (9, 22),
]
SAVE_THIRTEEN = [
    (-63, 1875),
    (-62, 18),
    (-18, -39),
    (-6, 3),
    (-5, 39),
    (-3, 14),
    (-2, -17),
    (-1, -16),
    (2, -38),
    (12, 13),
    (25, -6),
    (54, 17),
    (71, -39),
]


def kept(P, r):
    # 给每个点子集记一位，最后一位为真表示含有五边形。
    P = oriented(P)
    n = len(P)
    require(all(area(*Q) != 0 for Q in combinations(P, 3)))
    require(all(hull(Q) < 6 for Q in combinations(P, 6)))
    C = {(i, j, k): area(P[i], P[j], P[k]) > 0 for i, j, k in combinations(range(n), 3)}
    hit = [False] * (1 << n)
    for k in (4, 5):
        for T in combinations(range(n), k):
            C[T] = hull(P[i] for i in T) == k
            if k == 5 and C[T]:
                hit[sum(1 << i for i in T)] = True
    for i in range(n):
        for x in range(1 << n):
            if x >> i & 1:
                hit[x] |= hit[x ^ (1 << i)]
    require(hit[-1] and max(x.bit_count() for x, v in enumerate(hit) if not v) == r)
    F = build(n, r + 1, True)
    truth = {v if C[T] else -v for T, v in F.names.items()}
    require(all(any(z in truth for z in clause) for clause in F.clauses))
    count = sum(not v and x.bit_count() == r for x, v in enumerate(hit))
    print("点数", n, "最多保留", r, "取到的组数", count)


def six():
    # 零号点放在凸包上，其余点按极角排列。先固定经过它的所有符号。
    count = [0] * 10
    D = {}

    def visit(n, bad):
        count[n] += 1
        whole = (1 << n) - 1
        common = whole
        for B in bad:
            common &= B
        require(n < 6 or common)
        if n == 9:
            return
        for i in range(1, n):
            D[0, i, n] = 1
        pairs = list(combinations(range(1, n), 2))
        tests = [(1 << n) + sum(1 << i for i in I) for I in combinations(range(n), 5)]

        def fill(k):
            if k == len(pairs):
                # 每个新六点组里的非凸四点组都要有公共点。
                for S in tests:
                    common = S
                    for B in bad:
                        if B & S == B:
                            common &= B
                            if not common:
                                return
                visit(n + 1, bad)
                return
            j, l = pairs[k]
            for t in (0, 1):
                D[j, l, n] = t
                before = len(bad)
                for i in range(j):
                    a, b, c = D[i, j, l], D[i, j, n], D[i, l, n]
                    if (a != b) + (b != c) + (c != t) > 1:
                        break
                    if a != b or c != t:
                        bad.append((1 << i) | (1 << j) | (1 << l) | (1 << n))
                else:
                    fill(k + 1)
                del bad[before:]

        fill(0)

    visit(0, [])
    require(count == [1, 1, 1, 1, 2, 8, 27, 76, 191, 448])
    print("满足六点条件的符号表，点数四至九", count[4:])


def oriented(P):
    p = min(P)

    def compare(q, r):
        x = area(p, q, r)
        return (x < 0) - (x > 0)

    return [p] + sorted((q for q in P if p != q), key=cmp_to_key(compare))


def check(P):
    require(all(area(*Q) != 0 for Q in combinations(P, 3)))
    P = oriented(P)
    n = len(P)
    levels = [3] * n
    conv = {}
    for k in (4, 5, 6):
        for T in combinations(range(n), k):
            conv[T] = hull(P[i] for i in T) == k
            if conv[T]:
                for i in T:
                    levels[i] = k
    require(max(levels) == 5)
    F = build(n, levels.count(4))

    def value(T):
        if T[0] == "不参加":
            return levels[T[1]] == 4
        if len(T) == 3:
            return area(*(P[i] for i in T)) > 0
        return conv[T]

    truth = {z if value(T) else -z for T, z in F.names.items()}
    require(all(any(x in truth for x in clause) for clause in F.clauses))
    require(sum(1 << (5 - x) for x in levels) <= 16)
    return levels.count(4)


def separate(k):
    return [(i, -i * i) for i in range(k)] + [(k + j, 100 * k * k + j * j) for j in range(4)]


def test():
    six()
    kept(SAVE_TEN, 6)
    kept(SAVE_THIRTEEN, 7)
    kept(POINTS, 8)
    twelve = construct(5, 2, 4, 0) + [(11, 300000)]
    for n, w, P in [(9, 4, separate(5)), (10, 2, TEN), (11, 1, twelve[1:]), (12, 1, twelve)]:
        require(len(P) == n and check(P) == w)
        print("实点", n, "未参加凸五边形", w)
    for n in range(13, 17):
        require(check(POINTS[:n]) == 0)
    print("十三至十六点取等例核验通过")
    for k in range(5, 16):
        Q = separate(k)
        require(hull(Q[:k]) == k)
        for L, R in [(Q[:k], Q[k:]), (Q[k:], Q[:k])]:
            require(all(hull(T + (p,)) < 4 for T in combinations(L, 3) for p in R))
    print("两段抛物线，五至十五个底点通过")


if __name__ == "__main__":
    test()
