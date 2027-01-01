"用旧点直线的全部开胞腔排除三十二点例的四次逐点替换。"

from itertools import combinations
from fractions import Fraction as F
from periodic import events
from repair import examples, obstruction, shear
from binary import example
from verify_shortcuts import area
from collections import defaultdict, Counter

A = (16, 17, 19)
B = (23, 24, 25, 26)
C = (27, 28, 29, 30, 31)


def inslot(L):
    def z(a, b):
        return L[tuple(sorted((a, b)))] ^ (a > b)

    if not all(z(i, j) for i, j in combinations(B, 2)):
        return False
    R = [z(B[0], i) for i in C]
    h = R.count(0)
    if R != sorted(R) or R != [z(B[-1], i) for i in C]:
        return False
    if not 0 < h < len(C):
        return True
    return (
        all(z(i, j) for i, j in combinations(A, 2))
        and all(z(i, C[h]) and not z(i, B[-1]) for i in A)
        and z(B[-1], C[h])
    )


def olditems(P):
    # 固定左右端点，中间点在下链或上链由弦的方向决定。
    n = len(P)
    D = {(i, j, k): area(P[i], P[j], P[k]) > 0 for i, j, k in combinations(range(n), 3)}
    count = 0
    for S in combinations(range(n), 6):
        if any(
            D[a, b, c] != D[a, b, d] or D[a, c, d] != D[b, c, d]
            for a, b, c, d in combinations(S, 4)
        ):
            continue
        a, b = S[0], S[-1]
        W = (
            [a]
            + [i for i in S[1:-1] if D[a, i, b]]
            + [b]
            + [i for i in S[-2:0:-1] if not D[a, i, b]]
        )
        count += 1
        yield sum(1 << i for i in S), zip(W, W[1:] + W[:1], W[2:] + W[:2], W[3:] + W[:3])
    assert count == 12129


def pairs(n):
    return tuple(combinations(range(n), 2))


def cells(P, masks):
    # 每个四元组只关心一条边及其左右邻边。Z 记录删点后仍有该见证的方案。
    n = len(P)
    E = pairs(n)
    R = {e: t for t, e in enumerate(E)}
    L = [
        (P[i][1] - P[j][1], P[j][0] - P[i][0], P[i][0] * P[j][1] - P[i][1] * P[j][0]) for i, j in E
    ]
    Z = defaultdict(int)
    for f, seq in olditems(P):
        h = sum(1 << j for j, m in enumerate(masks) if not (f & m))
        for q in seq:
            Z[q] |= h
    M = [0] * len(masks)
    # 三个位集分别记录三个符号是否满足添加一点的条件。
    B = [[0, 0, 0] for t in E]
    I = [0, 0, 0]
    for q, J in enumerate(Z):
        for i, (a, b) in enumerate(zip(J, J[1:])):
            t = R[min(a, b), max(a, b)]
            B[t][i] |= 1 << q
            if (a > b) ^ (i == 1):
                I[i] |= 1 << q
        for h in range(len(masks)):
            if Z[J] >> h & 1:
                M[h] |= 1 << q
    # 沿每条直线扫一遍，在每段的两侧各取一点。同一胞腔只用一次。
    found = set()
    for j, (a, b, c) in enumerate(L):
        x, y = P[E[j][0]]
        buckets = defaultdict(list)
        u, v, w = I
        H = 0
        for t, (r, s, k) in enumerate(L):
            h = r * x + s * y + k
            g = r * b - s * a
            if g:
                buckets[F(-h, g)].append(t)
            if g < 0 or (g == 0 and h > 0):
                H ^= 1 << t
                p, q, l = B[t]
                u ^= p
                v ^= q
                w ^= l
        S = sorted(buckets)
        P0 = S[0] - 1
        m1, m2, m3 = B[j]
        for P1 in S + [S[-1] + 1]:
            for z in (0, 1):
                H1 = H ^ (z << j)
                if H1 in found:
                    continue
                found.add(H1)
                bad = (u ^ m1) & (v ^ m2) & (w ^ m3) if z else u & v & w
                J = [p for p, m in enumerate(M) if not bad & m]
                if J:
                    h = (P0 + P1) / 2
                    q = h.denominator
                    x0 = x * q + b * h.numerator
                    y0 = y * q - a * h.numerator
                    # 分母放大后偏移一个法向量，不会越过其它直线。
                    m = 10**15
                    yield H1, (x0 * m + (2 * z - 1) * a, y0 * m + (2 * z - 1) * b, q * m), J
            for i in buckets[P1]:
                H ^= 1 << i
                d, e, f = B[i]
                u ^= d
                v ^= e
                w ^= f
            P0 = P1
    assert len(found) == 109314
    print("胞腔数", len(found), flush=True)


class Core:
    def __init__(self, P, T, indices):
        self.keep = [i for i in range(len(P)) if i not in T]
        self.mask = sum(1 << indices[e] for e in combinations(self.keep, 2))
        self.old = shear([P[i] for i in self.keep])
        self.E = events(self.old)
        self.cache = {}

    def periodic(self, H, p):
        # 与保留点的所有直线同侧时，闭路圈数不变。
        h = H & self.mask
        if h in self.cache:
            return self.cache[h]
        x, y, d = p
        x = 10**6 * x + y
        n = len(self.old)
        a = []
        for i, (u, v) in enumerate(self.old):
            dx, dy = x - u * d, y - v * d
            assert dx
            a.append((F(dy, dx), (i, n) if dx > 0 else (n, i)))
        a.sort()
        E = []
        i = 0
        for e in self.E:
            (u, v), (w, t) = (self.old[j] for j in e)
            while i < n and a[i][0].numerator * (w - u) < (t - v) * a[i][0].denominator:
                E.append(a[i][1])
                i += 1
            E.append(e)
        E.extend(e for r, e in a[i:])
        ok = not obstruction(n + 1, E, 6)
        self.cache[h] = ok
        return ok


def run():
    O = sorted(example())
    n = len(O)
    T = examples()
    assert max(abs(z) for p in O for z in p) < 50000
    U = A + B + C
    assert all(set(U).isdisjoint(t) for t in T)
    assert all(
        (area(O[i], O[j], O[k]) > 0) == any(i in H and j in H for H in (A, B, C))
        for i, j, k in combinations(U, 3)
    )
    # 第一步逐个排除，第二步只检查含最高点 6 的对。
    W = sorted({e for t in T for q in (1, 2) for e in combinations(t, q) if q == 1 or 6 in e})
    J = {e: j for j, e in enumerate(pairs(n))}
    V = [sum(1 << i for i in X) for X in W]
    G = [{i for i, X in enumerate(W) if set(X) <= set(t)} for t in T]
    cores = [Core(O, t, J) for t in T]
    count = Counter()
    for H, p, Q in cells(O, V):
        z = inslot({x: H >> J[x] & 1 for x in combinations(U, 2)})
        for core, S in zip(cores, G):
            rest = S.intersection(Q)
            if not rest or (z and all(len(W[i]) == 2 for i in rest)):
                continue
            if not core.periodic(H, p):
                continue
            for j in rest:
                if len(W[j]) == 1:
                    count[W[j][0]] += 1
                else:
                    assert z
    assert count == {6: 14193}
    print("首步必要条件通过的点号与方案数", dict(count))
    print("第二步通过必要条件的每个位置均满足三条链的空隙判据。")


if __name__ == "__main__":
    run()
