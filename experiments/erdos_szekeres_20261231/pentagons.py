"""限制最大凸子集时，核验不参加凸五边形的点数与能同时留下的点数。"""

from itertools import combinations, product
from pathlib import Path
import sys

from sat_trace import exclude
from shadow_sat import Formula
from verify_shortcuts import require

CASES = [(10, 3), (11, 2), (13, 1)]
COVERS = [(11, 7), (14, 8)]


def build(n, r, cover=False, k=5):
    require(n > k >= 5 and 0 <= r <= n)
    F = Formula()
    v = F.var
    a = F.clauses.append
    P = range(n)
    for T in combinations(P, 3):
        z = v(T)
        if not T[0]:
            a([z])
    for T in combinations(P, 4):
        p, q, s, t = map(v, combinations(T, 3))
        for x, y, z in combinations((p, q, s, t), 3):
            a([x, -y, z])
            a([-x, y, -z])
        h = v(T)
        for x, y in [(p, q), (s, t)]:
            a([-h, x, -y])
            a([-h, -x, y])
        for x, y in product((1, -1), repeat=2):
            a([h, x * p, x * q, y * s, y * t])
    for T in combinations(P, k + 1):
        a([-v(U) for U in combinations(T, 4)])
    if cover:
        for T in combinations(P, 5):
            t = v(T)
            for U in combinations(T, 4):
                a([-t, v(U)])
        for T in combinations(P, r):
            a([v(U) for U in combinations(T, 5)])
        return F
    absent = [v(("不参加", i)) for i in P]
    for T in combinations(P, 5):
        h = v(T)
        a([h] + [-v(U) for U in combinations(T, 4)])
        for i in T:
            a([-h, -absent[i]])
    # 若只有 r-1 个点不参加，就有 n-r+1 个点全都参加。
    for U in combinations(absent, n - r + 1):
        a(list(U))
    return F


if __name__ == "__main__":
    folder = Path(sys.argv[1])
    folder.mkdir(parents=True, exist_ok=True)
    for n, r in CASES + COVERS:
        cover = (n, r) in COVERS
        F = build(n, r, cover)
        mode = "cover" if cover else "pent"
        target = folder / f"{mode}_{n}_{r}"
        F.save(target.with_suffix(".cnf"))
        info = exclude(F, "cadical300", target.with_suffix(".proof"))
        print(
            "点数",
            n,
            "每个这么大的子集含五边形" if cover else "不参加的点数下限",
            r,
            "变量",
            len(F.names),
            "子句",
            len(F.clauses),
            "已排除，冲突数",
            info["conflicts"],
            flush=True,
        )
