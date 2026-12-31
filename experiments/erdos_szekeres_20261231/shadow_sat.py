"""短子图形匹配的有限核验。求解时需要 python-sat。"""
from argparse import ArgumentParser
from itertools import combinations, product
from pathlib import Path

from shadow import (corners, height_sum, maximum, require, short, sub,
                    transpose)


def partitions(a, b):
    yield ()
    if b:
        for x in range(1, a+1):
            for L in partitions(x, b-1):
                yield (x,)+L


def cases(K):
    """只枚举可以由长图形产生的并族，再用转置对称性和二列定理。"""
    G = sorted(short(K, K-1, K-1), key=lambda z: (sum(z), len(z), z))
    def below(H):
        return frozenset(J for J in G if sub(J, H))
    long = {H: below(H) for H in partitions(K-1, K-1) if height_sum(H) > K}
    unions = {frozenset()}
    for U in set(long.values()):
        unions |= {A | U for A in unions}
    result = []
    for A in unions:
        if not A or sorted(A) < sorted(map(transpose, A)):
            continue
        L = [H for H, U in long.items() if U <= A]
        if all(len(H) <= 2 for H in L) or all(H[0] <= 2 for H in L):
            continue
        F = tuple(J for J in G if J not in A and below(J)-{J} <= A)
        result.append((len(A)+1, F))
    return sorted(result)


def valid(n, signs):
    for T in combinations(range(n), 4):
        w = [signs[t] for t in combinations(T, 3)]
        if sum(a != b for a, b in zip(w, w[1:])) > 1:
            return False
    return True


def local_check():
    """核验极角重排及六点以内的凸性判据。逐个加入点，穷尽所有合法符号。"""
    S = [{}]
    for n in range(3, 7):
        T = [(i, j, n-1) for i, j in combinations(range(n-1), 2)]
        S = [R for D in S for w in product((0, 1), repeat=len(T))
             if valid(n, R := D | dict(zip(T, w)))]
        for D in S:
            if n <= 5:
                def sign(i, j, l):
                    return D[tuple(sorted((i, j, l)))] ^ (((i > j)+(j > l)+(i > l)) % 2)
                def key(i):
                    return sum(sign(0, j, i) for j in range(1, n) if j != i)
                L = [0]+sorted(range(1, n), key=key)
                E = {t: sign(*(L[i] for i in t)) for t in combinations(range(n), 3)}
                require(valid(n, E) and all(E[t] for t in E if t[0] == 0))
            convex = all(sum(D[t] for t in combinations(I, 3)) % 2 == 0
                         for I in combinations(range(n), 4))
            require((maximum(n, D) == n) == convex)
    require(len(S) == 908)


class Formula:
    def __init__(self):
        self.names = {}
        self.clauses = []

    def var(self, key):
        return self.names.setdefault(key, len(self.names)+1)

    def save(self, path):
        with path.open("w", encoding="ascii") as out:
            print("p cnf", len(self.names), len(self.clauses), file=out)
            for c in self.clauses:
                print(*c, 0, file=out)


