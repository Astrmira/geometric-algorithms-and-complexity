"""分数交换的候选由线性规划提供。实际保留与排除都须整数证书。"""

from fractions import Fraction
from math import gcd, lcm
from itertools import combinations
import numpy as np
from scipy.optimize import linprog
from cut_half import polygon
from halves import B, good, prepare, ways
from swapblocks import candidate, cover
from verify_shortcuts import POINTS, require


def small():
    h = polygon(POINTS)
    f = []
    for t in combinations(range(16), 8):
        v = sum(1 << i for i in t)
        if all(v & s != s for s in h):
            f.append(tuple(v >> j & 1 for j in range(16)))
    return sorted(f)


def integer(x):
    u = [a if isinstance(a, Fraction) else Fraction(float(a)).limit_denominator(100000) for a in x]
    b = lcm(*(a.denominator for a in u))
    h = [int(a * b) for a in u]
    g = gcd(*h)
    require(g > 0)
    return [a // g for a in h]


def exact(mat, rhs):
    # 选中的行给出一个基解。分母过大时在有理数上消元恢复权重。
    equations = [[Fraction(int(z)) for z in row] + [Fraction(int(b))] for row, b in zip(mat.T, rhs)]
    n = len(mat)
    for j in range(n):
        k = next(i for i in range(j, len(equations)) if equations[i][j])
        equations[j], equations[k] = equations[k], equations[j]
        pivot = equations[j][j]
        equations[j] = [x / pivot for x in equations[j]]
        for i, row in enumerate(equations):
            if i != j and row[j]:
                equations[i] = [x - row[j] * y for x, y in zip(row, equations[j])]
    return integer([row[-1] for row in equations[:n]])


def matched(mat, rhs, a):
    if min(a) <= 0:
        return False
    v = [sum(x * y for x, y in zip(a, col)) for col in mat.T.tolist()]
    c = sum(v) // int(rhs.sum())
    return c > 0 and v == [c * b for b in rhs.tolist()]


def certify(mat, rhs):
    # 不可行的一侧另求分离超平面。空列情形直接取那个坐标。
    if not len(mat) or (mat.sum(axis=0) < np.sign(rhs)).any():
        return None
    A = mat.astype(float)
    r = linprog(np.ones(len(mat)), A_eq=A.T, b_eq=rhs, method="highs")
    if r.success:
        ids = np.where(r.x > 1e-8)[0]
        a = integer(r.x[ids])
        if not matched(mat[ids], rhs, a):
            a = exact(mat[ids], rhs)
            require(matched(mat[ids], rhs, a))
        return ids
    s = linprog(-rhs.astype(float), A_ub=A, b_ub=np.zeros(len(mat)), bounds=(-1, 1), method="highs")
    require(s.success)
    a = integer(s.x)
    require(sum(map(abs, a)) * max(int(mat.max()), int(rhs.max())) < 2**62)
    v = np.array(a, dtype=np.int64)
    require(v @ rhs > 0 and (mat @ v <= 0).all())
    return None


class Family:
    def __init__(self, m, f):
        self.t = np.array(m, dtype=np.int16)
        self.F = np.array(f, dtype=np.int16)
        require(((0 <= self.F) & (self.F <= self.t)).all())
        require((self.F.sum(axis=1) * 2 == sum(m)).all())
        q = (self.F[:, None, :] - self.F[None, :, :]).clip(min=0)
        self.D = q.sum(axis=-1)
        self.Z = np.concatenate([q, q.transpose(1, 0, 2)], axis=-1)
        self.neutral = np.tile(np.eye(len(m), dtype=np.int16), (1, 2))

    def core(self, d):
        keep = np.ones(len(self.F), dtype=bool)
        plan = {}
        rounds = []
        while keep.any():
            bad = []
            for i in np.where(keep)[0]:
                if i in plan and all(keep[j] for j in plan[i]):
                    continue
                v = self.F[i]
                j = np.where(keep & (self.D[i] <= d) & (self.D[i] > 0))[0]
                h = np.where((v > 0) & (v < self.t))[0]
                mat = np.vstack((self.Z[i, j], self.neutral[h]))
                rhs = np.concatenate([v, self.t - v])
                ids = certify(mat, rhs)
                if ids is None:
                    bad.append(i)
                else:
                    # 末几行是同簇交换，起点留在候选中就始终可用。
                    plan[i] = [j[z] for z in ids if z < len(j)]
            if not bad:
                break
            rounds.append(len(bad))
            keep[bad] = False
        print(
            "点数",
            self.t.sum(),
            "分数交换上限",
            d,
            "各次排除",
            rounds,
            "剩余",
            keep.sum(),
            flush=True,
        )
        return rounds, np.where(keep)[0]


def integral(f):
    # 十六点例没有互补对。如果一轮只有两组，两次单独交换的结果将互补。
    m = (1,) * 16
    index = {q: i for i, q in enumerate(f)}
    L = []
    for q in f:
        rows = {}
        for v in candidate(q, m, f, 6):
            a = list(q)
            for i, _ in v:
                a[i % 16] ^= 1
            rows[v] = index[tuple(a)]
        L.append(rows)
    live = set(range(len(f)))
    counts = []
    plan = {}
    while live:
        bad = []
        for i in live:
            if i in plan and all(j in live for j in plan[i]):
                continue
            opt = [v for v, j in L[i].items() if j in live]
            path = cover(f[i], m, opt, 6)
            if path:
                plan[i] = [L[i][v] for v in path]
            else:
                bad.append(i)
        if not bad:
            break
        counts.append(len(bad))
        live.difference_update(bad)
    print("十六点不重复分组各次排除", counts, "剩余", len(live), flush=True)
    require(counts == [45, 102, 199, 253] and not live)


def verify():
    f = small()
    require(len(f) == 599 and not any(tuple(1 - x for x in q) in f for q in f))
    H = Family((1,) * 16, f)
    require(H.core(2)[0] == [355, 244])
    rounds, pos = H.core(3)
    require(rounds == [7, 2, 10, 5, 6, 6] and len(pos) == 563)
    integral(f)
    f = sorted(good(prepare()))
    require(len(f) == 1066 and sum(ways(x) for x in f) == 128302)
    H = Family(B, f)
    require(H.core(7)[0] == [88, 320, 542, 116])
    require(len(H.core(8)[1]) == 1066)


if __name__ == "__main__":
    verify()
