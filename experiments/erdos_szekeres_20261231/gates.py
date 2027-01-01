"""用两段凸包边界限定内点连线。核验格路计数、上界编码与取等构造。"""

from fractions import Fraction
from itertools import combinations
from math import comb
from fan_points import integral
from gapcycle import chi, direct, extreme
from periodic import events
from verify_shortcuts import area, require


def size(K, p, q, D):
    require(K >= 3 and 1 <= p <= D and 1 <= q <= K - D)
    return D + q - 2, K + p - 2 - D


def count(K, p, q, D):
    U, V = size(K, p, q, D)
    c = [int(r == D) for r in range(K + 1)]
    for _ in range(U + V):
        c = [0] + [c[r - 1] + c[r + 1] for r in range(1, K)] + [0]
    return c[D + V - U]


def closed(K, p, q, D):
    U, V = size(K, p, q, D)
    require(p + q <= 4)

    def choose(d):
        return comb(U + V, d) if d >= 0 else 0

    return choose(U) - choose(p - 2) - choose(q - 2)


def holes(p, q):
    if min(p, q) < 2 or p + q < 5:
        return 0
    return comb(p + q - 4, p - 2)


def corners(K, p, q, D):
    """每组是一条先正向再反向的链，标记 -1 时交换两坐标。"""
    for sign, P, Q, d in ((1, p, q, D), (-1, q, p, K - D)):
        if P < 2 or Q < 3:
            continue
        m = K - d - 1
        for loc in combinations(range(P + Q - 5), Q - 3):
            tail = tuple(int(i in loc) for i in range(P + Q - 5))
            A = [(1,) + (0,) * m + (1,) * i + (0,) + (1,) * (d - i) for i in range(d + 1)]
            B = [(0,) * j + (1,) + (0,) * (m - j) + (1,) * d + (0,) for j in range(1, m + 1)]
            G = [(w + tail) if sign == 1 else tuple(1 - x for x in w + tail) for w in A + B]
            yield sign, G


def check_corners(K, p, q, D):
    """核对每一组的单格之差、转向、入口、出口以及各组互不相交。"""
    used = set()
    for sign, G in corners(K, p, q, D):
        d = D if sign == 1 else K - D

        def rows(w):
            return tuple(j - sum(w[:j]) for j, t in enumerate(w) if t)

        require(len(G) == K)
        Z = []
        for w in G:
            require(w not in used)
            used.add(w)
            require(len(w) == K + p + q - 4 and sum(w) == D + q - 2)
            require(all(0 < D + j - 2 * sum(w[:j]) < K for j in range(len(w) + 1)))
            Z.append(rows(w if sign == 1 else tuple(1 - x for x in w)))
        for r, (a, b) in enumerate(zip(Z, Z[1:])):
            diff = [(i + 1, u, v) for i, (u, v) in enumerate(zip(a, b)) if u != v]
            expect = (r + 2, K - d, K - d - 1) if r < d else (1, r - d, r - d + 1)
            require(diff == [expect])
    require(len(used) == K * holes(p, q))


def paths(K, p, q, D):
    U, V = size(K, p, q, D)
    for loc in combinations(range(U + V), U):
        W = [0]
        for i in range(U + V):
            W.append(W[-1] + int(i in loc))
        if all(0 < D + t - 2 * x < K for t, x in enumerate(W)):
            yield W


def circle(t, sign=1):
    return (sign * (1 - t * t) / (1 + t * t), sign * 2 * t / (1 + t * t))


def admissible(K, p, q, D):
    for w in paths(K, p, q, D):
        if p + q <= 4 or w[1] <= w[-1] - w[-2]:
            yield w


