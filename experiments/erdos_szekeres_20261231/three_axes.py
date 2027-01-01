"""六方向的路径高度和有界例外点数的有限核验。生成公式只用标准库。"""

import itertools as it
from argparse import ArgumentParser
from pathlib import Path
from time import monotonic

from shadow_sat import Formula
from verify_shortcuts import require


def cardinality(Y, inputs, n):
    """合并空位的数目，禁止出现第 len(inputs)-n+1 个空位。"""
    v = Y.var
    add = Y.clauses.append

    def vars(a, b):
        if a + 1 == b:
            return [-inputs[a]]
        return [v(("缺", a, b, k)) for k in range(1, b - a + 1)]

    def merge(a, b, T):
        if b - a == 1:
            return
        m = (a + b + 1) // 2
        L = vars(a, m)
        R = vars(m, b)
        for B in (R, L):
            for i, u in enumerate(B):
                add([-u, T[i]])
        for i, u in enumerate(L):
            for j, w in enumerate(R):
                add([-u, -w, T[i + j + 1]])
        merge(m, b, R)
        merge(a, m, L)

    top = vars(0, len(inputs))
    merge(0, len(inputs), top)
    add([-top[len(inputs) - n]])


def positions():
    """第 s 位表示离开扇区 s 时的高低，低到低的扇区再记一位入边信息。"""
    X = []
    for z in range(8):
        w = tuple(z >> i & 1 for i in range(3))
        w += tuple(1 - x for x in w)
        flat = [s for s in range(6) if not w[s - 1] and not w[s]]
        for f in range(1 << len(flat)):
            X.append((w, {s: f >> j & 1 for j, s in enumerate(flat)}))
    require(len(X) == 26)
    return X


def compatible(P, Q, s):
    u, A = P
    v, B = Q
    a, b = u[s - 1], u[s]
    c, d = v[s - 1], v[s]
    if a > d or b > c:
        return False
    if a == b == c == d:
        if not a:
            return not A[s] and B[s]
        t = (s + 3) % 6
        return A[t] and not B[t]
    return True


