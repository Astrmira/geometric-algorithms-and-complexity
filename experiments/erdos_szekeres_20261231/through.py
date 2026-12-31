"""在完整的二次幂点数上检查固定点横截数。"""
from itertools import combinations, permutations
from math import comb
from fan import codes, ring, sizes, uniform_size
from fan_points import place, verify_points
from verify_shortcuts import POINTS, area, hull, measure, require


def thresholds(K):
    m, t = K//2, K//4
    return [max(t, r) for n in (m, K-m) for r in range(n)]


def two_blocks(K):
    p = thresholds(K)
    return ring([[max(0, g-p[(i+g+1) % K]) for g in range(K-1)] for i in range(K)])


def guarantee(K):
    m, t = K//2, K//4
    return comb(m-1+t, t)-(comb(m-1+t, t-2) if t >= 2 else 0)


def tournament(K):
    """直接比较每个格路诱导的胜负关系和阶梯图判据。"""
    p = thresholds(K)
    H, rows = two_blocks(K)
    words = codes(K, H, rows)
    require(len(words) == 1 << (K-1))
    count = [0]*K
    for word in words:
        z = -sum(word)//2
        x, y = z, -z
        F = {}
        for step in (word+tuple(1-a for a in word))*2:
            if step:
                F[x] = y
                x += 1
            else:
                y += 1
        def beats(i, j):
            return F[i] > i+(j-i) % K
        require(all(beats(i, j) != beats(j, i) for i, j in combinations(H, 2)))
        G = [i for i in H if F[i] >= K+i-p[i]]
        W = [i for i in G if all(beats(i, j) for j in G if i != j)]
        require(len(W) == 1)
        count[W[0]] += 1
    require(count == sizes(K, H, rows))


def small():
    fives, six = measure(POINTS)
    require(not six[6])
    H = [i for i, j in permutations(range(16), 2)
         if all(area(POINTS[i], POINTS[j], POINTS[k]) > 0 for k in range(16) if k not in (i, j))]
    require(H == [0, 1, 15])
    for i in range(16):
        T = [w ^ (1 << i) for w in fives if (w >> i) & 1]
        remaining = [j for j in range(16) if j != i]
        def possible(r):
            for group in combinations(remaining, r):
                v = sum(1 << j for j in group)
                if all(w & v for w in T):
                    return True
            return False
        require(not possible(4))
        if i in H:
            require(possible(5))
            print("十六点实例，固定凸包点", i+1, "经过它的凸五边形", len(T), "个，横截数为 5。")


TABLES = {
    6: [(0, 0, 0, 1, 2), (0, 0, 2, 2, 2), (0, 1, 1, 1, 2)]*2,
    7: [(0, 1, 2, 2, 2, 3), (0, 1, 1, 1, 2, 2), (0, 0, 0, 2, 2, 2),
        (0, 0, 2, 2, 2, 2), (0, 1, 1, 1, 1, 3), (0, 0, 0, 0, 2, 3),
        (0, 1, 2, 3, 3, 3)],
}


def one_missing(K):
    """少于 K 次删除只能清空一簇。用相邻簇的两点补上。"""
    H, rows = ring(TABLES[K])
    G = place(K, H, rows)
    require(len(codes(K, H, rows)) == 1 << (K-1))
    require(verify_points(K, G, through=True) == 1 << (K-1))
    require(min(map(len, G)) == K-1)
    for z in H:
        if len(G[z]) >= K:
            continue
        # 补点簇内允许指定任一点。其它簇只用方向，换成任意代表不改变凸性。
        j = (z-1) % K if rows[(z-1) % K][1][0] else (z+1) % K
        others = [g[0] for i, g in enumerate(G) if i not in (z, j)]
        for p in G[j]:
            require(any(hull(others+[p, q]) == K for q in G[j] if q != p))
    print("删空一簇的核验通过，最大凸子集", K, "各簇点数", list(map(len, G)))


def verify():
    small()
    one_missing(6)
    one_missing(7)
    for K in range(4, 65):
        H, rows = two_blocks(K)
        Z = sizes(K, H, rows)
        require(sum(Z) == 1 << (K-1) and min(Z) >= guarantee(K))
        if K <= 13:
            tournament(K)
        if K <= 8:
            P = place(K, H, rows)
            require(verify_points(K, P, through=True) == sum(Z))
            print("两段分配，最大凸子集", K, "各簇点数", Z)
        if K >= 8:
            require(guarantee(K) >= K)
    print("两段计数核对到 64 簇。逐条格路的锦标赛核对到 13 簇。")
    for K in (12, 20, 40, 80, 160):
        best = max(uniform_size(K, j) for j in range((K+1)//2))
        print("簇数", K, "均匀方案的最小簇", best, "两段方案的保证值", guarantee(K))


if __name__ == "__main__":
    verify()
