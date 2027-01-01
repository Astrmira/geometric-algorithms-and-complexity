"""把候选表同时写入一个公式。两条链的长度用连续转向逐步给出下限。"""

from itertools import combinations as choose
from pathlib import Path
from time import monotonic
from one_extra import tables
from shadow_sat import Formula
from verify_shortcuts import require
from sat_trace import exclude
import sys


def chain(F, m):
    add = F.clauses.append
    V = F.var
    P = range(m)
    for z in choose(P, 3):
        V(z)
    for z in choose(P, 4):
        for a, b, c in choose(tuple(map(V, choose(z, 3))), 3):
            add([a, -b, c])
            add([-a, b, -c])
    for i, j, k in choose(P, 3):
        for q in (1, -1):
            for r in range(2, j - i + 2):
                v = q * V((i, j, k)) if r == 2 else V(("末边", i, j, k, r, q))
                add([-v, V(("链", i, k, r, q))])
                for l in range(k + 1, m):
                    add([-v, -q * V((j, k, l)), V(("末边", i, k, l, r + 1, q))])
    return F


def limit(F, i, j, h):
    # 候选必须使一条下链和一条上链的步数之和至多为 h。
    V = F.var
    z = V(("限制", i, j, h))
    for r in range(1, h + 1):
        c = [-z]
        if r > 1:
            c.append(-V(("链", i, j, r, 1)))
        if h + 1 - r > 1:
            c.append(-V(("链", i, j, h + 1 - r, -1)))
        F.clauses.append(c)
    return z


def convex(F, T, assume):
    V = F.var
    for z in choose(T, 4):
        a, b, c, d = map(V, choose(z, 3))
        for x, y in [(a, b), (c, d)]:
            F.clauses.append(assume + [x, -y])
            F.clauses.append(assume + [-x, y])


def formula(k, items):
    m = k + 4
    F = chain(Formula(), m)
    add = F.clauses.append
    V = F.var
    for i in range(1, m - 1):
        add([-V((0, i, m - 1))])
    # 每个候选表分别要求端点上限、完整右段和左段的一处删除。
    seen = set()
    covered = set()
    start = set()
    names = []
    for z, (u, T) in enumerate(items):
        require(len(T) == m)
        s = T[-1][1] + 4
        f = s - u
        w = V(("候选", z))
        names.append(w)
        p = V(("分段", s))
        add([-w, p])
        if s not in seen:
            seen.add(s)
            convex(F, range(s, m), [-p])
            add([-p] + [V(("删去", s, e)) for e in range(s)])
            for e in range(s):
                convex(F, [i for i in range(s + 1) if i != e], [-V(("删去", s, e))])
        b = V(("前段", f))
        add([-w, b])
        if f not in start:
            start.add(f)
            convex(F, range(f), [-b])
        for i, (a, _) in enumerate(T):
            for j in range(i + 1, m):
                h = k - a - T[j][1]
                if h > j - i:
                    continue
                key = (i, j, h)
                if key not in covered:
                    covered.add(key)
                    limit(F, i, j, h)
                add([-w, V(("限制", i, j, h))])
    add(names)
    return F


def run(folder, ks):
    folder.mkdir(exist_ok=True, parents=True)
    for k in ks:
        t = monotonic()
        T = list(tables(k))
        F = formula(k, T)
        p = folder / f"one_{k}"
        F.save(p.with_suffix(".cnf"))
        print("开始", k, "候选", len(T), "变量", len(F.names), "子句", len(F.clauses), flush=True)
        log = exclude(F, "cadical300", p.with_suffix(".proof"))
        print("排除", k, "冲突数", log["conflicts"], "秒数", round(monotonic() - t, 2), flush=True)


if __name__ == "__main__":
    run(Path(sys.argv[1]), [int(v) for v in sys.argv[2:]])
