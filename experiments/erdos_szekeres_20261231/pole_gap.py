"""从指定点出发核对三组不等式、角区间分割和奇数个方向块。"""

from functools import cmp_to_key, lru_cache
from itertools import combinations, product
from math import lcm
from random import Random

from five_runs import build, cases, signs
from verify_shortcuts import area, hull, require

O = (0, 0)


def det(a, b):
    return a[0] * b[1] - a[1] * b[0]


def turn(a, b):
    return -1 if det(a, b) > 0 else 1 if det(a, b) < 0 else 0


def ordered(S):
    # 先上半圆后下半圆，各自反时针排序。
    return tuple(
        sorted(S, key=lambda z: (z[1] < 0 or (z[1] == 0 and z[0] < 0), cmp_to_key(turn)(z)))
    )


def rev(p):
    x, y = p
    return -x, -y


def semis(S):
    for i, z in enumerate(S):
        yield (z,) + tuple(p for p in S[i + 1 :] + S[:i] if det(z, p) > 0)


@lru_cache(maxsize=15000)
def size(S):
    """极角序已经放在一个开半圆中，按最后两点算最长链点数。"""
    d = {}
    for i, j in combinations(range(len(S)), 2):
        require(det(S[i], S[j]) > 0)
        d[i, j] = 1 + max((d[h, i] for h in range(i) if area(S[h], S[i], S[j]) > 0), default=1)
    return max(d.values(), default=len(S))


def find_three(W, t):
    answer = []
    for _ in range(3):
        j = next((j for j in range(t, len(W) + 1) if size(W[:j]) >= t), 0)
        if not j:
            return None
        answer.append(W[:j])
        W = W[j - 1 :]
    return tuple(answer)


def three(A, B, C):
    # 三组的每两组顺次接起来都必须在一个开半圆里。
    r = size(A) + size(B) + size(C)
    s = size(A + B) + size(B + C) + size(C + A)
    require(s >= r + 3)
    if r == len(A + B + C):
        require(s >= r + hull(A + B + C))
    return s - r


def split(S):
    W = list(semis(S))
    t = max(map(size, W))
    if t < 3:
        return None
    row = next((v for w in W if (v := find_three(w, t))), None)
    if row:
        L, A, R = row
    else:
        # 用区间本身和反向区间内的总射线数作极小化指标。
        def cost(U):
            return sum(det(U[0], p) * det(p, U[-1]) >= 0 for p in S)

        A = min((w[:j] for w in W for j in range(t, len(w) + 1) if size(w[:j]) == t), key=cost)
    a, b = A[0], A[-1]
    mid = tuple(sorted((p for p in S if det(a, p) < 0 and det(p, b) < 0), key=cmp_to_key(turn)))
    require(size(mid) <= t - (3 if row else 1))
    if row and mid:
        three(L, R, mid)
    outside = sorted(
        (p if det(a, p) > 0 else rev(p) for p in S if det(a, p) * det(p, b) < 0),
        key=cmp_to_key(turn),
    )
    for j in range(len(outside) + 1):
        X = tuple(p for p in outside[j:] if p in S)
        Y = tuple(rev(p) for p in outside[:j] if p not in S)
        if X and Y:
            three(A, X, Y)
        if max(size(X), size(Y)) > t - 2:
            continue
        bad = X + mid + Y
        good = (
            tuple(rev(p) for p in outside[j:] if p not in S)
            + A
            + tuple(p for p in outside[:j] if p in S)
        )
        require(len(set(good + bad)) == len(good + bad) == len(S))
        require(size(good) <= t and size(bad) <= t)
        return t, bool(row), len(bad), tuple(map(size, (X, mid, Y)))
    raise ArithmeticError("未找到分界")


def pattern(h, m, convex=True):
    """整数圆周中心加近乎径向的点簇。"""
    d = lcm(*(h * h + i * i for i in range(h)))
    P = []
    for i in (*range(0, h, 2), *range(1, h, 2)):
        k = (-1) ** i * (d // (h * h + i * i))
        u, v = k * (h * h - i * i), k * 2 * h * i
        T = 100 * (h + m) ** 3
        Q = []
        for j in range(m):
            a, b = T * T - j * T, j * (2 * m + (-j if convex else j))
            Q.append((a * u - b * v, a * v + b * u))
        P.append(tuple(Q))
    return P


def blocks(P):
    n = len(P)
    r = n // 2
    require(n == 2 * r + 1)
    S = sum(P, ())
    require(all(area(*T) for T in combinations((O,) + S, 3)))
    m = [size(B) for B in P]
    sides = [size(B + P[(i + r) % n]) for i, B in enumerate(P)]
    require(sum(sides) >= sum(m) + n)
    if n == 3:
        three(*P)
    return m, sides


def assignment(n):
    # 每个同向块最多取两点成链，三块内总共至多取四点。只去掉强制存在四点链的部分。
    P = [X[:z] for X, z in zip(pattern(5, max(n), False), n)]
    Q = sum((P[i] for i in (0, 3, 1, 4, 2)), ())
    e = signs(n)
    require(all(v * x > 0 for v, (x, _) in zip(e, Q)))
    for i, j in combinations(range(len(Q)), 2):
        require(e[i] * e[j] * det(Q[i], Q[j]) > 0)
    Y = build(n, False)
    vals = [False] * (len(Y.names) + 1)
    for S, j in Y.names.items():
        vals[j] = area(*(Q[i] for i in S)) > 0
    require(all(area(*T) for T in combinations((O,) + Q, 3)))
    for c in Y.clauses:
        require(any(vals[abs(j)] == (j > 0) for j in c))


def check():
    for h, m in product((3, 5, 7, 9), range(1, 9)):
        P = pattern(h, m)
        x, y = blocks(P)
        require(x == [m] * h and y == [m + 1] * h)
        if h == 3:
            require(max(map(size, semis(sum(P, ())))) == m + 1)
    print("奇数个方向块的取等构造已核对", 32)
    rng = Random(2431)
    summary = [0, 0]
    for k in range(420):
        S = []
        for _ in range(4 + k % 17):
            while True:
                p = (rng.randrange(-3000, 3001), rng.randrange(-3000, 3001))
                if p != O and all(area(a, b, p) for a, b in combinations([O] + S, 2)):
                    break
            S.append(p)
        S = ordered(S)
        out = split(S)
        if out:
            summary[int(out[1])] += 1
        if len(S) <= 10:
            ans = max(
                len(T)
                for l in range(1, len(S) + 1)
                for T in combinations(S, l)
                if hull((O,) + T) == l + 1
            )
            require(ans == max(map(size, semis(S))))
    print("随机整数点分割，无三段、有三段", summary)
    from onepole import example

    dense = []
    for K in range(7, 10):
        res = split(ordered(example(K)[1:]))
        require(res[0] == 3 and res[1] and res[2] <= 2)
        dense.append(res[2])
    print("三段满长的单侧构造，分界后另一侧点数", dense)
    rows = cases()
    require(len(rows) == 125)
    for n in rows:
        assignment(n)
    print("已核对五块射影顺序和三元组符号，组合数", len(rows))


if __name__ == "__main__":
    check()
