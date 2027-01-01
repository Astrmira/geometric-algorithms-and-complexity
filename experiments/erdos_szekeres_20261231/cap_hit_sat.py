"""无四点下链时，寻找打断所有凸 K 边形的 K-1 点上链。"""

from pathlib import Path
from itertools import combinations as choose, product
from shadow_sat import Formula
from sat_trace import exclude
from verify_shortcuts import require
import sys


def formula(n, k, face=False):
    require(4 <= k <= n)
    F = Formula()
    A = F.clauses.append
    V = F.var
    P = range(n)
    for T in choose(P, 3):
        V(T)
    for T in choose(P, 4):
        x, y, z, w = map(V, choose(T, 3))
        for a, b, c in choose((x, y, z, w), 3):
            A([a, -b, c])
            A([-a, b, -c])
        A([-x, -w])
        h = V(T)
        for a, b in ((x, y), (z, w)):
            A([-h, a, -b])
            A([-h, -a, b])
        for a, b in product((1, -1), repeat=2):
            A([h, a * x, a * y, b * z, b * w])
    for T in choose(P, k + 1):
        A([-V(H) for H in choose(T, 4)])
    if k > 4:
        for T in choose(P, k):
            h = V(T)
            for H in choose(T, 4):
                A([-h, V(H)])
    top = []
    for T in choose(P, k):
        r = V(("上链", T))
        top.append(r)
        for h in zip(T, T[1:], T[2:]):
            A([-r, -V(h)])
    A(top)
    for S in choose(P, k - 1):
        U = tuple(i for i in P if i not in S)
        g = [V(T) for T in zip(S, S[1:], S[2:])] + [V(T) for T in choose(U, k)]
        if face:
            for i in U:
                A(g + [-V(H) for H in choose(sorted((*S, i)), 4) if i in H])
        else:
            A(g)
    return F


def run(folder, k, face, nums):
    folder.mkdir(exist_ok=True, parents=True)
    for n in nums:
        F = formula(n, k, face)
        name = folder / f"hit_{n}_{k}_{face}"
        F.save(name.with_suffix(".cnf"))
        print("开始排除", n, k, face, "变量", len(F.names), "子句", len(F.clauses), flush=True)
        log = exclude(F, "cadical300", name.with_suffix(".proof"))
        print("核验通过", n, k, face, "冲突数", log["conflicts"], flush=True)


if __name__ == "__main__":
    run(Path(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]), list(map(int, sys.argv[4:])))
