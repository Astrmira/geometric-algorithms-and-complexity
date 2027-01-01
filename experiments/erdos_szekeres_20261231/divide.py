"""用整数坐标核对两种分配链长限制的方式。"""

from itertools import combinations, combinations_with_replacement
from verify_shortcuts import area, hull, require
from divide_sat import formula

FOUR = [
    (0, 117),
    (1800480, -78),
    (1807589, -46),
    (1818796, 21),
    (1818880, -80),
    (1818882, 17),
    (1818895, -117),
    (1819506, 6),
    (1819579, -67),
    (1820265, -68),
    (1821415, -88),
    (1822937, 21),
    (1822938, -72),
    (1920000, 117),
]
SIX = [
    (0, 215),
    (52739, -163),
    (53849, 11),
    (53936, 1),
    (54142, -185),
    (54502, -81),
    (54969, -84),
    (55434, -215),
    (55436, 205),
    (55492, 215),
    (55494, -21),
    (55526, -130),
    (58140, -100),
    (60000, -110),
]
WITNESS4 = [[2965, 13358], [251, 16192]]
WITNESS6 = [[885, 6332, 11970], [3373, 13130, 13459]]


SEPARATE = [
    (0, -479),
    (778874, 13),
    (876844, 304),
    (878508, 479),
    (879104, 0),
    (879106, 276),
    (879107, -210),
    (879111, 272),
    (880469, -184),
    (889030, 234),
    (894168, 355),
    (894644, 86),
    (917869, -198),
    (1000000, -479),
]


def pack(T):
    return sum(1 << i for i in T)


def inside(P, T):
    return hull(P[i] for i in T) == len(T)


def chain(P, T, d):
    return all(d * area(P[a], P[b], P[c]) > 0 for a, b, c in zip(T, T[1:], T[2:]))


def assign(P):
    for n in range(7, len(P) + 1):
        F = formula(n, partition=False)

        def val(T):
            if T[0] == "链":
                return chain(P, T[1], T[2])
            if len(T) == 3:
                return area(*(P[i] for i in T)) > 0
            return inside(P, T)

        true = {v if val(T) else -v for T, v in F.names.items()}
        require(all(any(x in true for x in clause) for clause in F.clauses))


def groups(P):
    n = len(P)
    X = range(n)
    require(n == 14 and all(P[i][0] < P[i + 1][0] for i in range(n - 1)))
    require(all(area(*T) for T in combinations(P, 3)))
    require(not any(inside(P, T) for T in combinations(X, 6)))
    require(not any(chain(P, T, d) for T in combinations(X, 5) for d in [-1, 1]))
    K = [pack(T) for T in combinations(X, 5) if inside(P, T)]
    bad = [[pack(T) for T in combinations(X, 4) if chain(P, T, d)] for d in [-1, 1]]

    # 从禁集向上传递，得到四类可用子集。
    def free(tab):
        N = 1 << n
        B = bytearray(N)
        for t in tab:
            B[t] = 1
        for i in X:
            b = 1 << i
            for t in range(N):
                if t & b and B[t ^ b]:
                    B[t] = 1
        L = [s for s in range(N) if not B[s]]
        m = max(map(int.bit_count, L))
        return m, {x for x in L if x.bit_count() == m}

    sizes, L = zip(*(free(K + C) for C in [*bad, bad[0] + bad[1], []]))
    require(sizes == (7, 7, 6, 8))
    return L


def count4(A, B):
    X = (1 << 14) - 1
    # 每对的两次覆盖点和零次覆盖点，正好决定配对条件。
    from collections import Counter

    C = Counter((a & b, X ^ (a | b)) for a, b in combinations_with_replacement(A, 2))
    return sum(C[X ^ (c | d), c & d] for c, d in combinations_with_replacement(B, 2))


def test(P, covers):
    assign(P)
    A, B, C, D = groups(P)
    X = (1 << 14) - 1
    require(not any(X ^ a in B for a in A))
    q = sum(X ^ c in D for c in C)
    require((len(A), len(B), q) == ((217, 114, 11) if P is FOUR else (156, 96, 10)))
    M, N = covers
    t = len(M)
    require(len(N) == t and set(M) <= A and set(N) <= B)
    require(all(sum((z >> i) & 1 for z in M + N) == t for i in range(14)))
    z = count4(A, B)
    print("两类七点组", len(A), len(B), "四组方案", z, "合放限制的互补分法", q)
    require((t, z) in [(2, 259), (3, 0)])


if __name__ == "__main__":
    test(FOUR, WITNESS4)
    test(SIX, WITNESS6)
    assign(SEPARATE)
    A, B, C, D = groups(SEPARATE)
    X = (1 << 14) - 1
    require((len(A), len(B), len(C), len(D)) == (83, 203, 223, 125))
    require(sum(X ^ a in B for a in A) == 4 and all(X ^ c not in D for c in C))
    print("第三例只有四种互补的分放方案，合放无解")
