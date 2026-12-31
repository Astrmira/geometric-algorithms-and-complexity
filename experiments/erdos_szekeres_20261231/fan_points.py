"""实现多方向补点，独立检查坐标、链长和最大凸子集。"""
from fractions import Fraction
from itertools import combinations
from math import lcm
from random import Random
from fan import (active, balanced, capacity, classical, diagrams, families,
                 shape, sizes, split, uniform_size)
from periodic import check, events
from verify_shortcuts import hull, require


def integral(P):
    den = lcm(*(w.denominator for p in P for w in p))
    return [(int(x*den), int(y*den)) for x, y in P]


def local(K, row, angles):
    """每个短图形给一个点。按首个不同格子决定两点的斜率区间。"""
    require(len(angles) == len(row))
    angles = list(map(Fraction, angles))
    require(all(u < v for u, v in zip(angles, angles[1:])))
    bounds = [angles[0]-1]+angles+[angles[-1]+1] if angles else [Fraction(0), Fraction(1)]
    widths = shape(K, row)
    cells = sorted(((x, r) for r, w in enumerate(widths, 1)
                    for x in range(1, min(K-r, w)+1)), key=lambda z: (z[0], -z[1]))
    if not cells:
        return [(0, 0)]
    # 分界线右侧的格子可以用较陡的斜率。同列格子自上往下斜率递增。
    directions = []
    for j, (x, r) in enumerate(cells, 1):
        h = sum(a < x for a, b in row)
        t = bounds[h]+(bounds[h+1]-bounds[h])*Fraction(j, len(cells)+1)
        require(all((t > q or x <= a) and (t < q or r <= b)
                    for (a, b), q in zip(row, angles)))
        directions.append(t)
    ordered = sorted(directions+angles)
    gap = min((v-u for u, v in zip(ordered, ordered[1:])), default=Fraction(1))
    require(gap > 0)
    base = 4+int(4*(ordered[-1]-ordered[0])/gap)
    vectors = integral([(base**j, base**j*t) for j, t in enumerate(directions)])
    P = []
    for D in diagrams(K, widths):
        x = y = 0
        for (u, r), (a, b) in zip(cells, vectors):
            if r <= len(D) and u <= D[r-1]:
                x += a
                y += b
        P.append((x, y))
    require(len(P) == capacity(K, row))
    return sorted(P)


def profile(P, angles):
    """分别计算每条分界线下方的最长下链和上方的最长上链。"""
    P = sorted(P)
    n = len(P)
    L = events(P)
    slopes = [Fraction(P[j][1]-P[i][1], P[j][0]-P[i][0]) for i, j in L]
    u, c = [0]*n, [0]*n
    A, B = [], []
    j = 0
    for t in angles:
        while j < len(L) and slopes[j] < t:
            p, q = L[j]
            u[q] = max(u[q], u[p]+1)
            j += 1
        require(j == len(L) or slopes[j] > t)
        A.append(max(u))
    j = len(L)-1
    for t in reversed(angles):
        while j >= 0 and slopes[j] > t:
            p, q = L[j]
            c[q] = max(c[q], c[p]+1)
            j -= 1
        B.append(max(c))
    return list(zip(A, reversed(B)))


def respects(P, row, angles):
    require(len(row) == len(angles))
    return all(x <= a and y <= b for (x, y), (a, b) in zip(profile(P, angles), row))


