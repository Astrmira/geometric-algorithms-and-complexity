"""两列、凸子集上限和任意多组前后缀上链限制下的精确点数。"""

from bisect import bisect_left
from collections import Counter
from itertools import combinations, combinations_with_replacement, permutations
from random import Random

from periodic import endpoints, events
from permutation import levels
from strong_lace import lengths, match
from verify_shortcuts import require


def rows(r, F, D):
    """每行的最小列号。空行可取大于本行行号的下限。"""
    return [max(0, r - next((d for f, d in zip(F, D) if f > y), 0)) for y in range(r)]


def count(r, F, D):
    return sum(max(0, y + 1 - x) for y, x in enumerate(rows(r, F, D)))


def value(k, F, D):
    require(k >= 1 and len(F) == len(D) > 0)
    require(all(0 <= x <= k for x in (*F, *D)))
    require(list(F) == sorted(F) and list(D) == sorted(D, reverse=True))
    C = [count(r, F, D) for r in range(k + 1)]
    r = max(range(k), key=C.__getitem__)
    if C[r] < min(C[k], C[k - 1] + 1):
        return C[k - 1] + 1, k - 1, True
    return C[r], r, False


def construction(k, F, D):
    """普通格点按乘积序延拓，特殊点的排列值最大。"""
    n, r, extra = value(k, F, D)
    z = c = t = -1
    if extra:
        z = max(i for i, d in enumerate(D) if d == k)
        c = F.index(k)
        if z < c:
            t = F[z] - 1
            require(t >= r - D[c])
    W = []
    for y, lo in enumerate(rows(r, F, D)):
        if y < lo:
            continue
        for x in range(lo, y + 1):
            j = next(i for i, f in enumerate(F) if f > y)
            if 0 <= t <= y:
                j = max(j, c if x >= t else z)
            require(x >= r - D[j] and y < F[j])
            # 第二项的零与二分别表示特殊点左边和右边。
            W.append((j, 2 * int(0 <= t <= y), y, x))
    if extra:
        W.append((min(z, c), 1, -1, -1))
    W.sort()
    require(len(W) == n)
    order = sorted(range(n), key=lambda i: (-W[i][3], i))
    return [w[0] for w in W], [order.index(i) + 1 for i in range(n)]


def coordinates(v):
    base = 2 * len(v) + 1
    return [(i, -(base**w)) for i, w in enumerate(v)]


def windows(v):
    """转成每个数先负后正的序列，计算所有非空区间的严格递增子序列。"""
    n = len(v)
    H = [[0] * (n + 1) for i in range(n + 1)]
    for i in range(n):
        top = []
        for j in range(i, n):
            for z in (-v[j], v[j]):
                a = bisect_left(top, z)
                if a == len(top):
                    top.append(z)
                else:
                    top[a] = z
            H[i][j + 1] = len(top) - 1
    return H


