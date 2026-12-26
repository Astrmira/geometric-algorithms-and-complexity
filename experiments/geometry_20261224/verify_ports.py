"""复核无平局平面归约。输入仅由仓内坐标、行列权重和有理点簇组成。"""
from pathlib import Path
import json, sys

HERE = Path(__file__).resolve().parent
if not __debug__:
    raise RuntimeError("请保留断言")


def certificate(name):
    return (HERE / "certificates" / name).read_text(encoding="utf-8-sig")

projcheck = HERE.parents[1] / "paper/geometric-transversals/checks"
# 第 19 章。对所有局部树逐行排查，再对同距要求检查严格不等式是否成环。

from fractions import Fraction as F
import collections, itertools, graphlib, math


def cpoly(z):
    if z == "inf":
        return (F(-1), F(0))
    t = F(int(z), 10**8)
    return ((1 - t * t) / (1 + t * t), 2 * t / (1 + t * t))


def edge(i, j):
    return tuple(sorted([i, j]))


seen = collections.Counter()
allcrit = []
kept = []
for k, q in enumerate(json.loads(certificate("candidate_profiles.json"))["profiles"]):
    P = list(map(cpoly, q["Z"]))
    cycle = list(range(len(P)))
    assert len(P) in (3, 4) and len(set(P)) == len(P)
    # 验证外圈的给定次序确为严格凸边界，后续才能沿相邻端口上升。
    turns = []
    for i0, j0, k1 in itertools.combinations(cycle, 3):
        a, b, c = P[i0], P[j0], P[k1]
        det = (b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0])
        assert det
        turns.append(det > 0)
    assert len(set(turns)) == 1
    if q["probe"]:
        i, j, t = q["probe"]
        t = F(t, 10**8)
        assert j == (i+1) % len(P) and 0 < t < 1
        cycle.insert(i + 1, len(P))
        P.append(tuple((1 - t) * u + t * v for u, v in zip(P[i], P[j])))
    n = len(P)
    V = list(range(n))
    D = [[sum((u - v) ** 2 for u, v in zip(p, r)) for r in P] for p in P]
    if n == 3:
        assert k == 11 and D[0][1] < D[1][2] < D[0][2]
    rows = list(itertools.permutations(V, 2))
    U = list(itertools.combinations(V, 2))
    ring = [edge(i, j) for i, j in zip(cycle, cycle[1:] + cycle[:1])]
    assert all(any((edge(i, k1) in ring and D[k1][j] < D[i][j]) for k1 in V) for i, j in rows)
    seen["内部多边形"] += 1
    seen["计入三角形两边的内部基价"] += len(ring) if n != 3 else 2
    for X in itertools.combinations(U, n - 1):
        vset = {0}
        for _ in V:
            vset.update(v for u in V for v in V if u in vset and edge(u, v) in X)
        if len(vset) != n:
            continue
        req = collections.defaultdict(set)
        bad = False
        for i, j in rows:
            good = [v for v in V if edge(i, v) in X and D[v][j] <= D[i][j]]
            if not good:
                bad = True
                break
            if len(good) == 1 and D[good[0]][j] == D[i][j]:
                req[edge(i, j)].add(edge(good[0], j))
        if n == 3:
            if not bad:
                kept.append((k, X))
            continue
        if bad:
            seen["严格失败"] += 1
            continue
        try:
            list(graphlib.TopologicalSorter(req).static_order())
        except graphlib.CycleError:
            seen["强制矛盾"] += 1
            allcrit.append((k, X))
        else:
            raise AssertionError((k, X))
print("簇内树、例外三角形和有环位置", dict(seen), kept, dict(collections.Counter(p[0] for p in allcrit)))
assert kept == [(11, ((0, 1), (1, 2)))] and seen["严格失败"] == 688 and seen["强制矛盾"] == 7

# 只使用本地主仓里的第 137 篇坐标定义，随文数据仅提供有理数和清单。
import functools
from collections import defaultdict, Counter

sys.path.insert(0, str(projcheck.resolve()))
import verify_planar_assembly as old

old.INNER = 4000
old.OUTER = 6500
data0 = old.records((projcheck / "planar-assembly.tex").read_text("utf-8"))
data1 = json.loads(certificate("candidate_profiles.json"))
m = math.lcm(
    10**7,
    *(10**8 * (10**16 + int(t) ** 2) for x in data1["profiles"] for t in x["Z"] if t != "inf"),
)
for book in (data1["over"], data1["shifts"]):
    assert max(abs(int(x)) for table in book.values() for site in table for x in site.split(",")) <= 750
assert not data1["over"]["T"] and not data1["shifts"]["T"]
assert sum(v == 11 for table in data1["over"].values() for v in table.values()) == 1
U0 = {}
U = {}
k0 = {}
av = {}
for k, q in enumerate(data1["profiles"]):
    pts = list(map(cpoly, q["Z"]))
    k0[k] = len(pts)
    if q["probe"]:
        i, j, v = q["probe"]
        v = F(v, 10**8)
        pts.append(tuple((1 - v) * x + v * y for x, y in zip(pts[i], pts[j])))
    assert all((m * t).denominator == 1 for p in pts for t in p)
    U0[k] = tuple((int(x * m), int(y * m)) for x, y in pts)
    av[k] = [U0[k]]