def place(K, H, rows, angles=None, original=None):
    """以圆上的有理点作簇中心。首簇可保留指定点集。"""
    m = len(H)
    sizes(K, H, rows)
    if angles is None:
        angles = [Fraction(i)-Fraction(m, 2) for i in range(1, m)]
    angles = list(map(Fraction, angles))
    require(len(angles) == m-1 and all(a < b for a, b in zip(angles, angles[1:])))
    # 圆 x²+y²=x 上，从原点到其它中心的斜率正好取给定值。
    centers = [(0, 0)]+[(1/(1+t*t), t/(1+t*t)) for t in angles]
    den = lcm(*(w.denominator for p in centers for w in p))
    C = integral(centers)
    X = []
    for i, (x, y) in enumerate(C):
        a, b = den-2*x, -2*y
        ts = []
        for d in range(1, m):
            r, s = C[(i+d) % m]
            u, v = r-x, s-y
            require(a*u+b*v > 0)
            ts.append(Fraction(a*v-b*u, a*u+b*v))
        require(i or ts == angles)
        if not i and original is not None:
            P = integral(original)
            require(check(shear([P]))[0] <= K)
        else:
            P = local(K, rows[i], ts)
        require(respects(P, rows[i], ts))
        X.append([(a*u-b*v, b*u+a*v) for u, v in P])
    # 充分放大中心间距，使跨簇三点组的行列式符号由首个非零项控制。
    radius = max(max(abs(x), abs(y)) for G in X for x, y in G)
    scale = 64*(den+1)*(radius+1)**2
    return [[(x*scale+u, y*scale+v) for u, v in G] for (x, y), G in zip(C, X)]


def complete(P, K, cuts, angles):
    require(len(cuts) == len(angles))
    require(all(a < b for a, b in zip(angles, angles[1:])))
    require(all(a <= u and b >= v for (a, b), (u, v) in zip(cuts, cuts[1:])))
    require(respects(P, cuts, angles))
    used = active(K, cuts)
    Q = place(K, *split(K, cuts), [angles[j] for j in used], P)
    require(sum(map(len, Q)) == (1 << (K-1))+len(P)-capacity(K, cuts))
    return Q


def shear(groups):
    """保持方向符号并使全局横坐标互异。"""
    P = [p for G in groups for p in G]
    scale = 1+2*max(abs(y) for x, y in P)
    return [(scale*x+y, y) for x, y in P]


def verify_points(K, G, exact=True, exhaustive=False, through=False):
    P = shear(G)
    size, words = check(P)
    require(size <= K)
    if exact:
        require(size == K and words is not None)
    if exhaustive:
        require(not any(hull(I) > K for I in combinations(P, K+1)))
    if through:
        require(hull(P) == K)
        for i, block in enumerate(G):
            for p in block:
                for j in range(min(map(len, G))):
                    require(hull([p if h == i else row[j] for h, row in enumerate(G)]) == K)
    return len(P)


def verify():
    cnt = 0
    for K in range(2, 6):
        for F in families(K):
            H, rows = split(K, F)
            G = place(K, H, rows)
            require(verify_points(K, G, exhaustive=True) == 1 << (K-1))
            cnt += 1
    print("逐个枚举可能超限的凸包，最小禁格反链共", cnt, "组。")
    for K in range(3, 9):
        p = max(range((K+1)//2), key=lambda t: uniform_size(K, t))
        G = place(K, *balanced(K, p))
        size = verify_points(K, G, through=True)
        print("均匀分簇，最大凸子集", K, "总点数", size, "每点横截数至少", min(map(len, G)))
        if K <= 7:
            require(verify_points(K, place(K, *classical(K))) == 1 << (K-1))
    rng = Random(971)
    samples = 0
    while samples < 80:
        n = rng.randint(3, 10)
        P = list(zip(rng.sample(range(1000), n), rng.sample(range(1000), n)))
        try:
            K = check(P)[0]
        except ValueError:
            continue
        if K > 6:
            continue
        L = sorted(set(Fraction(v-y, u-x) for (x, y), (u, v) in combinations(sorted(P), 2)))
        angles = [L[0]-1]+[(x+y)/2 for x, y in zip(L, L[1:])]+[L[-1]+1]
        cuts = profile(P, angles)
        G = complete(P, K, cuts, angles)
        verify_points(K, G, exact=False, exhaustive=K <= 5)
        samples += 1
    print("另行生成点集，保留原簇并按实测分界补齐", samples, "组。")


if __name__ == "__main__":
    verify()
