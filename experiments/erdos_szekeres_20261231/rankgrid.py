"""格路之间的短距离点对。把秩严格递增与同端点限制写成有限公式。"""

from itertools import combinations, combinations_with_replacement
from pathlib import Path
from time import monotonic
from gates import paths, size
from shadow_sat import Formula
from three_axes import cardinality
from sat_trace import exclude
from verify_shortcuts import require
from argparse import ArgumentParser


def cells(z, w):
    return [(i + 1, j) for i, (x, y) in enumerate(zip(z, w)) for j in range(y + 1, x + 1)]


def labels(a, b, bands=0):
    """第 i 列高度的补数，即第 i 个横步前的竖步数。"""
    L = list(combinations_with_replacement(range(b + 1), a))
    if not bands:
        return L
    K = a + b - 1
    D = a - 1
    U, V = size(K, 2, 3, D)
    require((a, b) == (U, V))
    return [tuple(i - x for i, x in enumerate(w) if i and w[i - 1] != x) for w in paths(K, 2, 3, D)]


class Rank(Formula):
    def __init__(self, a, b, n, dist=3, bands=1, flags=0):
        super().__init__()
        require(a >= 2 and b >= 2 and dist >= 0 and bands in (0, 1) and 0 <= flags <= 3)
        self.a = a
        self.b = b
        self.n = n
        self.dist = dist
        self.bands = bands
        self.W = W = labels(a, b, bands)
        self.N = N = len(W)
        require(1 <= n <= N)
        add = self.clauses.append
        v = self.var
        live = self.live = lambda i: v(("占", i))
        self.A = A = [[] for _ in W]
        self.E = E = {}
        self.C = C = {}
        for x, y in combinations(range(N), 2):
            if dist and sum(abs(t - u) for t, u in zip(W[x], W[y])) > dist:
                continue
            L = []
            for i, j in ((x, y), (y, x)):
                B = cells(W[i], W[j])
                if not B:
                    continue
                g = v(("边", i, j))
                L.append(g)
                E[i, j] = g
                C[i, j] = B
                A[i].append(j)
                add([-g, live(i)])
                add([-g, live(j)])
                self.ranks(i, j, g, B)
            add([-live(x), -live(y)] + L)
            if len(L) > 1:
                add([-L[0], -L[1]])
        if n == N:
            for i in range(N):
                add([live(i)])
        else:
            cardinality(self, [live(i) for i in range(N)], n)
        self.turns(flags)
        self.chain(1, a)
        self.chain(-1, b)

    def R(self, x, y, d, r):
        return self.var(("秩", x, y, d, r))

    def ranks(self, x, y, g, B):
        add = self.clauses.append
        R = self.R
        for d, m in ((1, self.a), (-1, self.b)):
            add([R(x, y, d, 1)])
            add([-R(x, y, d, m + 1)])
            for t in range(1, m):
                add([-R(x, y, d, t + 1), R(x, y, d, t)])
        # 选定列 i 后，允许的第二秩恰好是一个整数区间。
        for i in range(1, self.a + 1):
            T = [self.b + 1 - j for r, j in B if r == i]
            H = [-g, -R(x, y, 1, i), R(x, y, 1, i + 1)]
            if T:
                add(H + [R(x, y, -1, min(T))])
                add(H + [-R(x, y, -1, max(T) + 1)])
            else:
                add(H)

    def turns(self, flags):
        v = self.var
        add = self.clauses.append
        E = self.E
        self.T = T = {}
        for (x, y), e in E.items():
            for z in self.A[y]:
                if z == x:
                    continue
                f = E[y, z]
                H = [-e, -f]
                if not flags & 1:
                    if (x, z) in E:
                        add(H + [E[x, z]])
                    elif (z, x) in E:
                        add(H)
                t = T[x, y, z] = v(("左", x, y, z))
                for d, m in ((1, self.a), (-1, self.b)):
                    for i in range(1, m + 1):
                        add(H + [-d * t, -self.R(x, y, d, i), self.R(y, z, d, i + 1)])
        if flags & 2:
            for (x, y, z), t in T.items():
                for w in self.A[z]:
                    if w in (x, y) or (x, z, w) not in T or (x, y, w) not in T:
                        continue
                    H = [-E[x, y], -E[y, z], -E[z, w], -E[x, z], -E[y, w]]
                    for i, j, k in combinations((t, T[x, y, w], T[x, z, w], T[y, z, w]), 3):
                        add(H + [i, -j, k])
                        add(H + [-i, j, -k])

    def chain(self, d, m):
        E = self.E
        add = self.clauses.append
        v = self.var

        # 一条满长链上的第 t 条边必须能取到对应秩 t。
        # 这里只按可能性筛去部分传播，无须额外假定启用的边真取到 t。
        def allows(x, y, t):
            return any((i if d > 0 else self.b + 1 - j) == t for i, j in self.C[x, y])

        step = {(x, x, y): g for (x, y), g in E.items() if allows(x, y, 1)}
        for t in range(2, m + 1):
            ok = {e for e in E if allows(*e, t)}
            new = {}
            for (p, x, y), e in step.items():
                for z in self.A[y]:
                    if z == p or z == x or (y, z) not in ok:
                        continue
                    if (z, p) in E and (p, z) not in E:
                        continue
                    f = d * v(("端", p, z)) if t == m else v(("链", p, y, z, d, t))
                    add([-e, -E[y, z], -d * self.T[x, y, z], f])
                    new[p, y, z] = f
            step = new


def run(a, b, n, dist=3, bands=1, flags=0, proof="", solver="cadical300"):
    start = monotonic()
    T = Rank(a, b, n, dist, bands, flags)
    print(
        "规模",
        len(T.names),
        len(T.clauses),
        len(T.W),
        len(T.T),
        "建立耗时",
        round(monotonic() - start, 2),
        flush=True,
    )
    if proof:
        folder = Path(proof)
        folder.mkdir(exist_ok=True)
        f = folder / ("r" + "".join(map(str, [a, b, n, dist, bands, flags])))
        T.save(f.with_suffix(".cnf"))
        report = exclude(T, solver, f.with_suffix(".proof"))
        print(
            "已排除，冲突数",
            report["conflicts"],
            "耗时秒",
            round(monotonic() - start, 2),
            flush=True,
        )
    else:
        from pysat.solvers import Solver

        with Solver(name=solver, bootstrap_with=T.clauses) as S:
            b = S.solve()
            print(
                "有候选模型" if b else "已排除",
                "冲突数",
                S.accum_stats()["conflicts"],
                "耗时秒",
                round(monotonic() - start, 2),
                flush=True,
            )
            if b:
                M = set(S.get_model())
                print("空位", [z for i, z in enumerate(T.W) if T.live(i) not in M], flush=True)


def main():
    parser = ArgumentParser(description=__doc__)
    for field, label in (
        ("a", "第一秩上限"),
        ("b", "第二秩上限"),
        ("n", "点数"),
        ("dist", "格路距离，零表示全部"),
        ("bands", "零为矩形，一为两段边界"),
        ("flags", "零为基本公式，一跳过传递，二附加四点条件"),
    ):
        parser.add_argument(field, type=int, help=label)
    parser.add_argument("proof", nargs="?", default="", help="导出公式和证明的目录")
    parser.add_argument("solver", nargs="?", default="cadical300", help="求解器")
    run(**vars(parser.parse_args()))


if __name__ == "__main__":
    main()
