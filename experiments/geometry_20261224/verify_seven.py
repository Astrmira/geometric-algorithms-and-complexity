"""复核七点双度量下界的枚举、分枝证书、四元多项式和上界构造用到的根区间。"""
from pathlib import Path
import json

HERE = Path(__file__).resolve().parent
if not __debug__:
    raise RuntimeError("请保留断言")


def certificate(name):
    return (HERE / "certificates" / name).read_text(encoding="utf-8-sig")

# 对所有三元组符号按次序回溯。每补一个符号就核对刚好补全的四元组，并禁止同一度量的两条相交对角线。
import math, itertools, collections, base64, zlib, functools
from fractions import Fraction as F

Cmb = itertools.combinations
inds = range(7)
edges = list(Cmb(inds, 2))
tris = sorted(Cmb(inds, 3), key=lambda t: (t[2], t[0]))
tn = {t: i for i, t in enumerate(tris)}
en = {t: i for i, t in enumerate(edges)}


def label(i, j):
    return en[tuple(sorted((i, j)))]


def blocks(p, v):
    return [tuple(p[i] for i in t) for t in Cmb(range(len(p)), v)]


def parity(v):
    return sum(i > j for i, j in Cmb(v, 2)) % 2


qsets = list(Cmb(inds, 4))
closes = [[] for _ in tris]
for q in qsets:
    a, b, c, d = q
    st = [tn[t] for t in Cmb(q, 3)]
    closes[max(st)].append((st, (label(a, c), label(b, d)), (label(a, d), label(b, c))))


def tints(graph):
    colors = {}
    parts = {}
    for e in graph:
        if e in colors:
            continue
        root = e
        todo = [e]
        colors[e] = 0
        while todo:
            u = todo.pop()
            parts[u] = root
            for v in graph[u]:
                if v not in colors:
                    colors[v] = 1 - colors[u]
                    todo.append(v)
                elif colors[v] == colors[u]:
                    return None, None
    return colors, parts


def test_signatures():
    res = set()
    b = [0] * 35

    def visit(i, graph):
        if i == 35:
            res.add(sum(x << j for j, x in enumerate(b)))
            return
        for bit in [0, 1]:
            b[i] = bit
            g = graph.copy()
            for st, one, two in closes[i]:
                z = [b[j] for j in st]
                if sum(x != y for x, y in zip(z, z[1:])) > 1:
                    break
                if z[0] == z[3]:
                    l, r = one
                elif z[1] != z[2]:
                    l, r = two
                else:
                    continue
                g[l] = g.get(l, ()) + (r,)
                g[r] = g.get(r, ()) + (l,)
            else:
                if not closes[i] or tints(g)[0] != None:
                    visit(i + 1, g)

    visit(0, {})
    return sorted(res, key=lambda s: (s % 2**20, s >> 20))


def tra(p):
    for t in tris:
        a = tuple(p[i] for i in t)
        yield tn[tuple(sorted(a))], parity(a)


def test_atlas():
    codes = test_signatures()
    assert len(codes) == 2268, len(codes)
    inventory = set(codes)
    taken = {}
    T = {p: list(tra(p)) for p in itertools.permutations(inds)}
    pairs = json.loads(certificate("plan.json"))
    atlas = json.loads(certificate("replay-atlas.json"))["orbits"]
    assert len(pairs) == len(atlas) == 31
    for j, idx, a, b in pairs:
        known = atlas[j]
        w = codes[idx]
        assert idx == next(i for i, s in enumerate(codes) if s not in taken)
        assert w == known["rep"][0] + (known["rep"][1] << 20)
        labels = {}
        low = 2**35
        for p, t in T.items():
            v = sum((((w >> k) & 1) ^ z) << i for i, (k, z) in enumerate(t))
            rev = int(f"{v:035b}"[::-1], 2)
            low = min(low, rev, rev ^ ((1 << 35) - 1))
            if v in inventory:
                assert taken.setdefault(v, j) == j
                labels[p] = v
        assert str(low) == known["canon"]
        transitions = set()
        for p, u in labels.items():
            i = p.index(a)
            if i == 6 or p[i + 1] != b:
                continue
            q = p[:i] + (b, a) + p[i + 2 :]
            if q not in labels:
                continue
            k = min(i, 4)
            flag = ((u >> tn[k, k + 1, k + 2]) & 1) ^ int(i < 5)
            transitions.add((u, label(i, i + 1), flag))
        assert transitions == {
            (row["s"][0] + (row["s"][1] << 20), row["e"], row["bound"]) for row in known["sw"]
        }
    assert set(taken) == inventory
    for j, idx, *_ in pairs:
        assert taken[codes[idx] ^ ((1 << 35) - 1)] == atlas[j]["mirror"]
    print(
        "七点方向符号与交换全表",
        len(codes),
        len(pairs),
        sum(len(y["sw"]) for y in atlas),
        flush=True,
    )
    return atlas


