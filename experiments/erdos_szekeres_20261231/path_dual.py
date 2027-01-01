"""用整数流、逐点扫描和枚举分别计算递增序列的最大总分。"""

from itertools import combinations, product
from random import Random
from stretch import limits
from verify_shortcuts import area, require, POINTS


def ranks(P):
    U, V, H = limits(P)
    return [max(v) for v in zip(*U)], list(map(max, V)), H


def score(r, J):
    u, v, H = r
    if not J:
        return 0
    return u[J[0]] + v[J[-1]] + sum(H[i, j] - 1 for i, j in zip(J, J[1:]))


def best(r, t):
    u, v, H = r
    E = []
    D = 0
    for j in range(len(t)):
        e = max([u[j]] + [E[i] - t[i] + H[i, j] - 1 for i in range(j)])
        E.append(e)
        D = max(D, e + v[j] - t[j])
    return D


def flow(r, q, m):
    """每次在剩余网络选一条收益最大的增广路。"""
    u, v, H = r
    n = len(u)
    s, z = 2 * n, 2 * n + 1
    G = [[] for _ in range(z + 1)]

    def connect(i, j, w, c):
        a = len(G[i])
        b = len(G[j])
        G[i].append([j, w, c, b])
        G[j].append([i, -w, 0, a])
        return i, a

    connect(s, z, 0, q)
    for i in range(n):
        connect(s, i, u[i], q)
        connect(i, n + i, 0, m[i])
        connect(n + i, z, v[i], q)
        for j in range(i + 1, n):
            connect(n + i, j, H[i, j] - 1, q)
    total = 0
    for k in range(q):
        d = [None] * len(G)
        prev = [None] * len(G)
        d[s] = 0
        for _ in range(len(G) - 1):
            changed = False
            for i, L in enumerate(G):
                if d[i] is None:
                    continue
                for a, (j, w, c, b) in enumerate(L):
                    if c > 0 and (d[j] is None or d[j] < d[i] + w):
                        d[j] = d[i] + w
                        prev[j] = i, a
                        changed = True
            if not changed:
                break
        j = z
        used = set()
        while j != s:
            require(j not in used)
            used.add(j)
            i, a = prev[j]
            e = G[i][a]
            e[2] -= 1
            G[j][e[3]][2] += 1
            j = i
        total += d[z]
    # 直接读出各条递增序列并重新计分。
    paths = []
    for _ in range(q):
        i = s
        X = []
        while i != z:
            for j, w, c, b in G[i]:
                if (
                    i == s or (i < n and j == i + n) or (n <= i < s and (j == z or i - n < j < n))
                ) and G[j][b][2]:
                    G[j][b][2] -= 1
                    i = j
                    if i < n:
                        X.append(i)
                    break
            else:
                raise ArithmeticError("流量分解中断")
        paths.append(X)
    require(all(sum(i in J for J in paths) <= m[i] for i in range(n)))
    require(sum(score(r, J) for J in paths) == total)
    return total, paths


def brute(P):
    n = len(P)
    r = ranks(P)
    seq = [J for k in range(n + 1) for J in combinations(range(n), k)]
    length = [score(r, J) for J in seq]
    g = [
        max(score(r, sorted((*J, i))) - y for J, y in zip(seq, length) if i not in J)
        for i in range(n)
    ]
    costs = []
    for t in product(*(range(h + 1) for h in g)):
        d = best(r, t)
        require(d == max(y - sum(t[i] for i in J) for J, y in zip(seq, length)))
        require(sum(1 << (n - e) for e in t) <= (d + 1) << n)
        costs.append((t, d))
    tests = 0
    for m in product(range(3), repeat=n):
        q = 4
        a = flow(r, q, m)[0]
        b = min(q * d + sum(x * y for x, y in zip(t, m)) for t, d in costs)
        require(a == b)
        tests += 1
    return len(costs), tests


def main():
    rng = Random(983270)
    A = B = 0
    for n in range(1, 6):
        for _ in range(3):
            while True:
                P = [(i, rng.randint(-50, 50)) for i in range(n)]
                if all(area(*T) for T in combinations(P, 3)):
                    break
            a, b = brute(P)
            A += a
            B += b
    print("对比扫描与序列枚举", A, "组，对比整数流与代价枚举", B, "组。")
    from binary import example

    for W in (POINTS, example()):
        P = sorted((x * 10**6 + y, y) for x, y in W)
        n = len(P)
        r = ranks(P)
        for s in range(1, 6):
            q = 1 << s
            w = flow(r, q, [1] * n)[0]
            t = (s + 1) * n - q
            require(w >= t)
            print("点数", n, "路径条数", q, "最高总分", w, "目标", t)


if __name__ == "__main__":
    main()
