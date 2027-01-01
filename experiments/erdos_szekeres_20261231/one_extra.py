"""首个反例恰有 K+4 个中心时，列出全部符合计数条件的端点参数。"""

from collections import defaultdict
from itertools import combinations_with_replacement as rising, product
from functools import cache
from math import comb
from cube import ball
from thin_cut import W
from verify_shortcuts import require
import sys


@cache
def weight(a, b):
    return comb(a + b, b) if min(a, b) >= 0 else 0


def two(T):
    return sum(weight(a - 1, b) for a, b in T), sum(weight(a, b - 1) for a, b in T)


def falling(limit, size):
    return (v[::-1] for v in rising(range(limit + 1), size))


def choices(A, B):
    L = B + 2
    R = A + 2
    n = A + B + 3
    # 右端凸段的所有可能，按两张低级表的容量分组。
    ends = [(A, n), (n, B)]
    X, Y = [2 ** (n - 1) - sum(W(n, a - t, b - 1 + t) for a, b in ends) for t in (1, 0)]
    right = defaultdict(list)
    for b in rising(range(B + 1), R):
        T = list(zip(range(1, R + 1), b))
        x, y = two(T)
        right[X - x, Y - y].append(T)
    for u in range(1, L):
        # 从零开始编号。第一次不凸的前缀末点是 f=L+2-u。
        last = []
        for g in falling(A + 1, u - 1):
            T = list(zip(g, range(u - 1, 0, -1)))
            x, y = two(T)
            last.append((x, y, T))
        for l in falling(A, L - u + 1):
            head = list(zip(l, range(L, u - 1, -1)))
            x, y = two(head)
            for h in range(u, L):
                if l[-1] + h > n - 2:
                    continue
                for a in range(A + 2):
                    v = x + weight(a - 1, h)
                    w = y + weight(a, h - 1)
                    for i, j, tail in last:
                        for T in right.get((v + i, w + j), ()):
                            yield u, [ends[0]] + head + [(a, h)] + tail + [(0, 0)] + T + [ends[1]]


def allowed(k, T):
    n = k - 1
    if sum(W(k, a, b) for a, b in T) != 2**n + 1:
        return False
    if any(a + b > n - 1 for a, b in T[1:-1]):
        return False
    if any(t[0] + u[1] > n - 2 for t, u in zip(T[1:-2], T[2:-1])):
        return False
    prefix = 0
    for j, (a, b) in enumerate(T):
        inner = 0 < j < len(T) - 1
        if inner and prefix > 2**n - ball(n, b):
            return False
        prefix += W(k, a, b)
        if inner and prefix <= ball(n, a):
            return False
    # 降级后，任意连续子表也可放大其首末两簇。
    for r in range(1, k):
        m = n - r
        for i in range(r + 1):
            j = r - i
            mass = 0
            for a, b in T:
                if a < i or b < j:
                    continue
                if mass + ball(m, b - j) > 2**m:
                    return False
                mass = max(mass + W(m + 1, a - i, b - j), ball(m, a - i))
            if mass > 2**m:
                return False
    return True


def tables(k):
    for A in range(k - 3):
        B = k - 4 - A
        for u, T in choices(A, B):
            if allowed(k, T):
                require(max(a for a, b in T[1 : B + 4]) > A or T[B + 4 - u][1] > B)
                yield u, T


def brute(k):
    # 只用直积和逐项核对，独立检查两边按容量配对的步骤。
    n = k - 1
    for A in range(k - 3):
        B = k - 4 - A
        L = B + 2
        R = A + 2
        for u in range(1, L):
            for x in product(range(A + 1), repeat=L - u + 1):
                if x != tuple(sorted(x, reverse=True)):
                    continue
                for z in product(range(A + 2), repeat=u):
                    if z[1:] != tuple(sorted(z[1:], reverse=True)):
                        continue
                    for h in range(u, L):
                        left = list(
                            zip(x + z, list(range(L, u - 1, -1)) + [h] + list(range(u - 1, 0, -1)))
                        )
                        for b in product(range(B + 1), repeat=R):
                            if b != tuple(sorted(b)):
                                continue
                            T = (
                                [(A, n)]
                                + left
                                + [(0, 0)]
                                + list(zip(range(1, R + 1), b))
                                + [(n, B)]
                            )
                            if allowed(k, T):
                                yield u, T


def check(limit):
    for k in range(4, limit + 1):
        S = list(tables(k))
        if k <= 7:
            require(sorted(S) == sorted(brute(k)))
        print("层", k, "候选表", len(S), "不同参数", len({tuple(t) for u, t in S}), flush=True)


if __name__ == "__main__":
    check(int(sys.argv[1]) if len(sys.argv) > 1 else 10)
