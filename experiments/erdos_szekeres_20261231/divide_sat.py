"""两种链都至多三步时的分组排除公式。"""

from pathlib import Path
from itertools import combinations, product
import sys
from shadow_sat import Formula
from sat_trace import exclude
from verify_shortcuts import require


def formula(n, partition=True):
    require(7 <= n <= 15)
    F = Formula()
    V, A = F.var, F.clauses.append
    P = range(n)
    for T in combinations(P, 3):
        V(T)
    for T in combinations(P, 4):
        p, q, s, t = map(V, combinations(T, 3))
        for a, b, c in combinations((p, q, s, t), 3):
            A([a, -b, c])
            A([-a, b, -c])
        z = V(T)
        for a, b in [(p, q), (s, t)]:
            A([-z, a, -b])
            A([-z, -a, b])
        for a, b in product((1, -1), repeat=2):
            A([z, a * p, a * q, b * s, b * t])
    for T in combinations(P, 5):
        z = V(T)
        for Q in combinations(T, 4):
            A([-z, V(Q)])
    for T in combinations(P, 6):
        A([-V(Q) for Q in combinations(T, 4)])
    A([V((0, 1, 2))])
    for T in combinations(P, 5):
        for d in (1, -1):
            A([d * V(Q) for Q in zip(T, T[1:], T[2:])])
    if n == 15:
        return F
    for T in combinations(P, 4):
        for d in (-1, 1):
            z = V(("链", T, d))
            for Q in zip(T, T[1:], T[2:]):
                A([-z, d * V(Q)])
    if not partition:
        return F

    def bad(A, B, joint):
        z = [V(Q) for U in [A, B] for Q in combinations(U, 5)]
        for T in combinations(A, 4):
            z.append(V(("链", T, -1)))
            if joint:
                z.append(V(("链", T, 1)))
        if not joint:
            z.extend(V(("链", T, 1)) for T in combinations(B, 4))
        return z

    # 前十三点只检查第一种分法。十四点再允许把两种限制放在同一侧。
    if n == 14:
        for S in combinations(P, 6):
            A(bad(S, tuple(i for i in P if i not in S), True))
    for d in range(max(0, n - 7), min(n, 7) + 1):
        for S in combinations(P, d):
            A(bad(S, tuple(i for i in P if i not in S), False))
    return F


def prove(folder, n):
    F = formula(n)
    p = folder / f"divide_{n}"
    F.save(p.with_suffix(".cnf"))
    print("点数", n, "变量", len(F.names), "子句", len(F.clauses), flush=True)
    info = exclude(F, "cadical300", p.with_suffix(".proof"))
    print("已排除", n, "冲突", info["conflicts"], flush=True)


if __name__ == "__main__":
    folder = Path(sys.argv[1])
    folder.mkdir(exist_ok=True, parents=True)
    for n in map(int, sys.argv[2:]):
        prove(folder, n)