def build(K, p, q, D):
    U, V = size(K, p, q, D)
    require(p + q <= 4 or (p, q) in ((1, 4), (2, 3)))
    F = Fraction

    # 在两簇扇区分界之外，给另外两段圆弧各放至少一个顶点。
    def end(m, i, upper):
        u = F(1, 2) + F(2 * i + 1 - m, 8 * m)
        if upper:
            u += F(-1 if q == 1 else 1, 200 * K**3)
        return circle(u, 1 if upper else -1)

    down = [end(D - p + 1, j, False) for j in range(D - p + 1)]
    up = [end(K - D - q + 1, j, True) for j in range(K - D - q + 1)]
    # 两侧分界在对应时刻的第一条内弦之前。分界和阈值按同一个分母排序。
    step = 12 * (K + 1)
    den = step * 48 * K

    def index(t):
        return step * (t - K)

    left = [circle(F(index(K - 1 + 2 * i) - step // 2, den), -1) for i in range(1, p)]
    right = [circle(F(index(2 * D + 2 * i - 1) - step // 3, den)) for i in range(1, q)]
    H = integral(up[-1:] + left + down + right + up[:-1])
    require(len(H) == K)
    require(all(area((0, 0), H[i - 1], H[i]) > 0 for i in range(K)))
    require(all(area((0, 0), a, b) != 0 for a, b in combinations(H, 2)))
    W = list(admissible(K, p, q, D))
    Q = [[0, 0] for w in W]
    scale = 1
    for j in range(U + V + 1):
        X = [w[j] for w in W]
        for r in range(min(X) + 1, max(X) + 1):
            u = index(j + D) + r
            a, b = den**2 - u**2, 2 * u * den
            for x, z in zip(X, Q):
                if x >= r:
                    z[0] += scale * a
                    z[1] += scale * b
            scale *= 32 * den
    Q = list(map(tuple, Q))
    # 外点取到足够远，使所有方向及三点次序均由最高次项决定。
    R = 1 + max(abs(t) for point in H + Q for t in point)
    return [(x * 16 * R**2, y * 16 * R**2) for x, y in H], sorted(Q)


def entry(H, x, y):
    S = [area(x, y, v) < 0 for v in H]
    a = next(i for i in range(len(H)) if not S[i] and S[(i + 1) % len(H)])
    return a, a + sum(S)


def encode(H, Q, p, q, D, record=None):
    """这里的坐标已使指定的正向弦向右。返回每个点的横步时刻集。"""
    K = len(H)
    U, V = size(K, p, q, D)
    path = [[(0, D)] for _ in Q]

    def walk(i, x, y):
        a, b = path[i][-1]
        require(a <= x and b <= y and 0 < y - x < K)
        while a < x or b < y:
            if a < x and b - a > 1:
                a += 1
            else:
                b += 1
            require(a <= x and b <= y and 0 < b - a < K)
            path[i].append((a, b))

    if record is not None:
        record.clear()
    for i, j in events(Q):
        a, b = entry(H, Q[i], Q[j])
        require(0 <= a < p and D <= b < D + q)
        x, y = path[i][-1]
        u, v = path[j][-1]
        x, y, u, v = max(x, a), max(y, b), max(u, a), max(v, b)
        u, y = max(u, x + 1), max(y, v + 1)
        require(a <= x < u < b <= v < y < K + a)
        if record is not None:
            record[i, j] = (x + 1, D + V - v)
        walk(i, x, y)
        walk(j, u, v)
    W = set()
    for i in range(len(Q)):
        walk(i, U, D + V)
        w = tuple(x for x, y in path[i])
        require(len(w) == U + V + 1 and w not in W)
        W.add(w)
        if record is not None:
            record[i] = tuple(t - x for t, x in enumerate(w) if t and x > w[t - 1])
    return W


def test(K, p, q, D):
    H, Q = build(K, p, q, D)
    if p + q <= 4:
        require(len(Q) == closed(K, p, q, D) == count(K, p, q, D))
    else:
        require(len(Q) == len(list(admissible(K, p, q, D))))
    require(all(area(*t) for t in combinations(H + Q, 3)))
    require(set(extreme(H + Q)) == set(H))
    require(all(area(*t) > 0 for t in combinations(H, 3)))
    W = encode(H, Q, p, q, D)
    if p + q <= 4:
        require(W == set(map(tuple, paths(K, p, q, D))))
    else:
        require(len(W) == len(Q))
    require(chi(H + Q) == K and max(direct(H, Q).values()) == 0)
    return len(Q)


def verify():
    cases = 0
    for K in range(3, 60):
        for p in range(1, 4):
            for q in range(1, 5 - p):
                for D in range(p, K - q + 1):
                    require(count(K, p, q, D) == closed(K, p, q, D))
                    cases += 1
    print("递推与反射公式一致，参数组数", cases, flush=True)
    boxes = 0
    for K in range(5, 13):
        for p in range(2, K - 1):
            for q in range(2, K + 1 - p):
                for D in range(p, K - q + 1):
                    check_corners(K, p, q, D)
                    boxes += 1
    print("强制空位的格路组已核对，参数组数", boxes, flush=True)
    require([count(6, 2, 3, D) - holes(2, 3) for D in (2, 3)] == [26, 26])
    data = {}
    for K in range(3, 8):
        for p in range(1, 4):
            for q in range(1, 5 - p):
                for D in range(p, K - q + 1):
                    data[K, p, q, D] = test(K, p, q, D)
    require([data[6, 2, 2, D] for D in (2, 3, 4)] == [13, 18, 13])
    for K in range(5, 8):
        for p in (1, 2):
            for D in range(p, K - (5 - p) + 1):
                data[K, p, 5 - p, D] = test(K, p, 5 - p, D)
                if p == 2:
                    require(data[K, 2, 3, D] == comb(K + 1, D + 1) - comb(K - 1, D) - 3)
    print("整数点集、实际凸包、所有弧增益、格路及最大凸子集核对通过，组数", len(data))
    print("六个外点且两段各有两条边，最大内点数依次为", *[data[6, 2, 2, D] for D in (2, 3, 4)])


if __name__ == "__main__":
    verify()
