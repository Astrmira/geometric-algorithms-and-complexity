"""在圆周上分配不等大小的外簇，用无入选位置的格路生成中心。"""
from itertools import product, combinations
from math import comb
from functools import cache

from band import band_count
from fan import ideals, diagrams, code, uniform_size
from verify_shortcuts import require


def valid(p):
    K = len(p)
    return K >= 3 and all(-1 <= x <= K//2-1 and x <= p[i-1]+1
                          for i, x in enumerate(p))


def widths(p, i):
    K = len(p)
    return tuple(K-1-r-p[i-r] for r in range(1, p[i]+1))


def outer(p):
    require(valid(p))
    return [ideals(widths(p, i)) if t >= 0 else 0 for i, t in enumerate(p)]


def triangle(p):
    K = len(p)
    return any(j-i <= p[j] and k-j <= p[k] and K+i-k <= p[i]
               for i, j, k in combinations(range(K), 3))


def bounds(p):
    K = len(p)
    lo = [(s-K+1)//2 for s in range(K)]
    hi = [s//2 for s in range(K)]
    for i, q in enumerate(p):
        if q < 0:
            continue
        s = (2*i-q) % (2*K)
        cap = i-q-1 + (K if 2*i < q else 0)
        if s < K:
            hi[s] = min(hi[s], cap)
        else:
            lo[s-K] = max(lo[s-K], s-K-cap)
    return lo, hi


def middle(p):
    """直接在前 K 步按横坐标约束计数，终点横坐标为起点的负数。"""
    require(valid(p))
    K = len(p)
    lo, hi = bounds(p)
    total = 0
    for z in range(lo[0], hi[0]+1):
        dp = {z: 1}
        for s in range(1, K):
            dp = {x: dp.get(x, 0)+dp.get(x-1, 0) for x in range(lo[s], hi[s]+1)}
        total += dp.get(-z, 0)+dp.get(-z-1, 0)
    return total


@cache
def walks(K):
    out = []
    for w in product((0, 1), repeat=K):
        if sum(w) % 2:
            continue
        x = -sum(w)//2
        X, F = [], []
        for t, step in enumerate((w+tuple(1-u for u in w))*2):
            X.append(x)
            if step:
                if 0 <= x < K:
                    F.append(t-x)
                x += 1
        require(len(F) == K)
        out.append((w, tuple(X[:K]), tuple(F)))
    return out


def inner_paths(p):
    K = len(p)
    lo, hi = bounds(p)
    return [X for w, X, F in walks(K) if all(a <= x <= b for a, x, b in zip(lo, X, hi))]


def audit(p, detailed=False):
    K = len(p)
    O = outer(p)
    W = middle(p)
    gap = (1 << (K-1))-sum(O)-W
    require(gap >= 0 and (triangle(p) or gap == 0))
    if detailed:
        labels = {}
        for i, size in enumerate(O):
            if not size:
                continue
            ws = widths(p, i)
            for D in diagrams(K, ws+(0,)*(K-len(ws))):
                w = code(K, i, D)
                require(w not in labels)
                labels[w] = i
        require(len(labels) == sum(O))
        inner = set(inner_paths(p))
        require(len(inner) == W)
        for w, X, F in walks(K):
            selected = [i for i in range(K) if F[i] >= K+i-p[i]]
            require((not selected) == (X in inner))
            winners = [i for i in selected if all(F[i] > i+(j-i) % K for j in selected)]
            require(winners == ([labels[w]] if w in labels else []))
    return W, O, gap


def deficit(K, p):
    J = K-2*p
    return J*sum(comb(K, i) for i in range(p-J, -1, -J))


def verify():
    checked = full = 0
    for K in range(3, 8):
        for p in product(range(-1, K//2), repeat=K):
            if not valid(p):
                continue
            audit(p, K <= 6)
            checked += 1
            full += K <= 6
    print("不等参数表", checked, "其中逐条核对格路去向", full)
    for K in range(3, 33):
        for r in range(K//2):
            W, R, gap = audit((r,)*K)
            require(R == [uniform_size(K, r)]*K)
            require(W == band_count(K, r+1) and gap == deficit(K, r))
            require((gap == 0) == (3*r < K))
    for K, r in ((6, 0), (6, 1), (7, 1), (8, 2), (9, 3), (12, 4), (20, 7)):
        W, R, gap = audit((r,)*K)
        print("参数", K, r, "中心", W, "外圈", sum(R), "未分配", gap)


if __name__ == "__main__":
    verify()