class Prism:
    def __init__(self, R=(4, 3, 3), n=27, exceptions=0):
        self.R = R
        self.n = n
        self.Y = Y = Formula()
        self.v = V = Y.var
        self.add = add = Y.clauses.append
        self.exceptions = exceptions
        if exceptions:
            require(1 <= n - exceptions <= 26)
            self.X = X = positions() + [None] * exceptions
        else:
            self.X = X = list(it.product(*map(range, R)))
            require(1 <= n <= len(X))
        v = len(X)
        self.live = live = lambda i: V(("有", i))
        self.arc = arc = lambda i, j, s: (
            V(("向", i, j, s % 6)) if i < j else V(("向", j, i, (s + 3) % 6))
        )
        # 转向在有序三元组上交替，弦方向在反转时加三。
        self.pos = pos = lambda i, j, k: (
            (-1) ** ((i > j) + (j > k) + (i > k)) * V(("转", tuple(sorted([i, j, k]))))
        )
        self.G = G = lambda i, t: V(("高", i, t % 6))
        self.I = I = lambda i, t: V(("来", i, t % 6))
        self.O = O = lambda i, t: V(("去", i, t % 6))
        self.double = double = lambda i, j, s: V(("两步", i, j, s % 6))
        self.relate = relate = lambda i, j, s: V(("二", i, j, s % 6))
        self.opt = opt = {}
        for i, j in it.combinations(range(v), 2):
            if exceptions:
                L = [s for s in range(6) if j >= 26 or compatible(X[i], X[j], s)]
            else:
                L = [s + 3 * (a > b) for s, (a, b) in enumerate(zip(X[i], X[j])) if a != b]
            opt[i, j] = L
            opt[j, i] = [(s + 3) % 6 for s in L]
            W = [arc(i, j, s) for s in L]
            add([-live(i), -live(j)] + W)
            for z in W:
                add([-z, live(i)])
                add([-z, live(j)])
            for x, y in it.combinations(W, 2):
                add([-x, -y])
        # 两步路径的端点标志和每个非零秩的直接前驱。
        for i, p in enumerate(X):
            for s in range(6):
                add([-I(i, s), G(i, s)])
                add([-O(i, s), G(i, s + 2)])
                if s < 3:
                    add([-G(i, s), -G(i, s + 3)])
            if exceptions:
                if i >= 26 or n - exceptions == 26:
                    add([live(i)])
                continue
            for s in range(3):
                if p[s] > 0:
                    T = [arc(j, i, s) for j, q in enumerate(X) if q[s] + 1 == p[s]]
                    add([-live(i)] + T)
        for i, j in it.combinations(range(v), 2):
            if exceptions and i >= 26:
                # 例外点可按前三个扇区共同的投影排序。
                add([arc(i, j, r) for r in range(3)])
            for s in opt[i, j]:
                for a, b, t in [(i, j, s), (j, i, (s + 3) % 6)]:
                    z = arc(a, b, t)
                    add([-z, -G(a, t - 1), -G(b, t + 3)])
                    add([-z, -I(a, t - 1), -O(b, t + 1)])
        # 先看三角形上的扇区次序，再标出同一扇区里的两步。
        for i, j, k in it.combinations(range(v), 3):
            for a, b, c in [(i, j, k), (j, k, i), (k, i, j)]:
                for s in opt[a, b]:
                    for t in opt[b, c]:
                        if (t - s) % 6 >= 3:
                            continue
                        L = [-arc(a, b, s), -arc(b, c, t)]
                        add(L + [arc(a, c, r) for r in opt[a, c] if (r - s) % 6 <= (t - s) % 6])
                for s in opt[a, b]:
                    if s not in opt[b, c]:
                        continue
                    for r, e, f in [(s, a, c), ((s + 3) % 6, c, a)]:
                        u = pos(e, b, f)
                        L = [-arc(e, b, r), -arc(b, f, r), -u]
                        for q in [I(f, r), O(e, r), -relate(e, b, r), relate(b, f, r)]:
                            add(L + [q])
                        add(L + [double(e, f, r)])
                        if exceptions and k < 26 and (not X[f][0][r] or X[e][0][r - 1]):
                            add(L)
            for a, b, c in [(k, j, i), (j, i, k), (i, k, j)]:
                for s in opt[a, b]:
                    for t in opt[b, c]:
                        if not 0 < (t - s) % 6 < 3:
                            continue
                        add(
                            [-arc(a, b, s), -arc(b, c, t)]
                            + [arc(a, c, r) for r in opt[a, c] if (r - s) % 6 <= (t - s) % 6]
                        )
        if not exceptions:
            self.boxcycles()
        for s in range(3):
            self.gons(s)
        if exceptions:
            if n - exceptions < 26:
                cardinality(Y, [live(i) for i in range(26)], n - exceptions)
        else:
            cardinality(Y, [live(i) for i in range(v)], n)

    def gons(self, t):
        """两扇区链长一至三步记为一至三，三扇区链长一至四步记为四至七。"""
        X = self.X
        n = len(X)
        V, add = self.v, self.add
        arc = self.arc

        def ray(i, j, s):
            return s % 6 in self.opt.get((i, j), ())

        def gap(i, j, s):
            if self.exceptions:
                return 2
            return abs(X[i][s % 3] - X[j][s % 3])

        def double(i, j, s):
            return self.double(i, j, s)

        def link(u, i, j, q=1):
            return V(("半圈", u % 6, i, j, q))

        for u in (t, t + 3):
            a, b, c = [(u + r) % 6 for r in range(3)]

            def tri(i, j):
                return any(ray(i, j, s) for s in (a, b, c))

            for i in range(n):
                for j in range(n):
                    if not tri(i, j):
                        continue
                    if ray(i, j, a):
                        add([-arc(i, j, a), link(u, i, j)])
                        if gap(i, j, a) >= 2:
                            add([-double(i, j, a), link(u, i, j, 2)])
                    if ray(i, j, b):
                        add([-arc(i, j, b), link(u, i, j)])
                        if gap(i, j, b) >= 2:
                            add([-double(i, j, b), link(u, i, j, 2)])
                    if ray(i, j, c) and gap(i, j, c) >= 2:
                        add([-double(i, j, c), link(u, i, j, 5)])
                    for d in range(1, 4):
                        add([-link(u, i, j, d), link(u, i, j, d + 3)])
                        if d > 1:
                            add([-link(u, i, j, d), link(u, i, j, d - 1)])
                    for d in [5, 6, 7]:
                        add([-link(u, i, j, d), link(u, i, j, d - 1)])
            for i, j, k in it.permutations(range(n), 3):
                if not tri(i, k):
                    continue
                if ray(i, j, a) and ray(j, k, b):
                    for e in range(1, min(gap(i, j, a), 2) + 1):
                        for f in range(1, min(gap(j, k, b), 2) + 1):
                            if e == f == 2:
                                continue
                            add(
                                [
                                    -(arc(i, j, a) if e == 1 else double(i, j, a)),
                                    -(arc(j, k, b) if f == 1 else double(j, k, b)),
                                    link(u, i, k, e + f),
                                ]
                            )
                if (ray(i, j, a) or ray(i, j, b)) and ray(j, k, c):
                    for e in (1, 2, 3):
                        for f in range(1, min(gap(j, k, c), 2) + 1):
                            if e + f > 4:
                                continue
                            add(
                                [
                                    -link(u, i, j, e),
                                    -(arc(j, k, c) if f == 1 else double(j, k, c)),
                                    link(u, i, k, e + f + 3),
                                ]
                            )
        for i, j in it.permutations(range(n), 2):
            if not any(ray(i, j, t + r) for r in range(3)):
                continue
            add([-link(t, i, j, 7), -link(t + 3, j, i, 6)])
            add([-link(t, i, j, 6), -link(t + 3, j, i, 7)])

    def boxcycles(self):
        """六条边依次经过六个扇区时，不许再向其中一条边插点。"""
        X = self.X
        R = self.R
        for U in it.product(*(it.combinations(range(r), 2) for r in R)):
            A = [X.index(tuple(U[i][int((t - i - 1) % 6 < 3)] for i in range(3))) for t in range(6)]
            for t in range(6):
                s = t % 3
                i, j = A[t], A[(t + 1) % 6]
                require(self.opt[i, j] == [t])
                for b in range(U[s][0] + 1, U[s][1]):
                    k = X.index(tuple(b if o == s else x for o, x in enumerate(X[i])))
                    self.add([-self.live(a) for a in A] + [-self.live(k), -self.pos(i, k, j)])


