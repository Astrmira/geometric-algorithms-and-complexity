"""按可用后代数排除每条根叶路径凸的满二叉树。只用标准库。"""
from itertools import combinations

from periodic import endpoints, events
from verify_shortcuts import POINTS, area, hull, require


def example():
    offset = {
        1: [(42, 41)],
        4: [(-8, 9)],
        6: [(-9, 14)],
        8: [(-1, 5)],
        9: [(-2, 3)],
        12: [(-1, 2), (-2, 5)],
        13: [(-1, 5), (-2, 11)],
        14: [(-3, 11), (-4, 15), (-6, 24)],
        15: [(5, -4), (9, -7), (12, -9), (17, -12)],
    }
    return [(300*x+u, 300*y+v) for i, (x, y) in enumerate(POINTS)
            for u, v in [(0, 0)]+offset.get(i, [])]


def layers(P, K):
    """每个集合记录仍可能出现在其下方的所有点。"""
    G = {}
    for S in combinations(range(len(P)), K):
        if hull(P[i] for i in S) == K:
            G[sum(1 << i for i in S)] = 0
    yield K, len(G)
    for t in range(K-1, 1, -1):
        options = {}
        for z, mask in G.items():
            b = z
            while b:
                u = b & -b
                options.setdefault(z ^ u, []).append(u | mask)
                b ^= u
        need = (1 << (K+1-t))-2
        G = {}
        for S, candidates in options.items():
            union = 0
            for L, R in combinations(candidates, 2):
                if (L | R).bit_count() >= need:
                    union |= L | R
            if union:
                G[S] = union
        yield t, len(G)


def verify():
    P = example()
    require(len(P) == 32 and all(area(*T) for T in combinations(P, 3)))
    d = 2*max(abs(y) for x, y in P)+1
    U, C = endpoints(len(P), events([(x*d+y, y) for x, y in P]))
    K = max(U[i][j]+C[i][j] for i, j in combinations(range(len(P)), 2))
    require(K == 6)
    counts = dict(layers(P, K))
    print("最大凸子集", K, "各层尚可使用的祖先集合数", counts)
    require(counts == {6: 12129, 5: 19191, 4: 10214, 3: 1961, 2: 0})


if __name__ == "__main__":
    verify()
