"""用上链终点秩逐层缩短公共部分。计数与逐层核验均只用标准库。"""
from functools import cache
from itertools import combinations_with_replacement
from math import comb
from random import Random
from cube import build, volume
from periodic import events
from sector import measure, require, upper


@cache
def rows(N, A, B, r):
    """在每个固定秩内递归，最后使用普通杯帽界。"""
    if r == 0:
        return comb(A+min(N, B), A)
    return sum(rows(t, A, B, r-1) for t in range(N+1))


@cache
def box(N, A, B, r):
    """按末层实际需要的上链长度作差分求和。"""
    B = min(B, N)
    if A == 0:
        return comb(N+r, r)
    return sum(comb(A+j-1, j)*comb(N-j+r, r) for j in range(B+1))


def bound(K, a, b, d):
    N = K-1
    require(0 <= d <= min(a, b) and max(a, b) <= N)
    return box(N, a-d, b-d, d) + sum(
        box(N, a-i-1, b-i, i) for i in range(d))


def depth_one(K, a, b, h=None):
    """h 可取实际最长上链的边数。"""
    require(min(a, b) >= 1)
    if h is None:
        h = K-1
    base = comb(a+b, a)
    if h <= b:
        return base
    return base + (h-b)*comb(a+b-2, a-1) + (comb(a+b-2, a-2) if a >= 2 else 0)


def profile(P):
    """同时计算普通上链终点秩、正斜率上链起点秩和两种下链长度。"""
    P = sorted(P)
    n = len(P)
    require(n >= 1 and len({y for x, y in P}) == n)
    L = events(P)
    u, v, h, c = ([0]*n for _ in range(4))
    for i, j in L:
        u[j] = max(u[j], u[i]+1)
        if P[i][1] > P[j][1]:
            v[j] = max(v[j], v[i]+1)
        else:
            c[i] = max(c[i], c[j]+1)
    for i, j in reversed(L):
        h[j] = max(h[j], h[i]+1)
    return dict(zip(P, h)), dict(zip(P, c)), max(u), max(v)


def groups(P, values):
    part = {}
    for p in P:
        part.setdefault(values[p], []).append(p)
    return part.items()


def check_box(P, N, A, B, r):
    if not P:
        return
    h, c, u, v = profile(P)
    require(max(h.values()) <= N and max(c.values()) <= B)
    require(u <= A+r and v <= r and len(P) <= box(N, A, B, r))
    if r == 0:
        require(len(P) <= comb(A+min(N, B), A))
        return
    for t, part in groups(P, h):
        check_box(part, t, A, min(t, B), r-1)


def check_sample(P, K, a, b, d):
    N = K-1
    h, c, u, v = profile(P)
    require(max(h.values()) <= N and u <= a and v <= d and max(c.values()) <= b)
    require(len(P) <= bound(K, a, b, d))
    index = {p: min(d, b-c[p]) for p in P}
    for i, part in groups(P, index):
        check_box(part, N, a-i-int(i < d), b-i, i)
    if d != 1:
        return
    require(len(P) <= depth_one(K, a, b, max(h.values())))
    start = [p for p in P if h[p] <= b]
    require(len(start) <= comb(a+b, a))
    top = [p for p in P if h[p] > b and c[p] == b]
    if top:
        require(a >= 2)
        check_box(top, b, a-2, b, 0)
    for t, part in groups([p for p in P if h[p] > b and c[p] < b], h):
        check_box(part, t, a-1, b-1, 0)


def verify():
    # 用三种方式核对秩序列计数。
    total = direct = 0
    for N in range(1, 19):
        for r in range(N+1):
            for A in range(N-r+1):
                for B in range(N-r+1):
                    v = box(N, A, B, r)
                    require(v == rows(N, A, B, r))
                    total += 1
                    if N <= 7:
                        require(v == sum(comb(A+min((B,)+t), A) for t in
                                         combinations_with_replacement(range(N+1), r)))
                        direct += 1
    print("递推与闭式相符", total, "组，其中直接枚举秩序列", direct, "组。")
    count = samples = 0
    for K in range(2, 24):
        for a in range(K):
            for b in range(K):
                for d in range(min(a, b)+1):
                    tag = K, a, b, d
                    value = volume(*tag)
                    require(value <= min(bound(*tag), bound(K, b, a, d)))
                    if d == 1:
                        require(value <= depth_one(K, a, b))
                        require(bound(*tag) == comb(a+b, a)+(K-b)*comb(a+b-2, a-1))
                    count += 1
                    if K <= 7 and min(a, b):
                        P = build(*tag)
                        require(len(P) == value and all(x <= y for x, y in zip(measure(P), tag)))
                        check_sample(P, *tag)
                        samples += 1
    print("与球交下界核对", count, "组，逐层核验整数构造", samples, "组。")
    rng = Random(137)
    random_count = depth_count = 0
    for n in range(3, 17):
        for _ in range(35):
            while True:
                P = list(zip(rng.sample(range(4000), n), rng.sample(range(4000), n)))
                try:
                    tag = measure(P)
                except ValueError:
                    continue
                break
            for X in (P, [(y, x) for x, y in P]):
                p = measure(X)
                require(p[0] == tag[0])
                check_sample(X, *p)
                random_count += 1
                depth_count += int(p[-1] == 1)
    print("另行抽取的有向样本", random_count, "组，其中公共上限一步", depth_count, "组。")
    for tag in ((10, 3, 3, 1), (12, 3, 5, 1), (12, 4, 6, 2)):
        K, a, b, d = tag
        v = min(bound(*tag), bound(K, b, a, d))
        if d == 1:
            v = min(v, depth_one(K, a, b), depth_one(K, b, a))
        print("参数", tag, "下界", volume(*tag), "本次上界", v, "原分组上界", upper(*tag))


if __name__ == "__main__":
    verify()