def rank_grid(v, through=None):
    """先计算判别条件所用的格点，再检查每条边。"""
    n = len(v)
    W = windows(v)
    r = W[0][n]
    B = {(i, j) for i, j in combinations(range(n), 2) if v[i] < v[j]}
    M = lengths(n, B)
    L = list(map(max, zip(*M)))
    R = list(map(max, M))
    cut = max(i for i, x in enumerate(R) if x == r - 1)
    lo = [r - W[i][n] for i in range(n)]
    hi = [W[0][i + 1] - 1 for i in range(n)]
    a = []
    b = []
    for j in range(n):
        a.append(max([lo[j]] + [a[i] + 1 for i in range(j) if (i, j) not in B]))
        b.append(max([a[j]] + [b[i] + 1 for i in range(j) if (i, j) in B]))
        require(b[j] <= hi[j])
        for i in range(j + 1):
            require(
                W[i][j + 1] == 1 + max(M[p][q] for p in range(i, j + 1) for q in range(p, j + 1))
            )
            require(W[i][j + 1] <= hi[j] - lo[i] + 1)
    X = hi.copy()
    Y = hi.copy()
    for i in reversed(range(n)):
        Y[i] = min([hi[i]] + [Y[j] - 1 for j in range(i + 1, n) if (i, j) in B])
        X[i] = min([Y[i]] + [X[j] - 1 for j in range(i + 1, n) if (i, j) not in B])
        require(lo[i] <= a[i] <= X[i] and b[i] <= Y[i] <= hi[i])
    C = list(zip(a[: cut + 1] + X[cut + 1 :], b[: cut + 1] + Y[cut + 1 :]))
    for i, (x, y) in enumerate(C):
        require(lo[i] <= x <= y <= hi[i])
        if R[i] == r - 1:
            require(y == L[i])
        if L[i] == r - 1:
            require(x == r - 1 - R[i])
    for i, j in combinations(range(n), 2):
        d = int((i, j) in B)
        require(C[i][d] < C[j][d])
    if through is None:
        through = not any(
            M[i][j] == r - 1 and max(v[i + 1 : j], default=0) > max(v[i], v[j])
            for i, j in combinations(range(n), 2)
        )
    if r >= 2 and through:
        E = [
            (i, j)
            for i, j in combinations(range(n), 2)
            if M[i][j] == r - 1 and C[i][1] + 1 >= C[j][0]
        ]
        require(match(E) <= 1)
        capacity = sum(
            any(lo[i] - 1 <= x <= y <= hi[i] for i in range(n))
            for y in range(r - 1)
            for x in range(y + 1)
        )
        require(n <= capacity + 1)
    return r


def actual(k, F, D):
    slots, v = construction(k, F, D)
    if not v:
        return
    U, C = endpoints(len(v), events(coordinates(v)))
    require(max(map(max, U)) <= 2)
    require(max(U[i][j] + C[i][j] for i in range(len(v)) for j in range(i, len(v))) <= k)
    for z, (f, d) in enumerate(zip(F, D)):
        for i, x in enumerate(slots):
            for j in range(i, len(v)):
                if slots[j] <= z:
                    require(C[i][j] + 1 <= f)
                if x >= z:
                    require(C[i][j] + 1 <= d)


def orders():
    N = 0
    for n in range(1, 8):
        for P in permutations(range(1, n + 1)):
            rank_grid(P)
            N += 1
    print("七点以内排列窗口、两端秩和匹配通过，组数", N)


def run():
    from shadow import maximum, ranks
    from permutation import signotopes

    orders()
    N = 0
    for n, types in signotopes(7):
        for T in types:
            if any(x > 2 for x, y in ranks(n, T)[0].values()):
                continue
            G = levels(n, T)[2]
            v = [
                1 + sum(G[i, j] == 1 for i in range(j)) + sum(G[j, i] == 2 for i in range(j + 1, n))
                for j in range(n)
            ]
            require(sorted(v) == list(range(1, n + 1)))
            rank_grid(v, windows(v)[0][n] == maximum(n, T))
            N += 1
    print("四点条件且下链至多两步的截断核对通过，组数", N)
    group = Counter()
    rng = Random(20270101)
    for k in range(1, 8):
        for m in range(1, 4):
            for F in combinations_with_replacement(range(k + 1), m):
                for G in combinations_with_replacement(range(k + 1), m):
                    D = G[::-1]
                    _, _, h = value(k, F, D)
                    group["参数"] += 1
                    if h:
                        if F.index(k) > m - 1 - G.index(k):
                            group["分开"] += 1
                        else:
                            group["相交"] += 1
                    actual(k, F, D)
                    group["整数点"] += 1
    for k in range(2, 12):
        for _ in range(30):
            m = rng.randint(4, 10)
            F = sorted([k] + [rng.randrange(k + 1) for i in range(m - 1)])
            D = sorted([k] + [rng.randrange(k + 1) for i in range(m - 1)], reverse=True)
            actual(k, F, D)
            group["整数点"] += 1
    print("分段和插点核对通过", dict(group))


if __name__ == "__main__":
    run()
