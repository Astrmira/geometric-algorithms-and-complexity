"""把扇区内的满段和多一步的路径转成网络，精确计算最少失效的约束。"""

from collections import defaultdict, deque
from itertools import product
from math import comb, prod
from random import Random

from lift import sectors
from verify_shortcuts import require
from window import P as EXAMPLE, slices


def transitions(n, edges, k):
    """每一对端点是否能走恰好 k 步或 k+1 步。"""
    reach = [[1 << i for i in range(n)]] + [[0] * n for _ in range(k + 1)]
    for x, y in edges:
        require(not reach[k + 1][x])
        for i in range(k + 1):
            reach[i + 1][y] |= reach[i][x]
    return [
        set((x, y) for y, r in enumerate(row) for x in range(n) if r >> x & 1) for row in reach[-2:]
    ]


class Network:
    def __init__(self, n, H, cost):
        self.n = n
        self.H = H
        self.cost = cost
        h = self.h = len(H) // 2
        self.m = n * h
        require(h >= 2 and len(cost) == len(H) == 2 * h and min(cost) >= 0)
        require(all(cost[t] + cost[t + h] > 0 for t in range(h)))
        R = set()
        I = set()
        O = set()
        for s, row in enumerate(H):
            A, B = transitions(n, row, cost[s])

            def link(x, y):
                return (s * n + x, ((s + 1) % (2 * h)) * n + y)

            R.update(link(i, j) for i, j in A)
            for x, y in B:
                u, v = link(x, y)
                I.add(v)
                O.add(u)
        inv = self.inv
        self.I = I
        self.O = O
        self.high = I | set(map(inv, O))
        self.low = O | set(map(inv, I))
        require(not self.low & self.high)
        self.links = R
        self.active = {(x, y) for x, y in R if x not in self.low and y not in self.high}
        X = {x for x, y in self.active}
        Y = {y for x, y in self.active}
        require(not X & set(map(inv, X)) and not Y & set(map(inv, Y)))
        require(X & self.high <= I and Y & self.low <= O)

    def inv(self, x):
        return (x + self.m) % (2 * self.m)

    def assign(self, edges):
        """在删去冲突后的网络里直接赋值，不需要求解布尔公式。"""
        inv = self.inv

        def mark(start, R):
            nxt = defaultdict(list)
            for x, y in R:
                nxt[x].append(y)
            S = set(start)
            Q = list(S)
            for x in Q:
                for y in nxt[x]:
                    if y not in S:
                        S.add(y)
                        Q.append(y)
            return S

        A = mark(self.high, edges)
        B = mark(self.low, [(y, x) for x, y in edges])
        plus = A | set(map(inv, B))
        minus = B | set(map(inv, A))
        require(not plus & minus)
        free = set(range(2 * self.m)) - plus - minus
        for x, y in edges:
            if x in free and y in free:
                plus.add(y)
                minus.add(inv(y))
        require(not plus & minus)
        for i in range(self.m):
            if i not in plus | minus:
                plus.add(i)
                minus.add(inv(i))
        require(len(plus) == self.m and not plus & set(map(inv, plus)))
        require(all(x not in plus or y in plus for x, y in edges))
        return plus

    def solve(self, nodes=False, weights=None):
        N = 2 * self.m
        S = 2 * N
        T = S + 1
        cc = range(N) if nodes else self.active
        if weights is None:
            weights = {x: 1 for x in cc}
        budget = 1 + sum(weights[x] for x in cc)
        caps = {}
        for x in self.high:
            caps[S, x] = budget
        for x in self.low:
            caps[x + N, T] = budget
        for x in range(N):
            caps[x, x + N] = weights[x] if nodes else budget
        for x, y in self.active:
            caps[x + N, y] = budget if nodes else weights[x, y]
        val, U = maxflow(S, T, caps)
        if nodes:
            bad = {x for x in range(N) if x in U and x + N not in U}
            edges = {(x, y) for x, y in self.active if x not in bad and y not in bad}
            deleted = {x % self.n for x in bad}
        else:
            bad = {(x, y) for x, y in self.active if x + N in U and y not in U}
            edges = self.active - bad
            deleted = {y % self.n for x, y in bad}
        require(sum(weights[x] for x in bad) == val)
        Z = self.assign(edges)
        fails = {(x, y) for x, y in self.links if x in Z and y not in Z}
        if not nodes:
            require(fails == bad)
        require(all(x % self.n in deleted or y % self.n in deleted for x, y in fails))
        return val, Z, deleted, bad

    def verify_groups(self, Z, D):
        n = self.n
        h = self.h
        c = self.cost

        def pair(t):
            return t[:h] + tuple(1 - a for a in t[:h])

        total = 0
        for word in product([0, 1], repeat=h):
            b = pair(word)
            V = {
                i
                for i in range(n)
                if i not in D and all(b[s] == int(s * n + i in Z) for s in range(2 * h))
            }
            L = [c[s] + b[(s + 1) % (2 * h)] - b[s] for s in range(2 * h)]
            w = prod(comb(c[s] + c[s + h], L[s]) if L[s] >= 0 else 0 for s in range(h))
            require(len(V) <= w)
            total += w
            if not V:
                continue
            for s, row in enumerate(self.H):
                A = [0] * n
                for x, y in row:
                    if x in V and y in V:
                        A[y] = max(A[y], A[x] + 1)
                require(max(A) <= L[s])
        require(n - len(D) <= total)
        return total


