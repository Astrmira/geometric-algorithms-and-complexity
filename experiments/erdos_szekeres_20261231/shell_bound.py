"""逐次从凸包取点时，核对十三点以内的奇数规模。"""

from itertools import combinations as choose
from pathlib import Path
import sys

from pentagons import build as pentagons
from sat_trace import exclude
from verify_shortcuts import require


def model(n, k=5, extra=0):
    require(k in (4, 5, 6) and n > k and n % 2)
    F = pentagons(n, n, True, k=max(k, 5))
    V = F.var
    A = F.clauses.append
    P = range(n)
    # 去掉上游生成器附加的“全体中有凸五边形”子句。
    require(F.clauses.pop() == [V(T) for T in choose(P, 5)])
    if k == 4:
        for H in choose(P, 5):
            A([-V(T) for T in choose(H, 4)])

    if k == 6:
        for H in choose(P, 6):
            for T in choose(H, 5):
                A([-V(H), V(T)])

    def triangle(T, i):
        if i < T[0] or T[-1] < i:
            return 0
        x, y, z, w = sorted(T + (i,))
        if i == y:
            p, q = V((x, y, z)), V((x, y, w))
        else:
            p, q = V((x, z, w)), V((y, z, w))
        h = V(("三角形内", T, i))
        A([-h, p, q])
        A([-h, -p, -q])
        return h

    inner = {T: {i: triangle(T, i) for i in P if i not in T} for T in choose(P, 3)}
    marked = {}
    # 小于最大边数的外圈至少需要一个额外点，才能包住一个满长多边形。
    for d in range(3, k):
        for B in choose(P, d):
            min_size = k + 1 - d
            H = [i for i in range(B[0] + 1, B[-1]) if i not in B]
            if len(H) < min_size:
                continue
            b = V(("凸包", B))
            marked[B] = b
            if d >= 4:
                A([-b, V(B)])
            L = {}
            for i in H:
                U = [inner[T][i] for T in choose(B, 3) if inner[T][i]]
                if len(U) == 1:
                    L[i] = U[0]
                else:
                    L[i] = V(("内部", B, i))
                    A([-L[i]] + U)
            for X in choose(L.values(), len(H) - min_size + 1):
                A([-b] + list(X))
            # 假定实际内点都在 T 中，逼迫每个外圈顶点参与一个多边形。
            for s in range(min_size, min(len(H), min_size + extra) + 1):
                for T in choose(H, s):
                    M = [-b] + [L[i] for i in H if i not in T]
                    Z = sorted(B + T)
                    G = [(U, V(U)) for U in choose(Z, k) if not all(i in U for i in B)]
                    for i in B:
                        A(M + [v for U, v in G if i in U])
    # 任意想保留的集合，都必须容纳一个禁止留下的外圈。
    for T in choose(P, (n + 1) // 2):
        A(
            [V(H) for H in choose(T, k)]
            + [marked[B] for d in range(3, k) for B in choose(T, d) if B in marked]
        )
    return F


CASES = [(7, 4, 1), (9, 5, 1), (11, 5, 1), (13, 5, 9), (13, 6, 0)]


def run(folder, cases=CASES):
    folder.mkdir(parents=True, exist_ok=True)
    for n, k, extra in cases:
        y = model(n, k, extra)
        target = folder / f"shell_{n}_{k}_{extra}"
        y.save(target.with_suffix(".cnf"))
        print("开始核验", n, k, extra, len(y.names), len(y.clauses), flush=True)
        info = exclude(y, "cadical300", target.with_suffix(".proof"))
        print("核验通过", n, k, extra, "冲突数", info["conflicts"], flush=True)


if __name__ == "__main__":
    run(Path(sys.argv[1]))
