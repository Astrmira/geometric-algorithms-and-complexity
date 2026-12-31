"""用有理方向、整数坐标和最长链检查中心与外圈的拼接。"""
from itertools import combinations
from fractions import Fraction
from math import lcm

from corona import audit, inner_paths
from fan_points import integral, local, profile, shear
from periodic import check, events
from verify_shortcuts import area, require


def ray(t):
    """给周长为二的方向参数配单位向量，反向相差一。"""
    t %= 2
    s = 1 if t < 1 else -1
    a = t % 1
    return s*(1-a*a)/(1+a*a), s*2*a/(1+a*a)


def axes(p):
    K = len(p)
    # 稍稍错开对径位置，避免原点与两个中心共线。
    C = [ray((2*i-q+Fraction(i+1, 4*(K+2)**2))/K) for i, q in enumerate(p)]
    require(all(area(*T) > 0 for T in combinations(C, 3)))
    require(all(area((0, 0), u, v) for u, v in combinations(C, 2)))
    return integral(C)


def center(p):
    K = len(p)
    P = inner_paths(p)
    if not P:
        return []
    W = [[0, 0] for _ in P]
    base = (K+2)**6
    mul = 1
    for i in range(K):
        X = [u[i] for u in P]
        for j in range(min(X)+1, max(X)+1):
            d, e = ray((i+Fraction(j-min(X), K+2))/K)
            a = lcm(d.denominator, e.denominator)
            for u, w in zip(X, W):
                if u >= j:
                    w[0] += int(d*a)*mul
                    w[1] += int(e*a)*mul
            mul *= base
    return list(map(tuple, W))


def groups(p, Q=None):
    K = len(p)
    W, O, _ = audit(p)
    C = axes(p)
    if Q is None:
        Q = center(p)
        require(len(Q) == W)
    G = []
    for i, (x, y) in enumerate(C):
        if p[i] < 0:
            G.append([])
            continue
        cuts = [(0, 0, p[i])]
        # 局部横轴指向原点。允许在空位置也加入辅助方向。
        for d in range(1, K):
            j = (i+d) % K
            u, v = C[j][0]-x, C[j][1]-y
            require(-x*u-y*v > 0)
            ang = Fraction(-x*v+y*u, -x*u-y*v)
            cuts.append((ang, max(0, d-1-p[j]), min(p[i], K-1-d)))
        angles, a, b = zip(*sorted(cuts))
        row = [(min(a[r:]), min(b[:r+1])) for r in range(K)]
        A = local(K, row, angles)
        require(len(A) == O[i])
        rates = profile(A, angles)
        require(all(x <= u and y <= v for (x, y), (u, v) in zip(rates, row)))
        require(rates[angles.index(0)] == (0, p[i]))
        G.append([(-x*u+y*v, -y*u-x*v) for u, v in A])
    size = max(abs(c) for z in C for c in z)+1
    rad = max([0]+[abs(c) for g in G+[Q] for z in g for c in z])+1
    scale = 128*size*rad**2
    return [[(x*scale+u, y*scale+v) for u, v in A] for (x, y), A in zip(C, G)]+[Q]


def lengths(P, u):
    """从一个外射线的反向开始，走至其正向。"""
    x, y = u
    A = sorted((y*a-x*b, x*a+y*b) for a, b in P)
    E = events(A)
    return A, E


def arcs(p, Q):
    K = len(p)
    C = axes(p)
    if not Q:
        return
    for j, v in enumerate(C):
        if p[j] < 0:
            continue
        A, E = lengths(Q, v)
        for d in range(K):
            i = (j-d) % K
            u = C[i]
            if p[i] < 0 or (d and area((0, 0), u, v) < 0):
                continue
            end = (v[1]*u[0]-v[0]*u[1], v[0]*u[0]+v[1]*u[1])
            dp = [0]*len(Q)
            for x, y in E:
                val = area((0, 0), (A[y][0]-A[x][0], A[y][1]-A[x][1]), end)
                require(val != 0)
                if val > 0:
                    dp[y] = max(dp[y], dp[x]+1)
            require(max(dp) <= K-2-d-p[i])


def verify():
    for p in [(0,)*5, (1,)*6, (0, 1, 1, -1, 0, -1), (0,)*6,
              (0, 1, 2, 0, 1, 1, -1), (1,)*7, (-1, 0, 1, 2, 2, 0, 1, 0),
              (2,)*8, (3,)*9]:
        K = len(p)
        W, O, gap = audit(p)
        G = groups(p)
        arcs(p, G[-1])
        P = shear(G)
        require(len(P) == (1 << (K-1))-gap)
        k, words = check(P)
        require(k == K)
        print("参数", p, "中心", W, "合计", len(P), "最大凸子集", k,
              "有周期势", words is not None)


if __name__ == "__main__":
    verify()
