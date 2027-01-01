"""每个 K≥7 的两类整数点例。上链能否打断全部最大多边形，能否扩成最大多边形。"""

from collections import Counter
from itertools import combinations as choose
from verify_shortcuts import area, require, hull

BASE = [
    (-1434, -227),
    (-732, 217),
    (-731, 219),
    (-635, 218),
    (-625, 222),
    (-545, 227),
    (-75, 152),
    (106, 60),
    (153, 130),
    (206, 79),
    (362, 107),
    (366, -88),
    (1404, -8),
    (2296, -227),
]


SHORT = [
    (-114, 45),
    (-92, 112),
    (-42, 217),
    (-39, 232),
    (-6, 387),
    (29, 386),
    (46, 294),
    (50, -387),
    (53, 305),
    (57, 62),
    (61, 313),
    (139, 387),
    (169, 74),
]


def example(m, short=False):
    require(m >= 1)
    slope = {0: 4, 2: 6} if short else {0: 2, 1: 3}
    N = 10**6 * (m + 1) ** 2
    return [
        (N * x + 4 * m * j, N * y + 4 * m * slope.get(i, 0) * j - j * j)
        for i, (x, y) in enumerate(SHORT if short else BASE)
        for j in range(m if i in slope else 1)
    ]


def signs(P):
    require(all(p[0] < q[0] for p, q in zip(P, P[1:])))
    D = {}
    for T in choose(range(len(P)), 3):
        a = area(*(P[i] for i in T))
        require(a)
        D[T] = a > 0
    return D


def defect(D, H):
    for i, j, k, l in choose(sorted(H), 4):
        if D[i, j, k] != D[i, j, l] or D[i, k, l] != D[j, k, l]:
            return (i, j, k, l)
    return ()


def upper(D, H):
    return all(not D[tuple(sorted(T))] for T in zip(H, H[1:], H[2:]))


def all_convex(n, D):
    bad = [[] for _ in range(n)]
    for i, j, k, l in choose(range(n), 4):
        if D[i, j, k] != D[i, j, l] or D[i, k, l] != D[j, k, l]:
            bad[l].append(1 << i | 1 << j | 1 << k)
    family = [0]
    for i in range(n):
        family.extend([m | 1 << i for m in family if all(t & ~m for t in bad[i])])
    return family


def bits(m):
    return tuple(i for i in range(m.bit_length()) if m >> i & 1)


def origins(m, short):
    return [i for i in range(13 if short else 14) for _ in range(m if i in (0, 1 + short) else 1)]


def mask(U):
    return sum(1 << i for i in U)


def check(m, short):
    O = origins(m, short)
    P = example(m, short)
    D = signs(P)
    E = signs(SHORT if short else BASE)
    n = len(P)
    k = m + 6
    require(n == 2 * k - short)
    for (i, j, h), turn in D.items():
        u, v, w = O[i], O[j], O[h]
        if u == v:
            require(not turn)
        elif v == w:
            require(turn)
        else:
            require(turn == E[u, v, w])
    require(all(not (D[i, j, r] and D[j, r, s]) for i, j, r, s in choose(range(n), 4)))
    all_sets = all_convex(n, D)
    require(max(t.bit_count() for t in all_sets) == k)
    F = {t for t in all_sets if t.bit_count() == k}
    X = (1 << n) - 1
    require(len(F) == (6 if short else 11))
    U = {t for t in F if upper(D, bits(t))}
    require(len(U) == (0 if short else 3) and all((X ^ t) in F for t in U))
    a = mask(i for i, j in enumerate(O) if not j)
    b = mask(i for i, j in enumerate(O) if j == 1 + short)
    require(all((t & (a | b)) in (a, b) for t in F))
    require(all(t & a == a for t in U))
    if m == 1:
        require(
            all(hull([P[i] for i in H]) == k - 1 for H in choose(range(n), k - 1) if upper(D, H))
        )
        if short:
            require({bits(t) for t in F if t & b} == {(2, 3, 4, 5, 6, 7, 9), (2, 3, 4, 5, 7, 8, 9)})
        require(all(hull([P[i] for i in H]) < k + 1 for H in choose(range(n), k + 1)))
        require({mask(H) for H in choose(range(n), k) if hull([P[i] for i in H]) == k} == F)
    counts = Counter()
    for S in choose(range(n), k - 1):
        if not upper(D, S):
            continue
        h = mask(S)
        hits = all(h & t for t in F)
        face = any(not h & ~t for t in F)
        require(hits != face)
        counts[bool(h & a), bool(h & b), hits] += 1
    if short:
        require(counts == {(1, 0, 0): 2, (0, 1, 0): 3})
        T = [i for i, j in enumerate(O) if j in (0, 1, 3, 6, 7)]
        require(len(T) == k - 2 and upper(D, T) and all(mask(T) & t for t in F))
    else:
        require(sum(v for (i, j, x), v in counts.items() if x) == 11 * k - 40)
        require(sum(counts.values()) == 14 * k - 40)
        if m == 1:
            require(
                counts
                == {
                    (1, 0, 1): 17,
                    (1, 0, 0): 16,
                    (1, 1, 1): 11,
                    (0, 1, 1): 9,
                    (0, 1, 0): 2,
                    (0, 0, 0): 3,
                }
            )
    print(
        "点数",
        n,
        "最大凸子集",
        k,
        "能打断的上链",
        sum(v for (i, j, x), v in counts.items() if x),
        "能补成的候选",
        sum(v for (i, j, x), v in counts.items() if not x),
    )
    return {mask({O[i] for i in bits(t)}) for t in F}


def check_family():
    for short in (False, True):
        old = check(1, short)
        for m in range(2, 5):
            require(check(m, short) == old)


if __name__ == "__main__":
    check_family()