for ids in [(1, 4, 16), (2, 5, 18)]:
    av[ids[0]] = []
    for n0, idx in enumerate(ids):
        p0 = U0[idx]
        for j in range([0, 2, 3][n0]):
            p0 = tuple((-y, x) for x, y in p0)
        assert all(abs(x - y) * 10**6 < m for a, b in zip(p0, U0[ids[0]]) for x, y in zip(a, b))
        for sig in (-1, 1):
            av[ids[0]].append(tuple((x * sig, y) for x, y in p0))


def dot0(a, b):
    return a[0] * b[0] + a[1] * b[1]


def rel(a, b):
    return a[0] - b[0], a[1] - b[1]


def tokey(p):
    return str(p[0]) + "," + str(p[1])


def conf(tag, s):
    idx = 0
    ends = None
    for v, h, _ in old.ARMS[tag]:
        a, b = dot0(s, v), dot0(s, h)
        if a < (0 if tag == "T" else 450):
            continue
        if b == 100 and a % 100 == 0:
            idx = data1["defs"]["wall:" + tokey(h)]
            break
        if b == -100 and a % 100 == 0 or b == 65 and a % 100 == 50:
            if b == 65:
                idx = data1["defs"]["tooth:" + tokey(h)]
            ends = [old.station(v, h, a + c) for c in (-50, 50)]
            break
    ss = tokey(s)
    idx = data1["over"][tag].get(ss, idx)
    shift = data1["shifts"][tag].get(ss, [0, 0])
    return (
        idx,
        tuple((x + shift[0] * (m // 10**7), y + shift[1] * (m // 10**7)) for x, y in U0[idx]),
        ends,
    )


@functools.lru_cache(None)
def bad_ray(idx, i, helpers):
    # 错误方向若存在，会在边长为 1800 的方框边界上满足一组闭半平面条件。
    pts = U0[idx][: k0[idx]]
    p = pts[i]
    planes = [(*rel(p, q), 0) for q in pts] + [(-2 * x, -2 * y, x * x + y * y) for x, y in helpers]
    for side in (-900, 900):
        for swap in (0, 1):
            lo, hi = -900, 900
            for a, b, c in planes:
                if swap:
                    a, b = b, a
                d = a * side + c
                if b == 0 and d < 0:
                    break
                if b > 0:
                    lo = max(lo, F(-d, b))
                if b < 0:
                    hi = min(hi, F(-d, b))
                if lo > hi:
                    break
            else:
                return True
    return False


@functools.lru_cache(None)
def near_one(idx, v, choices):
    ds = [dot0(p, v) for p in U0[idx][: k0[idx]]]
    mv = max(ds)
    mask = sum(1 << e for e, t in enumerate(choices) if 2 * dot0(t, v) > dot0(t, t))
    assert mask, (idx, v, choices)
    return tuple(j for j, d in enumerate(ds) if d == mv), mask


@functools.lru_cache(None)
def color(idx, choices, req):
    avail = {0}
    for j, rs in enumerate(req):
        add = set()
        for g in range(1, 1 << len(choices)):
            if any(g & c == 0 for c in rs):
                continue
            if bad_ray(idx, j, tuple(p for i, p in enumerate(choices) if (g >> i) & 1)):
                continue
            add.update(g | h for h in avail if not (g & h))
        avail = add
    return bool(avail)


@functools.lru_cache(None)
def lower(K, d, T, others):
    # 取一支真实探针同时压过整组并列竞争者，所有向量使用同一公分母。
    h = min(max(dot0(p, d) for p in bank) for bank in K)
    r = [(u, max(dot0(p, rel(d, u)) for bank in banks for p in bank)) for u, banks in others]
    return all(
        any(all(h - dot0(p, u) - v > 13 * m for u, v in r) for p in targets) for targets in T
    )


def aux_check(tag, rows, ports, conf0, qs):
    if tag != "C":
        return
    s = (-200, 200)
    u = (-135, 235)
    v = (-235, 135)
    assert [i for i, row in enumerate(rows) if row[0] == s] == [41] and conf0[s][0] == 11
    assert set(qs[s]) == {u, v}

    def proj(t):
        return [dot0(p, rel(t, s)) for p in conf0[s][1]]

    for t, w in [(u, 0), (v, 2), ((-300, 300), 1)]:
        vals = proj(t)
        assert vals[w] > max(a for j, a in enumerate(vals) if j != w)
        if w == 1:
            assert {p for p in conf0 if old.sq(p, t) < old.sq(s, t)} == set(rows[41][1])
        else:
            assert {p for p in conf0 if old.sq(p, t) < old.sq(s, t)} == {t}
        # 单独确认三条特定行用到的目标本身可用，不能只检查相同列集的另一个目标。
        tied = tuple((rel(x, s), (conf0[x][1],)) for x in conf0
                     if x != s and old.sq(x, t) == old.sq(s, t))
        assert lower((conf0[s][1],), rel(t, s), (conf0[t][1],), tied)
    for i, t, a, d0 in [(0, (-100, -100), u, 13450), (2, (100, 0), v, 450)]:
        scores = proj(t)
        assert scores[1] < scores[i] < scores[2 - i] and t in conf0
        assert old.sq(a, t) - old.sq(s, t) == d0
        assert old.size(t) + math.isqrt(old.sq(s, t)) <= 461
    csets = []
    for j in [0, 1]:
        ids = data0[tag, "D" + str(j)]
        assert ids.count(41) == 2  # 各计费两次，每次半单位。
        cc = Counter(rows[i][0] for i in ids if s in rows[i][1])
        assert set(cc.values()) == {2}
        csets.append(set(cc))
    assert csets == [{(-200, -100), (-100, -100)}, {(100, 100), (100, 200), (100, 300)}]
    assert all(s not in e for e in ports)
    for d, e in itertools.product(range(2), repeat=2):
        for t in range(3):
            assert max(18 - d + t, 18 - e + 2 - t) >= 19 - min(d, e)
    print("转弯补偿通过", flush=True)


def a2all(tag, straight):
    sites = old.template(tag)
    patch = old.Patch(sites)
    active = straight if tag == "T" else old.local_rows(tag)
    states = defaultdict(lambda: [set(), set()])
    core = set()
    if tag != "T":
        matrix = old.core_matrix(tag, active, straight)
        rows, cols, ports, ex = matrix
        old.check_core(tag, matrix, data0)
        core = {s for s, r in rows}
        for j in (0, 1):
            key = "P" + str(j)
            assert data1["cert"][tag][key] == data0[tag, key]
            for a, b in [cols[i] for i in data0[tag, key]] + (ports if j else []):
                states[a][j].add(b)
                states[b][j].add(a)
    n = Counter()
    conf0 = {t: conf(tag, t) for t in sites}
    qs = {}
    for s in sorted(sites):
        if old.size(s) > 4000:
            continue
        n["源"] += 1
        nb = [u for u in patch.square(s, 150) if u != s]
        force = {u for u in nb if old.sq(s, u) == patch.nearest_sq(u)}
        base = force | {u for u in nb if old.sq(s, u) == patch.nearest_sq(s)}
        qs[s] = base
        idx, ks, ends = conf0[s]
        if s in core:
            lst = states[s]
        elif s in active:
            assert ends and set(ends) <= sites
            lst = [{u} for u in ends]
        else:
            lst = [set()]
        # 只须对不同状态取并，每个状态的近目标和整圈远目标必须用同一端口指派。
        C0 = tuple(set(tuple(sorted(rel(t, s) for t in base | q)) for q in lst))
        req = [[set() for j in range(k0[idx])] for vs in C0]
        near = list(patch.square(s, 900))
        for t in near:
            if t == s:
                continue
            v = rel(t, s)
            for j, choices in enumerate(C0):
                jj, r = near_one(idx, v, choices)
                for b in jj:
                    req[j][b].add(r)
                n["近"] += len(jj)
        for j, choices in enumerate(C0):
            assert color(idx, choices, tuple(tuple(sorted(q)) for q in req[j])), (
                tag,
                s,
                idx,
                choices,
                req[j],
            )

        def cert(t):
            d = old.sq(s, t)
            us = [u for u in patch.square(t, math.isqrt(d)) if u != s and old.sq(u, t) == d]
            if not us:
                return True

            def banks(a):
                z, p, b = conf0[a]
                if tag != "T":
                    return (p,)
                return tuple(av[z])

            n["同距行"] += 1
            n["竞争者"] += len(us)
            return lower(
                banks(s), rel(t, s), banks(t), tuple(sorted((rel(u, s), banks(u)) for u in us))
            )

        for u in force:
            assert cert(u), (tag, s, u)
        if s in active:
            need = set(active[s])
            for t in near:
                d = old.sq(s, t)
                if t == s or any(old.sq(b, t) < d for b in base):
                    continue
                w = tuple(sorted(q for q in patch.square(t, math.isqrt(d - 1)) if old.sq(q, t) < d))
                if w in need and cert(t):
                    need.remove(w)
                if not need:
                    break
            assert not need, (tag, s, need)
    aux_check(tag, rows if tag != "T" else [], ports if tag != "T" else [], conf0, qs)
    print("有限模板", tag, dict(n), flush=True)
    return n


straight = old.local_rows("T")
old.check_straight(straight)
totals = Counter()
for tag in "CABHT":
    totals.update(a2all(tag, straight))
assert (totals["源"], totals["同距行"], totals["竞争者"]) == (32793, 131889, 385795)
print(
    "不同近目标向量数",
    near_one.cache_info().misses,
    "不同端口分配数",
    color.cache_info().misses,
    "不同下界行",
    lower.cache_info().misses,
    flush=True,
)