def build(K, n, F):
    Y = Formula()
    v, add = Y.var, Y.clauses.append
    pairs = list(combinations(range(n), 2))
    triples = list(combinations(range(n), 3))
    for t in triples:
        v(t)
    for I in combinations(range(n), 4):
        a, b, c, d = map(v, combinations(I, 3))
        for x, y, z in ((a, b, c), (a, b, d), (a, c, d), (b, c, d)):
            add([x, -y, z])
            add([-x, y, -z])

    # 同一对端点的下链足够长时为真，上链足够长时为假。
    def cut(i, j, r):
        return v(("界", i, j, r))

    def chain(i, a, b, r, q):
        if r == 2:
            return q*v((i, a, b))
        return v(("链", i, a, b, r, q))

    for i, j in pairs:
        for r in range(3, K):
            add([-cut(i, j, r), cut(i, j, r-1)])
    for i, a, b in triples:
        for q in (1, -1):
            for r in range(2, min(a-i+1, K-1)+1):
                z = chain(i, a, b, r, q)
                add([-z, cut(i, b, r) if q > 0 else -cut(i, b, K-r+1)])
                if r >= 3:
                    add([-z, chain(i, a, b, r-1, q)])
                if r >= 4:
                    add([-z, q*v((i, a, b))])
    for i, a, b, c in combinations(range(n), 4):
        for q in (1, -1):
            for r in range(3, min(a-i+2, K)+1):
                L = [-chain(i, a, b, r-1, q), -q*v((a, b, c))]
                if r < K:
                    L.append(chain(i, b, c, r, q))
                add(L)

    if frozenset(map(transpose, F)) == frozenset(F):
        add([v((0, 1, 2))])

    # 末边秩及由此强制出现的格子。宽松标记足以排除违例。
    def cell(j, r, x):
        return v(("格", j, r, x))

    def rank(i, j, h, t):
        return v(("末", i, j, h, t))

    for i, j in pairs:
        for h in range(2):
            add([rank(i, j, h, 1)])
            for t in range(2, K):
                add([-rank(i, j, h, t), rank(i, j, h, t-1)])
                if i < t-1:
                    add([-rank(i, j, h, t)])
        for r in range(1, K):
            for x in range(1, K-r+1):
                add([-rank(i, j, 0, r), -rank(i, j, 1, x), cell(j, r, x)])
                L = [-cell(i, r, x)]
                if x < K-1:
                    L.append(rank(i, j, 1, x+1))
                if r < K-1:
                    L.append(rank(i, j, 0, r+1))
                add(L)
    for i, j, l in triples:
        for h in range(2):
            for t in range(1, min(K, i+2)):
                L = [(1-2*h)*v((i, j, l)), -rank(i, j, h, t)]
                if t < K-1:
                    L.append(rank(j, l, h, t+1))
                add(L)
    for j in range(n):
        for J in F:
            add([-cell(j, r, x) for x, r in corners(J)])
    if not F:
        # 仅在没有禁形时才改变投影，第一点作为极点。
        for i, j in combinations(range(1, n), 2):
            add([v((0, i, j))])
    return Y


def solve(K, r, solver, folder=None):
    import pysat.solvers as solvers
    n, F = cases(K)[r]
    Y = build(K, n, F)
    print("核验", K, r, "点数", n, "禁形", F, "子句数", len(Y.clauses), flush=True)
    if folder:
        base = folder / f"s{K}_{r}"
        Y.save(base.with_suffix(".cnf"))
    with solvers.Solver(name=solver, with_proof=bool(folder)) as s:
        for L in Y.clauses:
            s.add_clause(L)
        if s.solve() is not False:
            raise ArithmeticError("存在候选模型或未能判定")
        if folder:
            # 逐块导出，避免把大证明展开成字符串列表。
            import shutil
            solvers.pysolvers.flushpr(s.solver.prfp)
            stream = s.solver.prfile
            stream.seek(0)
            with base.with_suffix(".proof").open("wb") as out:
                shutil.copyfileobj(stream, out)
    print("已排除", K, r, flush=True)


if __name__ == "__main__":
    parser = ArgumentParser(description="给定规模的全部短子图形匹配障碍")
    parser.add_argument("--k", type=int, default=5, choices=(4, 5))
    parser.add_argument("--jobs", type=int, nargs="*")
    parser.add_argument("--solver", default="cadical195")
    parser.add_argument("--proof", type=Path)
    args = parser.parse_args()
    local_check()
    if args.proof:
        args.proof.mkdir(parents=True, exist_ok=True)
    tasks = cases(args.k)
    print("分类数", len(tasks))
    for index in args.jobs if args.jobs is not None else range(len(tasks)):
        solve(args.k, index, args.solver, args.proof)