def solve(P, solver, folder):
    from sat_trace import exclude

    name = "a" + "".join(map(str, P.R)) + "_" + str(P.n)
    if P.exceptions:
        name = "e" + str(P.exceptions) + "_" + str(P.n)
    Y = P.Y
    print("开始核验", name, "变量数", len(Y.names), "子句数", len(Y.clauses), flush=True)
    if folder:
        folder.mkdir(parents=True, exist_ok=True)
        base = folder / name
        Y.save(base.with_suffix(".cnf"))
    start = monotonic()
    stats = exclude(Y, solver, base.with_suffix(".proof") if folder else None)
    print(
        "已排除",
        name,
        "冲突数",
        stats["conflicts"],
        "用时秒",
        round(monotonic() - start, 2),
        flush=True,
    )


if __name__ == "__main__":
    args = ArgumentParser(description="六方向下按路径高度或例外点数排除二十七点")
    args.add_argument("--sizes", type=int, nargs=3, default=[4, 3, 3])
    args.add_argument("--solver", default="cadical300")
    args.add_argument("--proof", type=Path)
    args.add_argument("--exceptions", type=int, default=0)
    opt = args.parse_args()
    solve(Prism(tuple(opt.sizes), exceptions=opt.exceptions), opt.solver, opt.proof)