atlas = test_atlas()


# 用稀疏整数线性形式重建三个方向坐标系中的必要不等式。每一条都约去正公因子。
def tangent_rows(G):
    @functools.lru_cache(None)
    def arc(y):
        if y > 1:
            lo, hi = arc(1 / y)
            return p0 / 2 - hi, p1 / 2 - lo
        if y > F(1, 2):
            lo, hi = arc((1 - y) / (1 + y))
            return p0 / 4 - hi, p1 / 4 - lo
        # 24 项后为正余项。
        s = sum(y ** (4 * i + 1) / (4 * i + 1) - y ** (4 * i + 3) / (4 * i + 3) for i in range(12))
        return s, s + y**49 / 49

    a, b = arc(F(1, 5))
    c, d = arc(F(1, 239))
    p0, p1 = 16 * a - 4 * d, 16 * b - 4 * c
    assert F(314, 100) < p0 < p1 < F(355, 113)
    out = [(G, 0), (1 / G, 1 - 1 / G)]
    for n in [200, 190, 180, 160, 140, 120, 100, 80, 60, 55, 50]:
        slope = F(n, 100)
        t2 = (G - slope) / (G * (slope * G - 1))
        T = 10**11
        lo = F(math.isqrt((T * T * t2) // 1), T)
        hi = lo + F(1, T)
        assert lo * lo <= t2 < hi * hi
        v = 2 * (arc(hi * G)[1] - slope * arc(lo)[0]) / p0
        z = F(math.ceil(10000 * v), 10000)
        assert z >= v
        out.append((slope, z))
    return out


G0 = F(101, 50)
r0 = F(711, 500)
q0 = (r0 + 1 / r0) / 2
assert r0 * r0 > G0 and F(1192, 1000) ** 2 < r0
assert (r0 - 1) / (2 * F(1192, 1000)) < F(57, 1000) * F(314, 100)
assert (q0 - 1) / 2 < F(1, 100) * F(314, 100)
assert F(489, 493) > F(199, 200) ** 2
tans = tangent_rows(G0)


def unit(c):
    return ((c, 1),)


def times(r, fac=-1):
    return tuple((e, w * fac) for e, w in r)


def diff(i, j):
    return unit(i) + times(unit(j))


def form(*args):
    v = [0] * 67
    D = math.lcm(*(c.denominator for row in args for j, c in row))
    for row in args:
        for j, c in row:
            v[j] += c.numerator * (D // c.denominator)
    g = math.gcd(*v)
    if g > 1:
        v = [w // g for w in v]
    return tuple(v)


one0 = unit(66)
margin = unit(65)


def charts(code, vertical, bound):
    # 第一个坐标系为中点，另两个分别针对两种度量。
    sig = {t: 1 if (code >> tn[t]) & 1 else -1 for t in tris}
    base = set()
    graph = collections.defaultdict(list)
    arcs = []
    quads = []
    rank = {}
    adj = [1 << i for i in range(21)]
    for t in tris:
        a, b, c = t
        names = [label(a, b), label(a, c), label(b, c)][:: sig[t]]
        for i, j in Cmb(names, 2):
            rank[i, j] = 1
            rank[j, i] = 0
            adj[i] |= 1 << j
        for off in (0, 21, 42):
            for i, j in zip(names, names[1:]):
                base.add(form(diff(off + i, off + j), margin))
    for k in range(21):
        for i in range(21):
            if (adj[i] >> k) & 1:
                adj[i] |= adj[k]
    for i in range(21):
        for off in [0, 21, 42]:
            r = unit(i + off)
            base.add(form(r, times(one0)))
            if i == vertical:
                for k in [-1, 1]:
                    base.add(form(times(r, k), times(one0, -bound * k)))
            else:
                base.add(form(r, margin, times(one0)))
                base.add(form(margin, times(r)))
        u = diff(21 + i, i) + diff(66, 63)
        v = diff(42 + i, i) + diff(66, 64)
        for row, h in ((u, F(57, 1000)), (v, F(57, 1000)), (u + v, F(1, 100))):
            for sg in [1, -1]:
                base.add(form(times(row, sg), times(one0, -h)))
    for i, j in Cmb(range(21), 2):
        if not (adj[i] >> j) & 1:
            if not (adj[j] >> i) & 1:
                continue
            i, j = j, i
        a = diff(j, i)
        d = diff(j + 21, i + 21)
        e = diff(j + 42, i + 42)
        for u, v, w in [(a, d, e), (one0 + times(a), one0 + times(d), one0 + times(e))]:
            for t in [v, w]:
                base.add(form(t, times(u, -r0)))
                base.add(form(times(u, 1 / r0), times(t)))
            for h, k in (
                (v + times(u), r0 - 1),
                (w + times(u), r0 - 1),
                (w + times(v), r0 - 1 / r0),
                (v + w + times(u, -2), 2 * (q0 - 1)),
            ):
                for sg in [1, -1]:
                    base.add(form(times(h, sg), times(u, -k)))
    for a, b, c, d in qsets:
        z = [sig[t] for t in Cmb((a, b, c, d), 3)]
        if z[0] != z[3] and z[1] == z[2]:
            continue
        pairs = ((label(a, b), label(c, d)), (label(a, c), label(b, d)), (label(a, d), label(b, c)))
        e, f = pairs[1 if z[0] == z[3] else 2]
        graph[e].append(f)
        graph[f].append(e)
        quads.append((e, f))
        for (i, t), (j, k) in itertools.permutations(pairs, 2):
            for p, r in [(j, k), (k, j)]:
                U = diff(i, p) + times(one0, rank[i, p])
                V = diff(r, t) + times(one0, rank[r, t])
                phase = diff(i, t) + diff(p, r) + times(one0, rank[i, p] - rank[r, t])
                arcs.append((U, V, phase))
                for slope, y0 in tans:
                    base.add(form(U, times(V, -slope), times(one0, -y0)))
    col, parts = tints(graph)
    roots = list(dict.fromkeys(parts.values()))

    def inscribed(a, b, j, off):
        i, k = label(a, j), label(b, j)
        if rank[k, i]:
            i, k = k, i
        return one0 + diff(off + i, off + k) if a < j < b else diff(off + k, off + i)

    def owner(e, f, o):
        return form(*(inscribed(*edges[e], j, o) for j in edges[f]), times(one0))

    for mix in itertools.product([0, 1], repeat=len(roots) - 1):
        cs = (0,) + mix
        restr = set()
        for e, f in quads:
            if col[e] ^ cs[roots.index(parts[e])]:
                e, f = f, e
            restr.update([owner(e, f, 21), owner(f, e, 42)])
        yield cs, sorted(base | restr), arcs


def rankproof(atlas):
    def readcert(t):
        return json.loads(certificate(t + ".json"))

    certs = readcert("base-certificates")
    for f in ("nonlinear-2", "nonlinear-29a", "nonlinear-29b"):
        for enc in readcert(f):
            defl = zlib.decompressobj()
            obj = defl.decompress(base64.b64decode(enc, validate=True), 4000000)
            assert defl.eof and not defl.unused_data
            certs.append(json.loads(obj))
    recovered = set()
    counts = collections.Counter()

    def walk(lst, arcs, t):
        if t[0] == "L":
            den, weights = t[1]
            target = [0] * 67
            assert int(den) > 0
            counts["叶片"] += 1
            for i, a in weights:
                assert 0 <= i < len(lst) and int(a) > 0
                counts["正系数项"] += 1
                for j, b in enumerate(lst[i]):
                    target[j] += b * int(a)
            assert min(target) >= 0 and target[65] >= int(den), (target, den)
            return
        tp, i, w, d, branches = t
        assert tp == "B" and len(branches) == 5 and 0 <= i < len(arcs)
        w = F(w)
        d = F(d)
        assert 0 < d < F(1, 2) and w > 1
        y = F(355, 113) * d
        # 排除越过正弦函数最大值后取较小上界的情形。
        assert y < F(157, 100)
        high = sum((-1) ** k * y ** (2 * k + 1) / math.factorial(2 * k + 1) for k in range(9))
        assert high**2 < F(199, 200) ** 2 * G0 / w * ((w - 1) / (G0 - 1)) ** 2
        u, v, z = arcs[i]
        s = u + times(v, -w)
        walk(lst + [form(s)], arcs, branches[0])
        for j, child in zip(range(-2, 2), branches[1:]):
            walk(
                lst
                + [
                    form(times(s)),
                    form(times(z), times(one0, 2 * (j + d))),
                    form(z, times(one0, -2 * (j + 1 - d))),
                ],
                arcs,
                child,
            )

    for c in certs:
        j = int(c["k"].split("-")[0])
        assert c["G"] == [[a] for a in inds]
        assert any(
            all(item[k] == c[k] for k in ("s", "e", "bound", "G")) for item in atlas[j]["sw"]
        )
        key = (j, tuple(c["s"]), c["e"], c["bound"])
        assert key not in recovered
        recovered.add(key)
        cases = list(charts(c["s"][0] + (c["s"][1] << 20), c["e"], c["bound"]))
        assert len(cases) == len(c["cases"])
        for (mix, lst, arcs), item in zip(cases, c["cases"]):
            counts["着色"] += 1
            assert tuple(item["mask"]) == mix
            walk(lst, arcs, item.get("tree", ["L", item.get("cert")]))
    direct = {x[0] for x in recovered}
    assert all(sum(t[0] == j for t in recovered) == len(atlas[j]["sw"]) for j in direct)
    rest = set(range(31)) - direct - {atlas[j]["mirror"] for j in direct}
    assert rest == {21, 30} and all(atlas[j]["canon"] == "35619836" for j in rest)
    assert (len(recovered), counts["着色"], counts["叶片"], counts["正系数项"]) == (54, 78, 370, 7959)
    print("七点线性证书", len(recovered), dict(counts), "余下方向类", rest, flush=True)


rankproof(atlas)

def last_case():
    # 用原序表的位序（先末标，再首标和中标）恢复两轴、分离符号和九组相交对角线。
    assert atlas[21]["rep"] == [254, 31231] and atlas[21]["mirror"] == 30
    code = 254 + (31231 << 20)

    def sign(a, b, c):
        row = (a, b, c)
        bit = (code >> tn[tuple(sorted(row))]) & 1
        return (2 * bit - 1) * (-1) ** parity(row)

    assert max(sign(2, 5, i) for i in (0, 1)) < 0 < min(sign(2, 5, i) for i in (3, 4, 6))
    assert max(sign(3, 4, i) for i in (1, 2, 5)) < 0 < min(sign(3, 4, i) for i in (0, 6))
    assert sign(2, 6, 0) == sign(2, 6, 4) == sign(0, 5, 3) == 1
    cuts = set()
    for quad in qsets:
        coeff = [(-1)**i * sign(*(quad[:i]+quad[i+1:])) for i in range(4)]
        if sum(coeff) == 0:
            pair = [''.join(str(v) for v, a in zip(quad, coeff) if a == b) for b in (1, -1)]
            cuts.add('/'.join(sorted(pair)))
    assert cuts == set("02/15 03/16 04/16 04/36 14/23 14/35 24/35 26/35 26/45".split())
    print("剩余类的两轴分离及九组交叉通过")


last_case()

# 对余下有向类的同一个无向构型，直接重建两个多项式并自选二分顺序。
import sympy as sy


def verify_poly(polys):
    for name, p in polys:
        shape = tuple(d + 1 for d in p.degree_list())
        den, grid = p.clear_denoms(convert=True)
        grid = grid.as_dict()
        points = list(itertools.product(*map(range, shape)))
        for a, d in enumerate(shape):
            div = math.lcm(*(math.comb(d - 1, i) for i in range(d)))
            new = {}
            for key in points:
                t = key[a]
                new[key] = sum(
                    int(grid.get(key[:a] + (i,) + key[a + 1 :], 0))
                    * math.comb(t, i)
                    * (div // math.comb(d - 1, i))
                    for i in range(t + 1)
                )
            grid = new
            den = int(den) * div

        def split(g, a):
            n = shape[a] - 1
            p = {}
            q = {}
            for key in points:
                if key[a] != 0:
                    continue
                l = [g[key[:a] + (i,) + key[a + 1 :]] for i in range(n + 1)]
                for t in range(n + 1):
                    p[key[:a] + (t,) + key[a + 1 :]] = l[0] << (n - t)
                    q[key[:a] + (n - t,) + key[a + 1 :]] = l[-1] << (n - t)
                    l = [v + w for v, w in zip(l, l[1:])]
            return (p, q)

        passed = []

        def dfs(g, den, depth):
            if min(g.values()) > 0:
                passed.append((depth, sy.Rational(min(g.values()), den)))
                return
            assert depth < 15
            choices = []
            for a in range(4):
                n = shape[a] - 1
                p, q = split(g, a)
                score = (
                    sum(v <= 0 for v in p.values()) + sum(v <= 0 for v in q.values()),
                    -min(min(p.values()), min(q.values())) / 2**n,
                )
                choices.append((score, a, p, q))
            score, a, p, q = min(choices)
            for side in (p, q):
                dfs(side, den << (shape[a] - 1), depth + 1)

        dfs(grid, den, 0)
        print(
            name,
            p.degree_list(),
            len(passed),
            "块，最大深度",
            max(t[0] for t in passed),
            "全局正下界",
            min(t[1] for t in passed),
        )


x, y, z, w = X = sy.symbols("x y z w")
x, y, z, w = [sy.Poly(v, *X, domain=sy.QQ) for v in X]
K = sy.Rational(101, 50) ** 2
h = K / (K - 1)
C = h + (K - h) * x
s = h + (C - h) * y
r = 1 + ((K - 1) * s * (1 / K) - 1) * z
J = 1 + w * (r - 1)
D0 = 2 * s * (K * (K - 1) * s - (K**2 - 1) * r)
N = r * (
    J * s * s
    + r * C
    + K * (r - J) * s * (s - r)
    - K * s * ((K - 1) * s - K * r) * ((r - 2) * C - J)
)
P = (K - 1) ** 2 * N**2 - r * J * D0**2 * ((K - 1) ** 2 * C - K * (C - 1) ** 2)
verify_poly([("N", N), ("P", P)])

# 单独检查 7DR 采用的代数值，只核对给出的式子和区间，不将受限族极值当作原问题的全局下界。
zeta = sy.symbols("zeta")
M0 = sy.Poly(116 * zeta**4 - 648 * zeta**3 + 360 * zeta**2 - 92 * zeta + 9, zeta)
assert M0.count_roots(0, 1) == 1
(lo, hi) = next(v for v, cnt in M0.intervals(eps=sy.Rational(1, 10**30)) if 0 < v[0] < v[1] < 1)


def ratio(t):
    return (t + 1 / t) ** 2


ll = (-54346 * hi**3 + 298049 * lo**2 - 115939 * hi + 33741) / 2835
rr = (-54346 * lo**3 + 298049 * hi**2 - 115939 * lo + 33741) / 2835
assert ratio(sy.Rational("2.36550083843849")) < ll <= rr < ratio(sy.Rational("2.36550083843853"))
print("受限族代数值的有理区间通过。")
