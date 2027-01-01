"""搜索逐列首尾匹配，保留非增秩路径。"""

from itertools import product, combinations, combinations_with_replacement
from math import comb
from level_cost import lattice
from shadow_sat import Formula
from three_axes import cardinality
from pathlib import Path
from types import SimpleNamespace
from time import monotonic
from sat_trace import exclude
from verify_shortcuts import require
from collections import defaultdict
from bin_paths import above, drop
import sys


def make(b, rad=2, excess=1):
    require(b >= 4 and rad >= 1 and excess in (0, 1))
    F = Formula()
    v = F.var
    a = F.clauses.append
    P = lattice(3, b)
    n = len(P)
    A = range(n)

    def live(i):
        return v(("保留", i))

    def o(i, j, k):
        return (1 if i < j else -1) * v(("排列", min(i, j), max(i, j), k))

    def r(i, j, k):
        return v(("列号", i, j, k))

    def f(i, j, t):
        return v(("通过", i, j, t))

    cardinality(F, [live(i) for i in A], comb(b + 2, 3) + excess)

    def conj(name, C):
        z = v(name)
        for x in C:
            a([-z, x])
        a([z] + [-x for x in C])
        return z

    own = defaultdict(list)
    bad = []
    slack = []
    for i, p in enumerate(P):
        for k in range(3):
            for h, l in combinations_with_replacement(range(b + 1), 2):
                if l > h:
                    a([-f(i, k, (l, h)), f(i, k, (l - 1, h))])
                if h:
                    a([-f(i, k, (l, h)), f(i, k, (l, h - 1))])
        codes = []
        for X in product(*(range(max(h - 1, 0), min(h + 1, b)) for h in p)):
            if X[0] < X[1] or X[1] < X[2]:
                continue
            G = conj(
                ("解", i, X),
                [live(i)]
                + [f(i, k, drop(X, k)) * (1 if h == X[k] else -1) for k, h in enumerate(p)],
            )
            own[X].append(G)
            codes.append(G)
        z = conj(("无解", i), [live(i)] + [-g for g in codes])
        if b > p[0] > p[1] > p[2] > 0:
            bad.append(z)
            odd = []
            for d in [1, -1]:
                items = []
                for k in range(3):
                    for l in [1, -1]:
                        m = (k + d * l) % 3
                        t = drop(tuple(h - int(j == m) for j, h in enumerate(p)), k)
                        items.append(l * f(i, k, t))
                odd.append(conj(("循环", i, d), [live(i)] + items))
            a([-z] + odd)
            for k in range(3):
                for ran in [range(p[k]), range(p[k] + 1, b + 1)]:
                    a(
                        [-z]
                        + [
                            -live(P.index(tuple(sorted(drop(p, k) + (t,), reverse=True))))
                            for t in ran
                        ]
                    )
        else:
            a([-z])
        q = v(("多解", i))
        for x, y in combinations(codes, 2):
            a([-x, -y, q])
        slack.append(q)
    if excess:
        a(bad)
    for X, G in own.items():
        for x, y in combinations(G, 2):
            a([-x, -y])
        slack.append(conj(("未占用", X), [-x for x in G]))
    for t in lattice(2, b):
        a([-live(P.index(tuple(sorted(t + (j,), reverse=True)))) for j in range(b + 1)])
    # 每个无解点要抵掉一个未用码或多解点，剩下的才能补偿超额。
    C = SimpleNamespace(clauses=F.clauses, var=lambda key: v(("亏数",) + key))
    cardinality(C, [-z for z in slack] + bad, len(slack) + excess)
    for i, p in enumerate(P):
        for k, h in enumerate(p):
            if h not in (0, b):
                continue
            for y1, y2 in product(range(b + 1), repeat=2):
                t = (y1, y2)
                if y1 < y2:
                    continue
                if h == 0 and above(p[:2], t):
                    a([-live(i), f(i, k, t)])
                elif h == b and all(z <= x + 1 for z, x in zip(p[1:], t)):
                    a([-live(i), -f(i, k, t)])
        for k in range(2):
            if p[k] == p[k + 1]:
                for x, y in combinations_with_replacement(range(b + 1), 2):
                    a([-f(i, k + 1, (y, x)), f(i, k, (y, x))])
    for i, j in combinations(A, 2):
        linked = []
        for x, y in ((i, j), (j, i)):
            for k in range(3):
                if P[x][k] >= P[y][k]:
                    continue
                z = r(x, y, k)
                linked.append(z)
                a([-z, live(x)])
                a([-z, live(y)])
                for l in range(4):
                    a([-z, o(x, y, l) if k < l else -o(x, y, l)])
                if P[x][k] + 1 != P[y][k] or max(abs(t - u) for t, u in zip(P[x], P[y])) > rad:
                    continue
                for h, l in combinations_with_replacement(range(b + 1), 2):
                    t = (l, h)
                    a([-z, -f(x, k, t), f(y, k, t)])
        a([-live(i), -live(j)] + linked)
    for i, j, k in combinations(A, 3):
        for l in range(1, 4):
            w = [o(i, j, l), o(j, k, l), o(k, i, l)]
            a(w)
            a([-z for z in w])
    return F, P


def main():
    b, rad = map(int, sys.argv[1:3])
    folder = Path(sys.argv[3])
    folder.mkdir(exist_ok=True)
    start = monotonic()
    F, P = make(b, rad)
    dst = folder / f"path_{b}_{rad}"
    F.save(dst.with_suffix(".cnf"))
    print(
        "高度上界",
        b,
        "路径半径",
        rad,
        "位置",
        len(P),
        "变量",
        len(F.names),
        "子句",
        len(F.clauses),
        flush=True,
    )
    data = exclude(F, "cadical300", dst.with_suffix(".proof"))
    print("已排除，冲突数", data["conflicts"], "总用时秒", round(monotonic() - start, 2))


if __name__ == "__main__":
    main()