def maxflow(S, T, cap):
    """逐次增广，返回流量和残量网络的源侧。"""
    F = defaultdict(dict)
    for (x, y), z in cap.items():
        require(z > 0 and x not in F[y])
        F[x][y] = z
        F[y][x] = 0
    v = 0
    while True:
        Q = deque([S])
        prev = {S: None}
        while Q and T not in prev:
            x = Q.popleft()
            for y, w in F[x].items():
                if w and y not in prev:
                    Q.append(y)
                    prev[y] = x
        if T not in prev:
            return v, set(prev)
        path = []
        y = T
        while y != S:
            x = prev[y]
            path.append((x, y))
            y = x
        step = min(F[x][y] for x, y in path)
        v += step
        for x, y in path:
            F[x][y] -= step
            F[y][x] += step


def brute(G, cost):
    free = [x for x in range(G.m) if x not in G.low | G.high]
    best = sum(cost.values())
    for w in product([0, 1], repeat=len(free)):
        B = G.high | {x + a * G.m for a, x in zip(w, free)}
        best = min(best, sum(cost[x, y] for x, y in G.links if x in B and y not in B))
        if best == 0:
            break
    return best


def long_test(n, H, c):
    """独立核对长区间，一旦在同一记录重复就可以缩短。"""
    for r in range(len(H)):
        A = [0] * n
        for k in range(n * len(H) + 2):
            t = (r + k) % len(H)
            for x, y in H[t]:
                A[y] = max(A[y], A[x] + 1)
            A = [a - c[t] for a in A]
            if max(A) > 1:
                return False
    return True


def valid(n, H, c):
    h = len(H) // 2
    for s in range(len(H)):
        P = [0] * n
        for r in range(h):
            t = (s + r) % len(H)
            for x, y in H[t]:
                P[y] = max(P[y], P[x] + 1)
            P = [p - c[t] for p in P]
            if max(P) > 1:
                return False
    return True


def audit():
    rng = Random(370983)
    c = ok = fail = mixed = 0

    def case(G):
        nonlocal c, ok, fail, mixed
        C = {e: rng.randrange(1, 10) for e in sorted(G.links)}
        v, Z, D, _ = G.solve(False, C)
        U = G.verify_groups(Z, D)
        k, plus, remove, _ = G.solve(True)
        require((k == 0) == (v == 0))
        require(G.verify_groups(plus, remove) == U)
        require((v == 0) == long_test(G.n, G.H, G.cost))
        c += 1
        mixed += int(0 in G.cost)
        fail += int(v > 0)
        if G.m - len(G.high) <= 13:
            require(brute(G, C) == v)
            ok += 1

    H = slices(EXAMPLE)
    G = Network(len(EXAMPLE), H, [1] * 6)
    case(G)
    print("十二点例子，最少失效的满段约束数", G.solve()[0], "最少切断的记录数", G.solve(True)[0])
    for j in range(2200):
        n = rng.randrange(3, 11)
        h = rng.randrange(2, 6)
        P = [(rng.randrange(10**7), rng.randrange(10**7)) for _ in range(n)]
        H = sectors(h, P)
        ell = [1] * (2 * h)
        if j % 3:
            for s in range(h):
                ell[s], ell[s + h] = rng.choice(
                    [(0, 1), (1, 0), (1, 2), (2, 1), (2, 0), (0, 2), (1, 1)]
                )
        if valid(n, H, ell):
            case(Network(n, H, ell))
    print("半周合格", c, "含零长度", mixed, "出现失效", fail, "穷举位串比较", ok)


if __name__ == "__main__":
    audit()
