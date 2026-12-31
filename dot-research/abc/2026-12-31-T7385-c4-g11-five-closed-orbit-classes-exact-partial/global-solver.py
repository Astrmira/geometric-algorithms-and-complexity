import itertools,math,collections,functools,sys,json,hashlib
from fractions import Fraction as F
holes=[]
branchpack=[]
Cmb=itertools.combinations
W=[215983604105390,247415886053887,247965641867775,1653244581380607,9081999628173343,9081999632367647,9082137067126815]
inds=range(8); edges=list(Cmb(inds,2));tris=sorted(Cmb(inds,3),key=lambda t:(t[2],t[0]));tn={t:i for i,t in enumerate(tris)}; en={t:i for i,t in enumerate(edges)}
qsets=list(Cmb(inds,4))
N=28;ID=84;M=86;K=87
def label(i,j):return en[tuple(sorted((i,j)))]
def parity(t):return sum(a>b for a,b in Cmb(t,2))%2
def code(w,p):return sum((((w>>tn[tuple(sorted(p[i] for i in t))])&1)^parity(tuple(p[i] for i in t)))<<j for j,t in enumerate(tris))
def valid(code):
 for q in qsets:
  zz=[(code>>tn[t])&1 for t in Cmb(q,3)]
  if sum(x!=y for x,y in zip(zz,zz[1:]))>1:return False
 return True
TS=[(p,[(tn[tuple(sorted(p[i] for i in t))],parity(tuple(p[i] for i in t))) for t in tris]) for p in itertools.permutations(inds)]
def tints(graph):
 colors={};parts={}
 for e in graph:
  if e in colors:continue
  colors[e]=0;todo=[e]
  while todo:
   u=todo.pop();parts[u]=e
   for v in graph[u]:
    if v not in colors:colors[v]=1-colors[u];todo.append(v)
    elif colors[v]==colors[u]:raise AssertionError
 return colors,parts
def atlas8(w):
 codes={}
 for p,t in TS:
  v=sum((((w>>i)&1)^s)<<j for j,(i,s) in enumerate(t))
  if valid(v):codes[p]=v
 possible={}
 for a,b in Cmb(inds,2):
  transitions=set()
  for p,v in codes.items():
   i=p.index(a)
   if i==7 or p[i+1]!=b:continue
   q=p[:i]+(b,a)+p[i+2:]
   if q not in codes:continue
   k=min(i,5)
   flag=((v>>tn[k,k+1,k+2])&1)^int(i<6)
   transitions.add((v,label(i,i+1),flag))
  if transitions:possible[a,b]=sorted(transitions)
 key=min(possible,key=lambda p:(len(possible[p]),p))
 cases=possible[key];assert len(cases)==2
 a,b=key;seen=set()
 def trans(p,v):
  i=p.index(a);k=min(i,5)
  return (v,label(i,i+1),((v>>tn[k,k+1,k+2])&1)^int(i<6))
 for p,v in codes.items():
  i=p.index(a)
  if i==7 or p[i+1]!=b:continue
  q=p[:i]+(b,a)+p[i+2:]
  if q not in codes:continue
  pp=q[::-1];assert pp in codes
  r,t=trans(p,v),trans(pp,codes[pp])
  assert r in cases and t in cases and r!=t
  seen.add((r,t))
 assert len(seen)==2
 return key,cases,len(codes)
AT=[atlas8(w) for w in W]
print('projection cases',[(a,len(b),c) for a,b,c in AT],flush=True)
# Get the original chart routine source and conform dimension constants.
src="\"\"\"复核七点双度量下界的枚举、分枝证书、四元多项式和上界构造用到的根区间。\"\"\"\nfrom pathlib import Path\nimport json\n\nHERE = Path(__file__).resolve().parent\nif not __debug__:\n    raise RuntimeError(\"请保留断言\")\n\n\ndef certificate(name):\n    return (HERE / \"certificates\" / name).read_text(encoding=\"utf-8-sig\")\n\n# 对所有三元组符号按次序回溯。每补一个符号就核对刚好补全的四元组，并禁止同一度量的两条相交对角线。\nimport math, itertools, collections, base64, zlib, functools\nfrom fractions import Fraction as F\n\nCmb = itertools.combinations\ninds = range(7)\nedges = list(Cmb(inds, 2))\ntris = sorted(Cmb(inds, 3), key=lambda t: (t[2], t[0]))\ntn = {t: i for i, t in enumerate(tris)}\nen = {t: i for i, t in enumerate(edges)}\n\n\ndef label(i, j):\n    return en[tuple(sorted((i, j)))]\n\n\ndef blocks(p, v):\n    return [tuple(p[i] for i in t) for t in Cmb(range(len(p)), v)]\n\n\ndef parity(v):\n    return sum(i > j for i, j in Cmb(v, 2)) % 2\n\n\nqsets = list(Cmb(inds, 4))\ncloses = [[] for _ in tris]\nfor q in qsets:\n    a, b, c, d = q\n    st = [tn[t] for t in Cmb(q, 3)]\n    closes[max(st)].append((st, (label(a, c), label(b, d)), (label(a, d), label(b, c))))\n\n\ndef tints(graph):\n    colors = {}\n    parts = {}\n    for e in graph:\n        if e in colors:\n            continue\n        root = e\n        todo = [e]\n        colors[e] = 0\n        while todo:\n            u = todo.pop()\n            parts[u] = root\n            for v in graph[u]:\n                if v not in colors:\n                    colors[v] = 1 - colors[u]\n                    todo.append(v)\n                elif colors[v] == colors[u]:\n                    return None, None\n    return colors, parts\n\n\ndef test_signatures():\n    res = set()\n    b = [0] * 35\n\n    def visit(i, graph):\n        if i == 35:\n            res.add(sum(x << j for j, x in enumerate(b)))\n            return\n        for bit in [0, 1]:\n            b[i] = bit\n            g = graph.copy()\n            for st, one, two in closes[i]:\n                z = [b[j] for j in st]\n                if sum(x != y for x, y in zip(z, z[1:])) > 1:\n                    break\n                if z[0] == z[3]:\n                    l, r = one\n                elif z[1] != z[2]:\n                    l, r = two\n                else:\n                    continue\n                g[l] = g.get(l, ()) + (r,)\n                g[r] = g.get(r, ()) + (l,)\n            else:\n                if not closes[i] or tints(g)[0] != None:\n                    visit(i + 1, g)\n\n    visit(0, {})\n    return sorted(res, key=lambda s: (s % 2**20, s >> 20))\n\n\ndef tra(p):\n    for t in tris:\n        a = tuple(p[i] for i in t)\n        yield tn[tuple(sorted(a))], parity(a)\n\n\ndef test_atlas():\n    codes = test_signatures()\n    assert len(codes) == 2268, len(codes)\n    inventory = set(codes)\n    taken = {}\n    T = {p: list(tra(p)) for p in itertools.permutations(inds)}\n    pairs = json.loads(certificate(\"plan.json\"))\n    atlas = json.loads(certificate(\"replay-atlas.json\"))[\"orbits\"]\n    assert len(pairs) == len(atlas) == 31\n    for j, idx, a, b in pairs:\n        known = atlas[j]\n        w = codes[idx]\n        assert idx == next(i for i, s in enumerate(codes) if s not in taken)\n        assert w == known[\"rep\"][0] + (known[\"rep\"][1] << 20)\n        labels = {}\n        low = 2**35\n        for p, t in T.items():\n            v = sum((((w >> k) & 1) ^ z) << i for i, (k, z) in enumerate(t))\n            rev = int(f\"{v:035b}\"[::-1], 2)\n            low = min(low, rev, rev ^ ((1 << 35) - 1))\n            if v in inventory:\n                assert taken.setdefault(v, j) == j\n                labels[p] = v\n        assert str(low) == known[\"canon\"]\n        transitions = set()\n        for p, u in labels.items():\n            i = p.index(a)\n            if i == 6 or p[i + 1] != b:\n                continue\n            q = p[:i] + (b, a) + p[i + 2 :]\n            if q not in labels:\n                continue\n            k = min(i, 4)\n            flag = ((u >> tn[k, k + 1, k + 2]) & 1) ^ int(i < 5)\n            transitions.add((u, label(i, i + 1), flag))\n        assert transitions == {\n            (row[\"s\"][0] + (row[\"s\"][1] << 20), row[\"e\"], row[\"bound\"]) for row in known[\"sw\"]\n        }\n    assert set(taken) == inventory\n    for j, idx, *_ in pairs:\n        assert taken[codes[idx] ^ ((1 << 35) - 1)] == atlas[j][\"mirror\"]\n    print(\n        \"七点方向符号与交换全表\",\n        len(codes),\n        len(pairs),\n        sum(len(y[\"sw\"]) for y in atlas),\n        flush=True,\n    )\n    return atlas\n\n\natlas = test_atlas()\n\n\n# 用稀疏整数线性形式重建三个方向坐标系中的必要不等式。每一条都约去正公因子。\ndef tangent_rows(G):\n    @functools.lru_cache(None)\n    def arc(y):\n        if y > 1:\n            lo, hi = arc(1 / y)\n            return p0 / 2 - hi, p1 / 2 - lo\n        if y > F(1, 2):\n            lo, hi = arc((1 - y) / (1 + y))\n            return p0 / 4 - hi, p1 / 4 - lo\n        # 24 项后为正余项。\n        s = sum(y ** (4 * i + 1) / (4 * i + 1) - y ** (4 * i + 3) / (4 * i + 3) for i in range(12))\n        return s, s + y**49 / 49\n\n    a, b = arc(F(1, 5))\n    c, d = arc(F(1, 239))\n    p0, p1 = 16 * a - 4 * d, 16 * b - 4 * c\n    assert F(314, 100) < p0 < p1 < F(355, 113)\n    out = [(G, 0), (1 / G, 1 - 1 / G)]\n    for n in [200, 190, 180, 160, 140, 120, 100, 80, 60, 55, 50]:\n        slope = F(n, 100)\n        t2 = (G - slope) / (G * (slope * G - 1))\n        T = 10**11\n        lo = F(math.isqrt((T * T * t2) // 1), T)\n        hi = lo + F(1, T)\n        assert lo * lo <= t2 < hi * hi\n        v = 2 * (arc(hi * G)[1] - slope * arc(lo)[0]) / p0\n        z = F(math.ceil(10000 * v), 10000)\n        assert z >= v\n        out.append((slope, z))\n    return out\n\n\nG0 = F(101, 50)\nr0 = F(711, 500)\nq0 = (r0 + 1 / r0) / 2\nassert r0 * r0 > G0 and F(1192, 1000) ** 2 < r0\nassert (r0 - 1) / (2 * F(1192, 1000)) < F(57, 1000) * F(314, 100)\nassert (q0 - 1) / 2 < F(1, 100) * F(314, 100)\nassert F(489, 493) > F(199, 200) ** 2\ntans = tangent_rows(G0)\n\n\ndef unit(c):\n    return ((c, 1),)\n\n\ndef times(r, fac=-1):\n    return tuple((e, w * fac) for e, w in r)\n\n\ndef diff(i, j):\n    return unit(i) + times(unit(j))\n\n\ndef form(*args):\n    v = [0] * 67\n    D = math.lcm(*(c.denominator for row in args for j, c in row))\n    for row in args:\n        for j, c in row:\n            v[j] += c.numerator * (D // c.denominator)\n    g = math.gcd(*v)\n    if g > 1:\n        v = [w // g for w in v]\n    return tuple(v)\n\n\none0 = unit(66)\nmargin = unit(65)\n\n\ndef charts(code, vertical, bound):\n    # 第一个坐标系为中点，另两个分别针对两种度量。\n    sig = {t: 1 if (code >> tn[t]) & 1 else -1 for t in tris}\n    base = set()\n    graph = collections.defaultdict(list)\n    arcs = []\n    quads = []\n    rank = {}\n    adj = [1 << i for i in range(21)]\n    for t in tris:\n        a, b, c = t\n        names = [label(a, b), label(a, c), label(b, c)][:: sig[t]]\n        for i, j in Cmb(names, 2):\n            rank[i, j] = 1\n            rank[j, i] = 0\n            adj[i] |= 1 << j\n        for off in (0, 21, 42):\n            for i, j in zip(names, names[1:]):\n                base.add(form(diff(off + i, off + j), margin))\n    for k in range(21):\n        for i in range(21):\n            if (adj[i] >> k) & 1:\n                adj[i] |= adj[k]\n    for i in range(21):\n        for off in [0, 21, 42]:\n            r = unit(i + off)\n            base.add(form(r, times(one0)))\n            if i == vertical:\n                for k in [-1, 1]:\n                    base.add(form(times(r, k), times(one0, -bound * k)))\n            else:\n                base.add(form(r, margin, times(one0)))\n                base.add(form(margin, times(r)))\n        u = diff(21 + i, i) + diff(66, 63)\n        v = diff(42 + i, i) + diff(66, 64)\n        for row, h in ((u, F(57, 1000)), (v, F(57, 1000)), (u + v, F(1, 100))):\n            for sg in [1, -1]:\n                base.add(form(times(row, sg), times(one0, -h)))\n    for i, j in Cmb(range(21), 2):\n        if not (adj[i] >> j) & 1:\n            if not (adj[j] >> i) & 1:\n                continue\n            i, j = j, i\n        a = diff(j, i)\n        d = diff(j + 21, i + 21)\n        e = diff(j + 42, i + 42)\n        for u, v, w in [(a, d, e), (one0 + times(a), one0 + times(d), one0 + times(e))]:\n            for t in [v, w]:\n                base.add(form(t, times(u, -r0)))\n                base.add(form(times(u, 1 / r0), times(t)))\n            for h, k in (\n                (v + times(u), r0 - 1),\n                (w + times(u), r0 - 1),\n                (w + times(v), r0 - 1 / r0),\n                (v + w + times(u, -2), 2 * (q0 - 1)),\n            ):\n                for sg in [1, -1]:\n                    base.add(form(times(h, sg), times(u, -k)))\n    for a, b, c, d in qsets:\n        z = [sig[t] for t in Cmb((a, b, c, d), 3)]\n        if z[0] != z[3] and z[1] == z[2]:\n            continue\n        pairs = ((label(a, b), label(c, d)), (label(a, c), label(b, d)), (label(a, d), label(b, c)))\n        e, f = pairs[1 if z[0] == z[3] else 2]\n        graph[e].append(f)\n        graph[f].append(e)\n        quads.append((e, f))\n        for (i, t), (j, k) in itertools.permutations(pairs, 2):\n            for p, r in [(j, k), (k, j)]:\n                U = diff(i, p) + times(one0, rank[i, p])\n                V = diff(r, t) + times(one0, rank[r, t])\n                phase = diff(i, t) + diff(p, r) + times(one0, rank[i, p] - rank[r, t])\n                arcs.append((U, V, phase))\n                for slope, y0 in tans:\n                    base.add(form(U, times(V, -slope), times(one0, -y0)))\n    col, parts = tints(graph)\n    roots = list(dict.fromkeys(parts.values()))\n\n    def inscribed(a, b, j, off):\n        i, k = label(a, j), label(b, j)\n        if rank[k, i]:\n            i, k = k, i\n        return one0 + diff(off + i, off + k) if a < j < b else diff(off + k, off + i)\n\n    def owner(e, f, o):\n        return form(*(inscribed(*edges[e], j, o) for j in edges[f]), times(one0))\n\n    for mix in itertools.product([0, 1], repeat=len(roots) - 1):\n        cs = (0,) + mix\n        restr = set()\n        for e, f in quads:\n            if col[e] ^ cs[roots.index(parts[e])]:\n                e, f = f, e\n            restr.update([owner(e, f, 21), owner(f, e, 42)])\n        yield cs, sorted(base | restr), arcs\n\n\ndef rankproof(atlas):\n    def readcert(t):\n        return json.loads(certificate(t + \".json\"))\n\n    certs = readcert(\"base-certificates\")\n    for f in (\"nonlinear-2\", \"nonlinear-29a\", \"nonlinear-29b\"):\n        for enc in readcert(f):\n            defl = zlib.decompressobj()\n            obj = defl.decompress(base64.b64decode(enc, validate=True), 4000000)\n            assert defl.eof and not defl.unused_data\n            certs.append(json.loads(obj))\n    recovered = set()\n    counts = collections.Counter()\n\n    def walk(lst, arcs, t):\n        if t[0] == \"L\":\n            den, weights = t[1]\n            target = [0] * 67\n            assert int(den) > 0\n            counts[\"叶片\"] += 1\n            for i, a in weights:\n                assert 0 <= i < len(lst) and int(a) > 0\n                counts[\"正系数项\"] += 1\n                for j, b in enumerate(lst[i]):\n                    target[j] += b * int(a)\n            assert min(target) >= 0 and target[65] >= int(den), (target, den)\n            return\n        tp, i, w, d, branches = t\n        assert tp == \"B\" and len(branches) == 5 and 0 <= i < len(arcs)\n        w = F(w)\n        d = F(d)\n        assert 0 < d < F(1, 2) and w > 1\n        y = F(355, 113) * d\n        # 排除越过正弦函数最大值后取较小上界的情形。\n        assert y < F(157, 100)\n        high = sum((-1) ** k * y ** (2 * k + 1) / math.factorial(2 * k + 1) for k in range(9))\n        assert high**2 < F(199, 200) ** 2 * G0 / w * ((w - 1) / (G0 - 1)) ** 2\n        u, v, z = arcs[i]\n        s = u + times(v, -w)\n        walk(lst + [form(s)], arcs, branches[0])\n        for j, child in zip(range(-2, 2), branches[1:]):\n            walk(\n                lst\n                + [\n                    form(times(s)),\n                    form(times(z), times(one0, 2 * (j + d))),\n                    form(z, times(one0, -2 * (j + 1 - d))),\n                ],\n                arcs,\n                child,\n            )\n\n    for c in certs:\n        j = int(c[\"k\"].split(\"-\")[0])\n        assert c[\"G\"] == [[a] for a in inds]\n        assert any(\n            all(item[k] == c[k] for k in (\"s\", \"e\", \"bound\", \"G\")) for item in atlas[j][\"sw\"]\n        )\n        key = (j, tuple(c[\"s\"]), c[\"e\"], c[\"bound\"])\n        assert key not in recovered\n        recovered.add(key)\n        cases = list(charts(c[\"s\"][0] + (c[\"s\"][1] << 20), c[\"e\"], c[\"bound\"]))\n        assert len(cases) == len(c[\"cases\"])\n        for (mix, lst, arcs), item in zip(cases, c[\"cases\"]):\n            counts[\"着色\"] += 1\n            assert tuple(item[\"mask\"]) == mix\n            walk(lst, arcs, item.get(\"tree\", [\"L\", item.get(\"cert\")]))\n    direct = {x[0] for x in recovered}\n    assert all(sum(t[0] == j for t in recovered) == len(atlas[j][\"sw\"]) for j in direct)\n    rest = set(range(31)) - direct - {atlas[j][\"mirror\"] for j in direct}\n    assert rest == {21, 30} and all(atlas[j][\"canon\"] == \"35619836\" for j in rest)\n    assert (len(recovered), counts[\"着色\"], counts[\"叶片\"], counts[\"正系数项\"]) == (54, 78, 370, 7959)\n    print(\"七点线性证书\", len(recovered), dict(counts), \"余下方向类\", rest, flush=True)\n\n\nrankproof(atlas)\n\ndef last_case():\n    # 用原序表的位序（先末标，再首标和中标）恢复两轴、分离符号和九组相交对角线。\n    assert atlas[21][\"rep\"] == [254, 31231] and atlas[21][\"mirror\"] == 30\n    code = 254 + (31231 << 20)\n\n    def sign(a, b, c):\n        row = (a, b, c)\n        bit = (code >> tn[tuple(sorted(row))]) & 1\n        return (2 * bit - 1) * (-1) ** parity(row)\n\n    assert max(sign(2, 5, i) for i in (0, 1)) < 0 < min(sign(2, 5, i) for i in (3, 4, 6))\n    assert max(sign(3, 4, i) for i in (1, 2, 5)) < 0 < min(sign(3, 4, i) for i in (0, 6))\n    assert sign(2, 6, 0) == sign(2, 6, 4) == sign(0, 5, 3) == 1\n    cuts = set()\n    for quad in qsets:\n        coeff = [(-1)**i * sign(*(quad[:i]+quad[i+1:])) for i in range(4)]\n        if sum(coeff) == 0:\n            pair = [''.join(str(v) for v, a in zip(quad, coeff) if a == b) for b in (1, -1)]\n            cuts.add('/'.join(sorted(pair)))\n    assert cuts == set(\"02/15 03/16 04/16 04/36 14/23 14/35 24/35 26/35 26/45\".split())\n    print(\"剩余类的两轴分离及九组交叉通过\")\n\n\nlast_case()\n\n# 对余下有向类的同一个无向构型，直接重建两个多项式并自选二分顺序。\nimport sympy as sy\n\n\ndef verify_poly(polys):\n    for name, p in polys:\n        shape = tuple(d + 1 for d in p.degree_list())\n        den, grid = p.clear_denoms(convert=True)\n        grid = grid.as_dict()\n        points = list(itertools.product(*map(range, shape)))\n        for a, d in enumerate(shape):\n            div = math.lcm(*(math.comb(d - 1, i) for i in range(d)))\n            new = {}\n            for key in points:\n                t = key[a]\n                new[key] = sum(\n                    int(grid.get(key[:a] + (i,) + key[a + 1 :], 0))\n                    * math.comb(t, i)\n                    * (div // math.comb(d - 1, i))\n                    for i in range(t + 1)\n                )\n            grid = new\n            den = int(den) * div\n\n        def split(g, a):\n            n = shape[a] - 1\n            p = {}\n            q = {}\n            for key in points:\n                if key[a] != 0:\n                    continue\n                l = [g[key[:a] + (i,) + key[a + 1 :]] for i in range(n + 1)]\n                for t in range(n + 1):\n                    p[key[:a] + (t,) + key[a + 1 :]] = l[0] << (n - t)\n                    q[key[:a] + (n - t,) + key[a + 1 :]] = l[-1] << (n - t)\n                    l = [v + w for v, w in zip(l, l[1:])]\n            return (p, q)\n\n        passed = []\n\n        def dfs(g, den, depth):\n            if min(g.values()) > 0:\n                passed.append((depth, sy.Rational(min(g.values()), den)))\n                return\n            assert depth < 15\n            choices = []\n            for a in range(4):\n                n = shape[a] - 1\n                p, q = split(g, a)\n                score = (\n                    sum(v <= 0 for v in p.values()) + sum(v <= 0 for v in q.values()),\n                    -min(min(p.values()), min(q.values())) / 2**n,\n                )\n                choices.append((score, a, p, q))\n            score, a, p, q = min(choices)\n            for side in (p, q):\n                dfs(side, den << (shape[a] - 1), depth + 1)\n\n        dfs(grid, den, 0)\n        print(\n            name,\n            p.degree_list(),\n            len(passed),\n            \"块，最大深度\",\n            max(t[0] for t in passed),\n            \"全局正下界\",\n            min(t[1] for t in passed),\n        )\n\n\nx, y, z, w = X = sy.symbols(\"x y z w\")\nx, y, z, w = [sy.Poly(v, *X, domain=sy.QQ) for v in X]\nK = sy.Rational(101, 50) ** 2\nh = K / (K - 1)\nC = h + (K - h) * x\ns = h + (C - h) * y\nr = 1 + ((K - 1) * s * (1 / K) - 1) * z\nJ = 1 + w * (r - 1)\nD0 = 2 * s * (K * (K - 1) * s - (K**2 - 1) * r)\nN = r * (\n    J * s * s\n    + r * C\n    + K * (r - J) * s * (s - r)\n    - K * s * ((K - 1) * s - K * r) * ((r - 2) * C - J)\n)\nP = (K - 1) ** 2 * N**2 - r * J * D0**2 * ((K - 1) ** 2 * C - K * (C - 1) ** 2)\nverify_poly([(\"N\", N), (\"P\", P)])\n\n# 单独检查 7DR 采用的代数值，只核对给出的式子和区间，不将受限族极值当作原问题的全局下界。\nzeta = sy.symbols(\"zeta\")\nM0 = sy.Poly(116 * zeta**4 - 648 * zeta**3 + 360 * zeta**2 - 92 * zeta + 9, zeta)\nassert M0.count_roots(0, 1) == 1\n(lo, hi) = next(v for v, cnt in M0.intervals(eps=sy.Rational(1, 10**30)) if 0 < v[0] < v[1] < 1)\n\n\ndef ratio(t):\n    return (t + 1 / t) ** 2\n\n\nll = (-54346 * hi**3 + 298049 * lo**2 - 115939 * hi + 33741) / 2835\nrr = (-54346 * lo**3 + 298049 * hi**2 - 115939 * lo + 33741) / 2835\nassert ratio(sy.Rational(\"2.36550083843849\")) < ll <= rr < ratio(sy.Rational(\"2.36550083843853\"))\nprint(\"受限族代数值的有理区间通过。\")\n"
assert hashlib.sha256(src.encode()).hexdigest()=='b269328458ac2cce0fbd997da63ffc416c68b464963c6930f3adce4aef93569c'
tangent=src[src.index('def tangent_rows'):src.index('G0 = F(101, 50)')]
assert tangent.count('def tangent_rows(G):')==1
tangent=tangent.replace('def tangent_rows(G):','def tangent_rows(G,special):')
assert tangent.count('for n in [200, 190, 180, 160, 140, 120, 100, 80, 60, 55, 50]:')==1
tangent=tangent.replace('for n in [200, 190, 180, 160, 140, 120, 100, 80, 60, 55, 50]:','for n in special:')
exec(tangent)
def unit(c):return ((c,1),)
def times(r,fac=-1):return tuple((e,w*fac) for e,w in r)
def diff(i,j):return unit(i)+times(unit(j))
@functools.lru_cache(maxsize=200000)
def form(*args):
    D=math.lcm(*(c.denominator for row in args for j,c in row))
    g=0;v={}
    for row in args:
        for j,c in row:v[j]=v.get(j,0)+c.numerator*(D//c.denominator)
    g=math.gcd(*v.values())
    return tuple(v.get(i,0)//g if g>1 else v.get(i,0) for i in range(88))
one0=unit(87);margin=unit(86)
def make_constants(G):
 global G0,r0,q0,hm,hz,tans,rtans
 G0=F(G);r0=F(math.isqrt((10**8*G0)//1)+1,10**4);q0=(r0+1/r0)/2
 rlow=F(math.isqrt((10**12*r0)//1),10**6)
 def arct_upper(x):return sum((-1)**k*x**(2*k+1)/(2*k+1) for k in range(9))
 pilo=16*sum((-1)**k*F(1,5)**(2*k+1)/(2*k+1) for k in range(8))-4*arct_upper(F(1,239))
 assert pilo>F(314159,100000)
 hm=F(math.ceil(10**6*arct_upper((r0-1)/(2*rlow))/pilo),10**6)
 hz=F(math.ceil(10**6*arct_upper((q0-1)/2)/pilo),10**6)
 assert rlow**2<=r0 and r0**2>G0 and 0<(r0-1)/(2*rlow)<1 and 0<(q0-1)/2<1
 tans=tangent_rows(G0,[n for n in range(20,401,10) if 1/G0<F(n,100)<G0])
 rtans=tangent_rows(r0,[n for n in range(20,301,5) if 1/r0<F(n,100)<r0])
chart=src[src.index('def charts'):src.index('def rankproof')]
# TOKENIZE only the dimension literals, and replace original displacement constants.
import re
chart=re.sub(r'\b(21|42|63|64|65|66|67)\b',lambda m:str({21:28,42:56,63:84,64:85,65:86,66:87,67:88}[int(m[0])]),chart)
chart=chart.replace("F(57, 1000)","hm").replace("F(1, 100)","hz")
chart=chart.replace('for t in [v, w]:\n                base.add', 'for t in [v, w]:\n                for sl,ix in rtans[2:]:\n                    base.add(form(t,times(u,-sl),times(one0,-ix)))\n                    base.add(form(u,times(t,-sl),times(one0,-ix)))\n                base.add')
chart=chart.replace('for h, k in (', 'for sl,ix in tans[2:]:\n                base.add(form(v,times(w,-sl),times(one0,-ix)))\n                base.add(form(w,times(v,-sl),times(one0,-ix)))\n            for h, k in (')
exec(chart)



def mkcomp(code):
 sig={t:1 if (code>>tn[t])&1 else -1 for t in tris};rank={}
 for t in tris:
  a,b,c=t;names=[label(a,b),label(a,c),label(b,c)][::sig[t]]
  for i,j in Cmb(names,2):rank[i,j]=1;rank[j,i]=0
 def inscribed(a,b,j,off):
  i,k=label(a,j),label(b,j)
  if rank[k,i]:i,k=k,i
  return one0+diff(off+i,off+k) if a<j<b else diff(off+k,off+i)
 out={}
 for off in (0,28,56):
  comp=[]
  for a,b,c in tris:
   A=[(label(a,b),inscribed(a,b,c,off)),(label(a,c),inscribed(a,c,b,off)),(label(b,c),inscribed(b,c,a,off))]
   for (i,u),(j,v) in Cmb(A,2):
    row=u+times(v)
    comp.append((i,j,row))
  out[off]=comp
 return out
make_constants('10')
assert [(a,len(b),c) for a,b,c in AT]==[((0,6),2,108),((0,5),2,126),((0,1),2,102),((0,1),2,90),((0,6),2,180),((0,2),2,108),((0,3),2,108)]
# Physical reversal of the covector interchanges the two transition charts, so
# the first chart of each pair is necessary for any actual realization.
def sinc_bounds(x):
 if not x:return F(1),F(1)
 assert 0<x<F(314159,100000)
 hi=sum((-1)**k*x**(2*k)/math.factorial(2*k+1) for k in range(9))
 lo=hi-x**18/math.factorial(19)
 assert lo>0 and lo<=hi
 return lo,hi
@functools.lru_cache(None)
def ratio_coeff(s):
 assert s>1
 if s*s-4*s+1<=0:return F(1)
 N=128;hi=F(355,113)/(s+1)
 assert s*hi<F(314159,100000)
 best=F(1)
 for j in range(N):
  a=hi*j/N;b=hi*(j+1)/N
  l=sinc_bounds((s-1)*b)[0];u=sinc_bounds(s*a)[1]*sinc_bounds(a)[1]
  best=min(best,l*l/u)
 return best


import lzma,base64,gc
normal_form=form
@functools.lru_cache(maxsize=200000)
def row_scale(*args):
 D=math.lcm(*(c.denominator for row in args for j,c in row));v={}
 for row in args:
  for j,c in row:v[j]=v.get(j,0)+c.numerator*(D//c.denominator)
 g=math.gcd(*v.values())
 return F(D,max(1,g))
mode=0;old_log=[];new_log={};needed_ord=set();ordinal=0
def form(*args):
 global ordinal
 r=normal_form(*args)
 if mode==1:old_log.append((r,row_scale(*args)))
 elif mode==2 and ordinal in needed_ord:new_log[ordinal]=(r,row_scale(*args))
 if mode:ordinal+=1
 return r

import numpy as np
from scipy.optimize import linprog
from scipy import sparse

# Exact angle-order and projective sine cross-ratio rows.
@functools.lru_cache(None)
def direction_rank(code):
    adj=[1<<i for i in range(28)]
    for a,b,c in tris:
        t=(a,b,c);sg=1 if (code>>tn[t])&1 else -1
        names=[label(a,b),label(a,c),label(b,c)][::sg]
        for i,j in Cmb(names,2):adj[i]|=1<<j
    for k in range(28):
        for i in range(28):
            if adj[i]>>k&1:adj[i]|=adj[k]
    assert all(not ((adj[i]>>j&1) and (adj[j]>>i&1)) for i,j in Cmb(range(28),2))
    return tuple(adj)
def projective_factor_pairs(code,Q,p,q):
    assert len(Q)==4 and all(type(x)==int and 0<=x<28 for x in Q) and list(Q)==sorted(set(Q))
    assert type(p)==type(q)==int and 0<=p<3 and 0<=q<3 and p!=q
    a,b,c,d=Q
    pp=[((a,b),(c,d)),((a,c),(b,d)),((a,d),(b,c))]
    adj=direction_rank(code)
    def increasing(i,j):
        if adj[i]>>j&1:return (i,j)
        assert adj[j]>>i&1
        return (j,i)
    return tuple(increasing(i,j) for i,j in pp[p]+pp[q])
def projective_args(code,arg):
    A,B,Q,p,q,P,S=arg
    assert type(A)==type(B)==int and A in (0,28,56) and B in (0,28,56) and A!=B
    assert len(P)==4 and sorted(P)==list(range(4)) and all(type(i)==int for i in P)
    assert len(S)==4 and all(type(i)==int and i in (0,1) for i in S)
    pairs=projective_factor_pairs(code,Q,p,q)
    v=[diff(A+j,A+i) for i,j in pairs]
    w=[diff(B+j,B+i) for i,j in pairs]
    L=v[:2]+w[2:];R=v[2:]+w[:2]
    rows=[]
    for i in range(4):
        a=L[i];b=R[P[i]]
        if S[i]:b=one0+times(b)
        rows.extend([form(a,times(b)),form(one0,times(a),times(b))])
    out=[];pre=[]
    for u in rows:
        out.append(pre+[u]);pre=pre+[tuple(-x for x in u)]
    return tuple(out)


@functools.lru_cache(None)
def crossing_slope_pairs(code):
    sig={t:1 if (code>>tn[t])&1 else -1 for t in tris}
    graph=collections.defaultdict(list);Q=[]
    for a,b,c,d in qsets:
        z=[sig[t] for t in Cmb((a,b,c,d),3)]
        if z[0]!=z[3] and z[1]==z[2]:continue
        pairs=((label(a,b),label(c,d)),(label(a,c),label(b,d)),(label(a,d),label(b,c)))
        e,f=pairs[1 if z[0]==z[3] else 2];graph[e].append(f);graph[f].append(e);Q.append((e,f))
    co,parts=tints(graph);assert len(set(parts.values()))==1
    return tuple((f,e) if co[e] else (e,f) for e,f in Q)
def axis_triple_args(code,arg):
    # Any true common principal axis must belong to each open semicircle.
    off,I,S,K=arg
    assert type(off)==int and off in (0,28,56)
    Q=crossing_slope_pairs(code);adj=direction_rank(code)
    assert len(I)==3 and len(set(I))==3 and all(type(i)==int and 0<=i<len(Q) for i in I)
    assert len(S)==3 and all(type(s)==int and s in (0,1) for s in S)
    assert len(K)==3 and all(type(k)==int and -1<=k<=2 for k in K)
    rows=[];A=[]
    for i,s in zip(I,S):
       e,f=Q[i]
       # s=1 iff theta_e > theta_f; allowed horizontal axis semicircle
       # starts at (theta_e+theta_f-s)/2 modulo 1.
       a,b=(f,e) if s else (e,f)
       assert not (adj[b]>>a&1)
       if not (adj[a]>>b&1):
          rows.append(form(diff(off+b,off+a))) # sign reversal alternative
       A.append(times(unit(off+e)+unit(off+f)+times(one0,-s),F(1,2)))
    for i,j,k in ((0,1,K[1]-K[0]),(1,2,K[2]-K[1]),(2,0,K[0]-K[2]+1)):
       d=A[j]+times(A[i])+times(one0,k)
       rows.extend([form(d),form(times(d),times(one0,F(1,2)))])
    # If all these tests fail, all selected orders are correct and all
    # three lifted circular gaps lie strictly between zero and one half.
    out=[];pre=[]
    for u in rows:
       out.append(pre+[u]);pre=pre+[tuple(-v for v in u)]
    return tuple(out)


def opposite_motion_args(arg):
   (e,)=arg;assert type(e)==int and 0<=e<28
   # Actual lift changes relative to the same principal-axis frame.
   u=diff(28+e,e)+diff(87,84);v=diff(56+e,e)+diff(87,85)
   return ([form(u),form(times(v))],[form(times(u)),form(v)])


def reciprocal_motion_ratio_args(arg):
   (e,)=arg;assert type(e)==int and 0<=e<28
   u=diff(28+e,e)+diff(87,84);v=diff(56+e,e)+diff(87,85)
   rr=[form(u),form(times(v)),form(times(u),times(v,-r0)),form(v,times(u,r0))]
   return (rr,[tuple(-x for x in a) for a in rr])
def crossing_motion_args(code,arg):
   (i,)=arg;Q=crossing_slope_pairs(code)
   assert type(i)==int and 0<=i<len(Q)
   e,f=Q[i]
   def motion(j,off,phase):return diff(off+j,j)+diff(87,phase)
   u,w=motion(e,28,84),motion(f,28,84)
   v,z=motion(e,56,85),motion(f,56,85)
   # |u_e| >= |u_f| OR |v_f| >= |v_e|. Each absolute condition has two cones.
   ans=[]
   for A,B in ((u,w),(z,v)):
    for s in (1,-1):ans.append([form(B,times(A,-s)),form(times(B),times(A,-s))])
   return tuple(ans)


@functools.lru_cache(None)
def motion_convex_tangents(r):
    assert r>1
    def small(x):
        assert 0<=x<=F(1,2)
        lo=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(24))
        return lo,lo+x**49/49
    p,q=small(F(1,5));u,v=small(F(1,239))
    pl,ph=16*p-4*v,16*q-4*u
    assert F(314159,100000)<pl<ph<F(355,113)
    def atan(x):
        assert x>=0
        if x>1:
            lo,hi=atan(1/x);return pl/2-hi,ph/2-lo
        if x>F(1,2):
            lo,hi=small((1-x)/(1+x));return pl/4-hi,ph/4-lo
        return small(x)
    E=r+1/r;rows=[((r-1)/(r+1),F(0))]
    for t in (F(17,16),F(9,8),F(5,4),F(3,2),F(2),F(5,2),F(3),F(4),F(6),F(8),F(12),F(20),F(40)):
       A=(r-1)*t/(r+t*t);B=(r-1)*t/(1+r*t*t)
       assert 0<B<A and A*B<1
       m=(A+B)/(A-B)*(E-2*(1+A*A)*(1+B*B)/(1-A*B)**2)/(E+2)
       a,b=atan(A);c,d=atan(B)
       hi=max((1-m)*a,(1-m)*b)+max((-1-m)*c,(-1-m)*d)
       assert hi>0
       bound=F(math.ceil(10**7*hi/pl),10**7)
       rows.append((m,bound))
    Smax=F(math.ceil(10**7*2*atan((r-1)/(r+1))[1]/pl),10**7)
    return tuple(rows),Smax
def reciprocal_motion_convex_args(arg):
    (e,)=arg;assert type(e)==int and 0<=e<28
    u=diff(28+e,e)+diff(87,84);v=diff(56+e,e)+diff(87,85)
    bank,h=motion_convex_tangents(r0);out=[]
    for k in (1,-1):
       S=times(v+times(u),k);D=times(times(u)+times(v),k)
       rows=[form(times(u,k)),form(times(v,-k)),form(S,times(one0,-h))]
       for m,b in bank:
          for z in (-1,1):rows.append(form(times(D,z),times(S,-m),times(one0,-b)))
       out.append(rows)
    return tuple(out)


def common_motion_radial_args(arg):
   e,f,z=arg
   assert type(e)==type(f)==int and 0<=e<28 and 0<=f<28 and e!=f
   k=F(z);assert 0<k<1
   def forms(j):
      u=diff(28+j,j)+diff(87,84);v=diff(56+j,j)+diff(87,85)
      return v+times(u),u+v
   s,d=forms(e);t,g=forms(f)
   out=[]
   # |s_e| <= |s_f| OR |d_e| <= k|s_e| OR k|s_f| <= |d_f|.
   for A,B in ((t,s),(times(s,k),d),(g,times(t,k))):
      for j in (1,-1):out.append([form(B,times(A,-j)),form(times(B),times(A,-j))])
   return tuple(out)


def motion_convex_hull_args(arg):
   assert not arg
   bank,h=motion_convex_tangents(r0);out=[]
   for e in range(28):
      u=diff(28+e,e)+diff(87,84);v=diff(56+e,e)+diff(87,85)
      S=v+times(u);D=times(u)+times(v)
      for k in (-1,1):out.append(form(times(S,k),times(one0,-h)))
      for m,b in bank:
          if m>0:continue
          for k,j in ((-1,-1),(-1,1),(1,-1),(1,1)):
             out.append(form(times(D,k),times(S,j*m),times(one0,-b)))
   # All rows are universally necessary; a one-child exact augmentation.
   return (out,)


def sinusoid_four_args(code,arg):
   Q,sg=arg;adj=direction_rank(code)
   assert len(Q)==4 and len(set(Q))==4 and all(type(i)==int and 0<=i<28 for i in Q)
   assert type(sg)==int and sg in (0,1)
   assert all(adj[a]>>b&1 for a,b in zip(Q,Q[1:]))
   high=(Q[sg],Q[sg+2]);low=(Q[1-sg],Q[3-sg])
   rows=[]
   for a in high:
      for b in low:
         # S_e−S_f=(theta_H(e)−theta_L(e))−(theta_H(f)−theta_L(f)).
         rows.append(form(diff(56+a,28+a),times(diff(56+b,28+b))))
   out=[];pre=[]
   for u in rows:
     out.append(pre+[u]);pre=pre+[tuple(-x for x in u)]
   return tuple(out)


@functools.lru_cache(None)
def signed_pair_tangent_bank(R):
    def small(x):
       assert 0<=x<=F(1,2)
       a=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(24))
       return a,a+x**49/49
    a,b=small(F(1,5));c,d=small(F(1,239));pl,ph=16*a-4*d,16*b-4*c
    assert F(314159,100000)<pl<ph<F(355,113)
    def atan(x):
       if x>1:
          a,b=atan(1/x);return pl/2-b,ph/2-a
       if x>F(1,2):
          a,b=small((1-x)/(1+x));return pl/4-b,ph/4-a
       return small(x)
    k=(R-1/R)/2;out=[]
    for t in (F(0),F(1,8),F(1,4),F(1,2),F(3,4),F(1)):
       ss=2*t/(1+t*t);cc=(1-t*t)/(1+t*t)
       m=2*k*cc/(1+k*k*ss*ss)
       h0=2*atan(k*ss)[1]-2*m*atan(t)[0]
       assert h0>=0
       h=F(math.ceil(10**7*h0/pl),10**7)
       out.append((m,h))
       if m:out.append((-m,h+m))
    return tuple(out)
def signed_pair_tangent_args(code,arg):
    (bank,)=arg
    assert 1<=len(bank)<=64 and len(set(map(tuple,bank)))==len(bank)
    adj=direction_rank(code);T=signed_pair_tangent_bank(r0);out=[]
    for i,j,p,sg in bank:
       assert type(i)==type(j)==type(p)==type(sg)==int and 0<=i<28 and 0<=j<28 and i!=j
       assert adj[i]>>j&1 and 0<=p<len(T) and sg in (-1,1)
       m,h=T[p]
       S=diff(56+j,28+j)+times(diff(56+i,28+i))
       out.append(form(times(S,sg),times(diff(j,i),-m),times(one0,-h)))
    return (out,)


@functools.lru_cache(None)
def peak_valley_cases(code):
    adj0=direction_rank(code);B=set()
    for m in range(28):
       for M in range(28):
          if m==M:continue
          for x,y in ((m,M),(M,m)):
             if adj0[y]>>x&1:continue
             adj=list(adj0);adj[x]|=1<<y
             # Re-establish closure after the one new ordering edge.
             for j in range(28):
                if adj[j]>>x&1:adj[j]|=adj[y]
             assert not any(adj[i]>>j&1 and adj[j]>>i&1 for i,j in Cmb(range(28),2))
             R={(0,x,y)}
             for i in range(28):
                if i!=m:R.add((1,m,i))
                if i!=M:R.add((1,i,M))
             lower=[i for i in range(28) if adj[i]>>x&1]
             middle=[i for i in range(28) if (adj[x]>>i&1) and (adj[i]>>y&1)]
             upper=[i for i in range(28) if adj[y]>>i&1]
             def rule(i,j,inner):
               if i==j:return
               # middle arc x->y is increasing iff x is the sample minimum.
               a,b=(i,j) if inner==(x==m) else (j,i)
               R.add((1,a,b))
             for U,inside in ((lower,False),(middle,True),(upper,False)):
                for i in U:
                   for j in U:
                      if i!=j and adj[i]>>j&1:rule(i,j,inside)
             for i in upper:
                for j in lower:rule(i,j,False)
             B.add(tuple(sorted(R)))
    return tuple(sorted(B))
@functools.lru_cache(None)
def peak_valley_bank(code):
   cases=peak_valley_cases(code);M=collections.defaultdict(int)
   for i,R in enumerate(cases):
      for a in R:M[a]|=1<<i
   rows=tuple(sorted(M));return rows,tuple(M[a] for a in rows),(1<<len(cases))-1
def peak_valley_args(code,arg):
   (selected,)=arg
   assert 1<=len(selected)<=18 and len(set(map(tuple,selected)))==len(selected)
   rows,_,_=peak_valley_bank(code);ss=set(map(tuple,selected))
   assert ss<=set(rows) and all(ss.intersection(R) for R in peak_valley_cases(code))
   out=[];pre=[]
   for t,i,j in selected:
      assert type(t)==type(i)==type(j)==int and t in (0,1) and 0<=i<28 and 0<=j<28 and i!=j
      r=form(diff(i,j)) if t==0 else form(diff(56+i,28+i),times(diff(56+j,28+j)))
      out.append(pre+[r]);pre=pre+[tuple(-z for z in r)]
   return tuple(out)


def crossing_angle_ratio_args(code,arg):
   i,z=arg;C=crossing_slope_pairs(code)
   assert type(i)==int and 0<=i<len(C)
   k=F(z);assert k>0
   e,f=C[i]
   def motion(j,off,phase):return diff(off+j,j)+diff(87,phase)
   u,w=motion(e,28,84),motion(f,28,84)
   v,t=motion(e,56,85),motion(f,56,85)
   ans=[]
   # |u_e| >= k|v_e| OR k|v_f| >= |u_f|.
   for A,B in ((u,times(v,k)),(times(t,k),w)):
      for s in (-1,1):ans.append([form(B,times(A,-s)),form(times(B),times(A,-s))])
   return tuple(ans)

# Common-axis exact interval primitive. Source shared with independently replayed tangent bank.
@functools.lru_cache(None)
def axis_support_bank(R):
 def small(x):
  assert 0<=x<=F(1,2)
  a=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(32))
  return a,a+x**65/65
 a,b=small(F(1,5));c,d=small(F(1,239));pl,ph=16*a-4*d,16*b-4*c
 assert F(314159,100000)<pl<ph<F(355,113)
 def atan(t):
  if t>1:
   a,b=atan(1/t);return pl/2-b,ph/2-a
  if t>F(1,2):
   a,b=small((1-t)/(1+t));return pl/4-b,ph/4-a
  return small(t)
 def ang(t):
  a,b=atan(t);return a/ph,b/pl
 out=[(R-1,F(0)),(1/R-1,(1-1/R)/2)]
 for t in map(F,('1/32','1/16','1/8','1/6','1/4','1/3','2/5','1/2','3/5','2/3','3/4','1','5/4','3/2','2','3','4','6','8','16','32')):
  m=R*(1+t*t)/(1+R*R*t*t)-1
  if abs(m)<F(1,50):continue
  h=ang(R*t)[1]-(1+m)*ang(t)[0]
  assert h>=0 and 1+m>0
  h=F(math.ceil(10**7*h),10**7);out.append((m,h))
 return tuple(out)

def axis_motion_forms(e,sg):
 assert type(e)==int and 0<=e<28 and sg in (-1,1)
 x=unit(e);u=diff(28+e,e)+diff(87,84);v=diff(56+e,e)+diff(87,85)
 L=times(x+u,sg);H=times(x+v,sg);a=times(u,-sg);b=times(v,sg)
 low=[];up=[]
 for m,h in axis_support_bank(r0):
  X=L+times(times(one0,h)+times(a),1/m)
  Y=H+times(one0,-F(1,2))+times(b+times(one0,-h),1/m)
  q,p=(Y,X) if m>0 else (X,Y)
  if sg<0:q,p=times(p),times(q)
  low.append(q);up.append(p)
 return low,up,times(v+times(u),sg)

def axis_interval_forms(code,D):
 assert type(D)==list and len(D)>=4 and all(type(v)==int for v in D)
 if D[0]==0:
  assert len(D)==5
  _,e,sg,l,h=D;L,U,Z=axis_motion_forms(e,sg)
  assert 0<=l<len(L) and 0<=h<len(U)
  return L[l],U[h],Z
 if D[0]==2:
  assert len(D)==6
  _,e,sg,side,n,d=D;assert 0<=e<28 and sg in (-1,1) and side in (0,1) and n>d>0
  k=F(n,d);K=k/(k-1);kap=r0/(r0-1)
  x=times(unit(e),sg)
  u=diff(28+e,e)+diff(87,84);v=diff(56+e,e)+diff(87,85)
  a=times(u,-sg);b=times(v,sg)
  if side==0:
   L=x+times(b,kap)+times(one0,-F(1,2));U=x+times(b,K)+times(one0,-F(1,2))
   Z=a+times(b,-k)
  else:
   L=x+times(a,-K);U=x+times(a,-kap);Z=b+times(a,-k)
  if sg<0:L,U=times(U),times(L)
  return L,U,[times(v+times(u),sg),Z]
 assert D[0]==1 and len(D)==4
 _,j,s,off=D;C=crossing_slope_pairs(code)
 assert 0<=j<len(C) and s in (0,1) and off in (0,28,56)
 e,f=C[j];a,b=(f,e) if s else (e,f);adj=direction_rank(code)
 assert not(adj[b]>>a&1)
 def frm(i):
  return unit(i+off)+(diff(87,84) if off==28 else diff(87,85) if off==56 else ())
 L=times(frm(e)+frm(f)+times(one0,-s),F(1,2));U=L+times(one0,F(1,2))
 Z=None if adj[a]>>b&1 else diff(b,a)
 return L,U,Z

def axis_interval_args(code,arg):
 D,K=arg;assert len(D)==len(K) and len(D) in (1,2,3)
 assert len({tuple(q) for q in D})==len(D)
 assert all(type(j)==int and -4<=j<=4 for j in K) and K[0]==0
 A=[];rows=[]
 for d,k in zip(D,K):
  L,U,Z=axis_interval_forms(code,d)
  if type(Z)==list:rows.extend(form(q) for q in Z)
  elif Z is not None:rows.append(form(Z))
  A.append((L+times(one0,k),U+times(one0,k)))
 a,b=A[0]
 if len(D)==1:rows.append(form(a,times(b)))
 elif len(D)==2:
  c,d=A[1]
  rows.extend((form(c,times(b)),form(a,one0,times(d))))
 else:
  c,d=A[1];e,f=A[2]
  rows.extend((form(e,times(b)),form(a,one0,times(d)),form(c,one0,times(f))))
 out=[];pre=[]
 for u in rows:
  out.append(pre+[u]);pre=pre+[tuple(-x for x in u)]
 return tuple(out)


# Exact outward trig and directly coupled scale/directed-axis constraints.
# Rational normalized units: every angle is a rational multiple of pi.
@functools.lru_cache(None)
def direct_pi():
 def small(x):
  assert 0<=x<=F(1,2)
  a=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(32))
  return a,a+x**65/65
 a,b=small(F(1,5));c,d=small(F(1,239));p,q=16*a-4*d,16*b-4*c
 lo=F(3141592653589793,10**15);hi=F(3141592653589794,10**15)
 assert lo<p<q<hi
 return lo,hi
def iadd(a,b):return a[0]+b[0],a[1]+b[1]
def iscale(a,c):return min(a[0]*c,a[1]*c),max(a[0]*c,a[1]*c)
def isub(a,b):return iadd(a,iscale(b,-1))
def imul(a,b):
 v=[p*q for p in a for q in b];return min(v),max(v)
@functools.lru_cache(maxsize=8192)
def direct_sincos(t):
 assert isinstance(t,F) and abs(t)<=2
 p,q=direct_pi();x=(p+q)*t/2;xx=x*x
 # Taylor through sin degree 47 and cos 46, plus Lagrange remainder.
 y=F(0);z=F(0)
 for j in reversed(range(24)):
  y=y*xx+F((-1)**j,math.factorial(2*j+1));z=z*xx+F((-1)**j,math.factorial(2*j))
 y*=x
 e=abs(t)*(q-p)/2
 es=abs(x)**48/math.factorial(48)+e;ec=abs(x)**47/math.factorial(47)+e
 n=10**12
 def rounded(c,e):return max(F(-1),F(math.floor(n*(c-e)),n)),min(F(1),F(math.ceil(n*(c+e)),n))
 return rounded(y,es),rounded(z,ec)
def direct_sin(a,b):
 assert -2<=a<=b<=2
 if -F(1,2)<=a<=b<=F(1,2):
  return direct_sincos(a)[0][0],direct_sincos(b)[0][1]
 c=(a+b)/2;x=direct_sincos(c)[0];er=direct_pi()[1]*(b-a)/2
 return max(F(-1),x[0]-er),min(F(1),x[1]+er)
def direct_cos(a,b):
 assert -2<=a<=b<=2
 c=(a+b)/2;x=direct_sincos(c)[1];er=direct_pi()[1]*(b-a)/2
 return max(F(-1),x[0]-er),min(F(1),x[1]+er)
@functools.lru_cache(maxsize=8192)
def direct_tan(t):
 assert 0<t<F(1,2)
 S,C=direct_sincos(t);assert 0<S[0]<=S[1] and 0<C[0]<=C[1]
 return S[0]/C[1],S[1]/C[0]
def direct_box(B):
 assert type(B)==list and len(B)==4 and all(type(s)==str for s in B)
 a,b,c,d=map(F,B);assert 0<a<b<F(1,2) and 0<c<d<F(1,2) and b+d<F(1,2)
 return a,b,c,d
def direct_scale(B):
 a,b,c,d=direct_box(B)
 p=(direct_tan(a)[0],direct_tan(b)[1]);q=(direct_tan(c)[0],direct_tan(d)[1])
 z=imul(p,q);assert 0<z[0]<=z[1]<1
 K=(p[0]/q[1],p[1]/q[0]);g=lambda x:x+1/x
 m=F(2) if K[0]<=1<=K[1] else min(map(g,K))
 M=max(map(g,K))
 return (m+2*z[0])/(1-z[0]),(M+2*z[1])/(1-z[1])
def direct_row(B,sg):
 a,b,c,d=direct_box(B);assert sg in (-1,1)
 X=iscale(imul(direct_sin(a,b),direct_sin(c,d)),-2*sg)
 Y=direct_sin(a-d,b-c)
 return X,Y
def direct_axis(B,E,sg,tg,G):
 assert type(G)==list and len(G)==2 and all(type(s)==str for s in G)
 l,h=map(F,G);assert -1<=l<h<=1
 x,y=direct_row(B,sg);u,v=direct_row(E,tg)
 D=isub(imul(x,v),imul(y,u));P=iadd(imul(x,u),imul(y,v))
 S=direct_sin(2*l,2*h);C=direct_cos(2*l,2*h)
 return iadd(imul(C,D),imul(S,P)),isub(imul(C,P),imul(S,D))
def direct_metric_args(kind,arg):
 if kind=='direct_metric_scale_bound':
  e,sg,B=arg;assert type(e)==type(sg)==int and 0<=e<28 and sg in (-1,1)
  V=direct_scale(B);assert V[0]>r0+1/r0
  pairs=[(e,sg,B)];R=[]
 else:
  assert kind in ('direct_metric_scale_gap','direct_metric_axis_gap')
  e,f,sg,tg,B,E,*G=arg;assert all(type(i)==int for i in (e,f,sg,tg))
  assert 0<=e<28 and 0<=f<28 and e!=f and sg in (-1,1) and tg in (-1,1)
  pairs=[(e,sg,B),(f,tg,E)];R=[]
  if kind=='direct_metric_scale_gap':
   assert not G
   P,Q=direct_scale(B),direct_scale(E)
   assert P[1]<Q[0] or Q[1]<P[0]
  else:
   assert len(G)==1
   D,P=direct_axis(B,E,sg,tg,G[0]);assert D[0]>0 or D[1]<0 or P[1]<=0
   l,h=map(F,G[0]);R=[form(diff(f,e),times(one0,-l)),form(times(diff(f,e)),times(one0,h))]
 rows=[]
 for e,sg,B in pairs:
  a,b,c,d=direct_box(B)
  u=diff(28+e,e)+diff(87,84);v=diff(56+e,e)+diff(87,85)
  X=times(u,-sg);Y=times(v,sg)
  rows.extend([form(X,times(one0,-a)),form(times(X),times(one0,b)),form(Y,times(one0,-c)),form(times(Y),times(one0,d))])
 rows+=R;out=[];pre=[]
 for u in rows:
  out.append(pre+[u]);pre=pre+[tuple(-x for x in u)]
 return tuple(out)


# A shared lower scale from one direction forces a lower motion secant in another.
@functools.lru_cache(None)
def scale_lower_segments(k):
 assert k>1
 def small(x):
  assert 0<=x<=F(1,2)
  a=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(32))
  return a,a+x**65/65
 p,q=direct_pi()
 def atan(t):
  if t>1:
   a,b=atan(1/t);return p/2-b,q/2-a
  if t>F(1,2):
   a,b=small((1-t)/(1+t));return p/4-b,q/4-a
  return small(t)
 def ang(t):
  a,b=atan(t);return a/q,b/p
 T=list(map(F,['1','5/4','3/2','2','3','4','6','8','12','20','40','100']))
 B=[((F(0),F(0)),(F(0),F(0)))]
 for t in reversed(T):
  a,b=ang((k-1)*t/(k+t*t)),ang((k-1)*t/(1+k*t*t))
  S=iadd(a,b);D=(F(0),F(0)) if t==1 else isub(a,b)
  assert S[0]>0 and D[0]>=0
  B.append((S,D))
 out=[]
 for (s0,d0),(s1,d1) in zip(B,B[1:]):
  assert s0[1]<s1[0]
  m=((d1[0]+d1[1])/2-(d0[0]+d0[1])/2)/((s1[0]+s1[1])/2-(s0[0]+s0[1])/2)
  m=F(round(m*10**6),10**6)
  h=min(d0[0]-max(m*s0[0],m*s0[1]),d1[0]-max(m*s1[0],m*s1[1]))
  h=F(math.floor(h*10**7),10**7)
  lo=F(math.ceil(10**7*s0[1]),10**7);hi=F(math.floor(10**7*s1[0]),10**7)
  if lo<hi:out.append((lo,hi,m,h))
 for s,d in B[1:-1]:
  m=F(math.floor(d[0]/s[1]*10**6),10**6)
  hi=F(math.floor(10**7*s[0]),10**7)
  if hi>0:out.append((F(0),hi,m,F(0)))
 return tuple(out)
def common_scale_args(arg):
 e,f,sg,tg,k0,W,J=arg;k=F(k0)
 assert all(type(i)==int for i in (e,f,sg,tg,J)) and 0<=e<28 and 0<=f<28 and e!=f
 assert sg in (-1,1) and tg in (-1,1) and 1<k<=r0
 U=motion_convex_tangents(k);V=scale_lower_segments(k)
 assert 0<=J<len(V)
 def uv(i):
  return diff(28+i,i)+diff(87,84), diff(56+i,i)+diff(87,85)
 u,v=uv(e);x,y=uv(f)
 S=times(v+times(u),sg);D=u+v
 T=times(y+times(x),tg);E=x+y
 l,h,m,b=V[J]
 assert 0<=l<h
 if W==['sum']:
  R=[form(S,times(one0,-U[1]))]
 elif W[0]=='ratio':
  assert len(W)==2 and W[1] in (0,1)
  a,b0=times(u,-sg),times(v,sg)
  if W[1]:a,b0=b0,a
  R=[form(S),form(a,times(b0,-k))]
 else:
  assert W[0]=='tangent' and len(W)==3
  _,i,s=W;assert type(i)==type(s)==int and 0<=i<len(U[0]) and s in (-1,1)
  mm,hh=U[0][i]
  R=[form(S),form(times(D,s),times(S,-mm),times(one0,-hh))]
 R.extend([form(T,times(one0,-l)),form(times(T),times(one0,h)),form(times(T,m),times(one0,b),E),form(times(T,m),times(one0,b),times(E))])
 out=[];pre=[]
 for q in R:out.append(pre+[q]);pre=pre+[tuple(-x for x in q)]
 return tuple(out)

# Sine-product equality contradicted by weak supermajorization of acute forms.
def sine_majorize_args(code,arg):
 off,C,PN,SN,PD,SD=arg
 assert type(off)==int and off in (0,28,56)
 k=len(C);assert 3<=k<=8 and len(set(C))==k and all(type(j)==int and 0<=j<28 for j in C)
 assert all(type(P)==list and len(P)==k and all(type(j)==int for j in P) and sorted(P)==list(range(k)) for P in (PN,PD))
 assert all(type(S)==list and len(S)==k and all(type(j)==int and j in (0,1) for j in S) for S in (SN,SD))
 sig={t:1 if (code>>tn[t])&1 else -1 for t in tris};rank={}
 for t in tris:
  a,b,d=t;names=[label(a,b),label(a,d),label(b,d)][::sig[t]]
  for i,j in Cmb(names,2):rank[i,j]=1;rank[j,i]=0
 def ins(a,b,j):
  i,l=label(a,j),label(b,j)
  if rank[l,i]:i,l=l,i
  return one0+diff(off+i,off+l) if a<j<b else diff(off+l,off+i)
 N=[];D=[]
 for e,f in zip(C,C[1:]+C[:1]):
  a,b=edges[e],edges[f];assert len(set(a)&set(b))==1
  tr=set(a)|set(b);assert len(tr)==3
  N.append(ins(*b,next(iter(tr-set(b)))))
  D.append(ins(*a,next(iter(tr-set(a)))))
 A=[one0+times(N[i]) if SN[i] else N[i] for i in PN]
 B=[one0+times(D[i]) if SD[i] else D[i] for i in PD]
 rows=[]
 def add(q):
  r=form(q)
  if any(r):rows.append(r);return 1
  return 0
 for q in A:add(times(one0,F(1,2))+times(q))
 for p,q in zip(A,A[1:]):add(q+times(p))
 U=();V=();strict=0
 for p,q in zip(A,B):
  U+=p;V+=q;strict+=add(U+times(V))
 assert strict>=1
 out=[];pre=[]
 for q in rows:
  out.append(pre+[q]);pre=pre+[tuple(-x for x in q)]
 return tuple(out)



# Reciprocal-angle pair cotangent identity: G11 only uses prior exact G10.5.
L=F(32403,10000);U=F(33167,10000)
assert L*L<F(21,2)<F(11)<U*U
TRACE=(L+1/L,U+1/U)
@functools.lru_cache(maxsize=8192)
def cot_endpoint(t):
 assert isinstance(t,F) and 0<t<1
 S,C=direct_sincos(t)
 assert S[0]>0
 return imul(C,(1/S[1],1/S[0]))
def cot_box(a,b):
 assert 0<a<b<1
 return cot_endpoint(b)[0],cot_endpoint(a)[1]
def cot_residual(B):
 assert len(B)==6
 a,b,c,d,e,f=map(F,B)
 return isub(iadd(cot_box(c,d),cot_box(e,f)),imul(TRACE,cot_box(a,b)))
def cot_excluded(B):
 lo,hi=cot_residual(B)
 return lo>0 or hi<0


@functools.lru_cache(maxsize=None)
def atan_box(x):
 assert x>=0
 p,h=direct_pi()
 if x>1:
  a,b=atan_box(1/x);return p/2-b,h/2-a
 if x>F(1,2):
  a,b=atan_box((1-x)/(1+x));return p/4-b,h/4-a
 a=sum((-1)**k*x**(2*k+1)/(2*k+1) for k in range(32))
 return a,a+x**65/65
@functools.lru_cache(None)
def sum_tangent_bank(q):
 p,_=direct_pi();B=[(q,F(0))]
 for t in map(F,['1/32','1/16','1/8','1/4','1/2','3/4','1','3/2','2','4','8','16','32']):
  m=q*(1+t*t)/(1+q*q*t*t)
  h=2*(atan_box(q*t)[1]-m*atan_box(t)[0])/p
  assert h>=0
  b=F(math.ceil(10**8*h),10**8)
  B.append((m,b))
 B.append((1/q,1-1/q))
 return tuple(B)

def pair_cot_args(code,arg):
 e,f,B=arg
 assert type(e)==type(f)==int and 0<=e<28 and 0<=f<28 and e!=f
 assert direction_rank(code)[e]>>f&1
 assert G0==F(11) and L*L<F(21,2)<G0<U*U
 assert type(B)==list and len(B)==6 and all(type(t)==str for t in B)
 assert cot_excluded(B)
 V=list(map(F,B));rows=[]
 for j,off in enumerate((0,28,56)):
  a,b=V[2*j:2*j+2];d=diff(off+f,off+e)
  rows.extend([form(d,times(one0,-a)),form(times(d),times(one0,b))])
 out=[];pre=[]
 for u in rows:
  out.append(pre+[u]);pre=pre+[tuple(-z for z in u)]
 return tuple(out)
def pair_sum_args(code,arg):
 e,f,sg,j,which=arg
 assert all(type(x)==int for x in arg)
 assert 0<=e<28 and 0<=f<28 and e!=f and direction_rank(code)[e]>>f&1
 assert sg in (0,1) and which in (0,1)
 bank=sum_tangent_bank(q0);assert 0<=j<len(bank);m,h=bank[j]
 A=times(diff(f,e),2);B=diff(28+f,28+e)+diff(56+f,56+e)
 side=form(one0,times(A)) if sg==0 else form(A,times(one0))
 if sg:A=times(one0,2)+times(A);B=times(one0,2)+times(B)
 if which:A,B=B,A
 row=form(B,times(A,-m),times(one0,-h))
 return ([side],[tuple(-z for z in side),row])



@functools.lru_cache(None)
def sum_global_bank(q):
 assert q>1
 B=[(m,h) for m,h in sum_tangent_bank(q) if m>=1]
 n=10**12;u=F(math.isqrt((n*n*q)//1)+1,n)
 assert u*u>q and u>1
 p,_=direct_pi()
 h=F(math.ceil(10**8*2*(atan_box(u)[1]-atan_box(1/u)[0])/p),10**8)
 B.append((F(1),h))
 return tuple(B)

def pair_sum_global_args(code,arg):
 (bank,)=arg
 assert type(bank)==list and 1<=len(bank)<=64 and len(set(map(tuple,bank)))==len(bank)
 M=sum_global_bank(q0);adj=direction_rank(code);out=[]
 for e,f,j,mode in bank:
  assert all(type(x)==int for x in (e,f,j,mode))
  assert 0<=e<28 and 0<=f<28 and e!=f and adj[e]>>f&1 and 0<=j<len(M) and 0<=mode<4
  m,h=M[j];assert m>=1
  A=times(diff(f,e),2);B=diff(28+f,28+e)+diff(56+f,56+e)
  if mode>=2:A=times(one0,2)+times(A);B=times(one0,2)+times(B)
  if mode%2:A,B=B,A
  out.append(form(B,times(A,-m),times(one0,-h)))
 return (out,)


def suffixmaker(rr,code):
 B={z['path']:z['branch'] for z in rr if z['kind']=='branch'}
 comps=mkcomp(code)
 sig={t:1 if (code>>tn[t])&1 else -1 for t in tris};rank={}
 for t in tris:
   a,b,d=t;names=[label(a,b),label(a,d),label(b,d)][::sig[t]]
   for i,j in Cmb(names,2):rank[i,j]=1;rank[j,i]=0
 def ins(a,b,j,off):
   i,l=label(a,j),label(b,j)
   if rank[l,i]:i,l=l,i
   return one0+diff(off+i,off+l) if a<j<b else diff(off+l,off+i)
 @functools.lru_cache(None)
 def children(path):
   kind,*arg=B[path]
   if kind=='reciprocal_pair_sum_global':return pair_sum_global_args(code,arg)
   if kind=='reciprocal_pair_cot_box':return pair_cot_args(code,arg)
   if kind=='reciprocal_pair_sum_tangent':return pair_sum_args(code,arg)
   if kind=='sine_majorize_prefix':return sine_majorize_args(code,arg)
   if kind=='common_scale_lower_gap':return common_scale_args(arg)
   if kind in ('direct_metric_scale_bound','direct_metric_scale_gap','direct_metric_axis_gap'):return direct_metric_args(kind,arg)
   if kind=='axis_intervals_disjoint':return axis_interval_args(code,arg)
   if kind=='crossing_angle_ratio':return crossing_angle_ratio_args(code,arg)
   if kind=='peak_valley_cover':return peak_valley_args(code,arg)
   if kind=='signed_pair_tangent':return signed_pair_tangent_args(code,arg)
   if kind=='sinusoid_four':return sinusoid_four_args(code,arg)
   if kind=='motion_convex_hull_all':return motion_convex_hull_args(arg)
   if kind=='common_motion_radial':return common_motion_radial_args(arg)
   if kind=='reciprocal_motion_convex':return reciprocal_motion_convex_args(arg)
   if kind=='reciprocal_motion_ratio':return reciprocal_motion_ratio_args(arg)
   if kind=='crossing_motion_compare':return crossing_motion_args(code,arg)
   if kind=='opposite_motion':return opposite_motion_args(arg)
   if kind=='axis_semicircle_triple':return axis_triple_args(code,arg)
   if kind=='projective_sine_prefix':return projective_args(code,arg)
   if kind=='direction_order':
      i,j=arg;assert 0<=i<j<28
      rr=[form(diff(off+i,off+j)) for off in (0,28,56)]
      return (rr,[tuple(-v for v in r) for r in rr])
   if kind in ('cycle','cycle_prefix'):
      off,C=arg;out=[];pre=[]
      for idx,sg in C:
         _,_,r=comps[off][idx]
         u=form(r if sg==1 else times(r));out.append(pre+[u])
         if kind=='cycle_prefix':pre=pre+[tuple(-z for z in u)]
      return tuple(out)
   assert kind in ('sine_cycle_prefix','sine_cycle_prefix_tight'),kind
   off,C,P,S=arg;N=[];D=[];rr0=[]
   for e,f in zip(C,C[1:]+C[:1]):
      a,b=edges[e],edges[f];tr=set(a)|set(b);assert len(tr)==3
      N.append(ins(*b,next(iter(tr-set(b))),off));D.append(ins(*a,next(iter(tr-set(a))),off))
   for i in range(len(C)):
      a=N[i];b=D[P[i]]
      if S[i]:b=one0+times(b)
      rr0.append(form(a,times(b)))
      if kind!='sine_cycle_prefix_tight' or P[i]!=i or S[i]:rr0.append(form(one0,times(a),times(b)))
   out=[];pre=[]
   for u in rr0:out.append(pre+[u]);pre=pre+[tuple(-z for z in u)]
   return tuple(out)
 def suf(path):
    q=path.split('.');assert q[0]=='root';p='root';out=[]
    for i in q[1:]:out.extend(children(p)[int(i)]);p+='.'+i
    return out
 return suf

def solve_support(rows,inds,boxmap,targetcoord=87):
  uniq=sorted(set(inds)|set(boxmap.values()))
  A=np.asarray([rows[i] for i in uniq],dtype=float);sc=np.max(np.abs(A),axis=1);sc[sc==0]=1
  b=np.zeros(88);b[targetcoord]=1
  res=linprog(np.ones(len(uniq)),A_ub=-sparse.csr_matrix((A/sc[:,None]).T),b_ub=-b,bounds=(0,None),method='highs',options={'primal_feasibility_tolerance':1e-9,'dual_feasibility_tolerance':1e-9})
  if not res.success:return None
  w={}
  for k,v in enumerate(res.x):
     if v>1e-13:
        w[uniq[k]]=F(float(v)).limit_denominator(10**12)/int(sc[k])
  return w
def certfix(rows,w,boxmap,boxbounds):
  z=collections.defaultdict(F)
  for i,q in w.items():
     assert q>0
     for j,v in enumerate(rows[i]):
        if v:z[j]+=q*v
  for j in range(87):
     if z[j]<0:
        a=-z[j];bi=boxmap[j];w[bi]=w.get(bi,F(0))+a;z[87]-=a*boxbounds[j];z[j]=0
  if z[87]<=0 and not (z[87]==0 and z[86]>0):return None
  den=math.lcm(*(a.denominator for a in w.values()))
  ww={i:int(a*den) for i,a in w.items() if a}
  g=math.gcd(*ww.values());ww={i:a//g for i,a in ww.items()}
  t=[0]*88
  for i,a in ww.items():
     for j,v in enumerate(rows[i]):
        if v:t[j]+=v*a
  assert min(t)>=0 and (t[87]>0 or t[86]>0)
  return {"weights":[[i,str(a)] for i,a in sorted(ww.items())],"coord":87 if t[87]>0 else 86,"den":"1","target":[[i,str(a)] for i,a in enumerate(t) if a]}


import lzma,base64,os
cl,*counts=map(int,sys.stdin.readline().split());make_constants('11')
w,e,b=AT[cl][1][0]
_,base,arcs=next(charts(w,e,b));print('base',len(base),flush=True)
partial=json.loads('null')
rr=[]
for n in counts:
 parts=[sys.stdin.readline().strip() for _ in range(n)]
 rr.extend(json.loads(x) for x in lzma.decompress(base64.b64decode(''.join(parts))).splitlines())
suf=suffixmaker(rr,w)
ss=[]
boxbounds={j:2 if j in (84,85) else 1 for j in range(87)};boxmap={}
for j in range(87):
 boxmap[j]=len(base);r=[0]*88;r[j]=1;r[87]=-boxbounds[j];base.append(tuple(r))
# sparse chart LP row normalization
def matrix(rows):
 ii=[];jj=[];vv=[]
 for i,r in enumerate(rows):
   m=max(abs(a) for a in r)
   if m==0:continue
   for j,v in enumerate(r):
     if v:ii.append(i);jj.append(j);vv.append(v/m)
 return sparse.csr_matrix((vv,(ii,jj)),shape=(len(rows),88))
B=matrix(base);S=matrix(ss);H=sparse.vstack([B,S],format='csr')
def primal(H):
 c=np.zeros(87);c[-1]=-1
 res=linprog(c,A_ub=H[:,:87],b_ub=-H[:,87].toarray().ravel(),bounds=[(0,boxbounds[j]) for j in range(87)],method='highs',options={'primal_feasibility_tolerance':1e-9,'dual_feasibility_tolerance':1e-9})
 return res

# Every new branch is the published exact sine-cycle branch; optimization only chooses it.
from itertools import permutations
rank={}
sig={t:1 if (w>>tn[t])&1 else -1 for t in tris}
for t in tris:
 a,b,d=t;names=[label(a,b),label(a,d),label(b,d)][::sig[t]]
 for i,j in Cmb(names,2):rank[i,j]=1;rank[j,i]=0
def ins(a,b,j,off):
 i,l=label(a,j),label(b,j)
 if rank[l,i]:i,l=l,i
 return one0+diff(off+i,off+l) if a<j<b else diff(off+l,off+i)
A=[(e,j) for e,(a,b) in enumerate(edges) for j in inds if j not in (a,b)]
AI={a:i for i,a in enumerate(A)}
arows=np.asarray([tuple(sum(c for k,c in ins(*edges[e],j,0) if k==i) for i in range(88)) for e,j in A],dtype=float)
adj={e:[] for e in range(28)};ND={}
for e,f in Cmb(range(28),2):
 a,b=edges[e],edges[f];tr=set(a)|set(b)
 if len(tr)!=3:continue
 adj[e].append(f);adj[f].append(e)
 ND[e,f]=(AI[f,next(iter(tr-set(b)))],AI[e,next(iter(tr-set(a)))])
 ND[f,e]=ND[e,f][::-1]
cycles={}
for k in (3,4,5):
 cc=[]
 def visit(C):
   s=C[0];e=C[-1]
   if len(C)==k:
    if s in adj[e]:cc.append(tuple(C))
    return
   for f in adj[e]:
    if f>s and f not in C:visit(C+[f])
 for e in range(28):visit([e])
 cs=np.array(cc,dtype=np.int16)
 nn=np.array([[ND[e,f][0] for e,f in zip(C,C[1:]+C[:1])] for C in cc],dtype=np.int16)
 dd=np.array([[ND[e,f][1] for e,f in zip(C,C[1:]+C[:1])] for C in cc],dtype=np.int16)
 cycles[k]=(cs,nn,dd)
 print('cycles',k,len(cs),flush=True)

pairs0=list(Cmb(range(28),2));adj0=direction_rank(w)
okpairs={ij for ij in pairs0 if (adj0[ij[0]]>>ij[1]&1) or (adj0[ij[1]]>>ij[0]&1)}
PAIR=[];PROJ=[]
for Q in Cmb(range(28),4):
 a,b,c,d=Q;pp=[((a,b),(c,d)),((a,c),(b,d)),((a,d),(b,c))]
 for p,q in Cmb(range(3),2):
  if all(ij in okpairs for ij in pp[p]+pp[q]):
   PAIR.append(projective_factor_pairs(w,Q,p,q));PROJ.append((Q,p,q))
J0=np.asarray(PAIR,dtype=np.int16)
print('projective candidates',len(PROJ),flush=True)
def choose_proj(x,best):
 if not len(PROJ):return best
 raw=[x[o+J0[:,:,1]]-x[o+J0[:,:,0]] for o in (0,28,56)]
 for a,b in Cmb(range(3),2):
  F0=np.concatenate((raw[a][:,:2],raw[b][:,2:]),axis=1)
  F1=np.concatenate((raw[a][:,2:],raw[b][:,:2]),axis=1)
  for s in (0,1):
   L,R= (F0,F1) if not s else (F1,F0)
   LN=np.minimum(L,1-L);RN=np.minimum(R,1-R)
   pl=np.argsort(LN,axis=1);pr=np.argsort(RN,axis=1)
   gap=np.min(np.take_along_axis(LN,pl,axis=1)-np.take_along_axis(RN,pr,axis=1),axis=1)
   j=int(np.argmax(gap));score=float(gap[j]/8**.7)
   if gap[j]<=1e-8 or (best is not None and score<=best[0]):continue
   Q,p,q=PROJ[j];P=[-1]*4;S=[-1]*4
   if s:p,q=q,p
   for i,k in zip(pl[j],pr[j]):
    P[i]=int(k);S[i]=int(R[j,k]>.5)
   best=(score,['projective_sine_prefix',28*a,28*b,list(Q),p,q,P,S],float(gap[j]))
 return best

CROSS=np.asarray(crossing_slope_pairs(w),dtype=np.int16)
CT=np.asarray(list(Cmb(range(len(CROSS)),3)),dtype=np.int16)
unknown=np.asarray([not ((adj0[e]>>f&1) or (adj0[f]>>e&1)) for e,f in crossing_slope_pairs(w)])
def choose_axis(x,best):
 for off in (0,28,56):
   delta=x[off+CROSS[:,0]]-x[off+CROSS[:,1]]
   s=delta>0;st=(x[off+CROSS[:,0]]+x[off+CROSS[:,1]]-s)/2
   lifts=-np.floor(st);start=st+lifts
   Y=start[CT];order=np.argsort(Y,axis=1);I=np.take_along_axis(CT,order,axis=1);Y=np.take_along_axis(Y,order,axis=1)
   gaps=np.column_stack((Y[:,1]-Y[:,0],Y[:,2]-Y[:,1],Y[:,0]+1-Y[:,2]))
   val=np.min(np.minimum(gaps,.5-gaps),axis=1)
   ordergap=np.where(unknown[I],np.abs(delta[I]),np.inf)
   val=np.minimum(val,np.min(ordergap,axis=1))
   score=val/(6+np.sum(unknown[I],axis=1))**.7
   j=int(np.argmax(score))
   if val[j]<=1e-8 or (best is not None and score[j]<=best[0]):continue
   ids=list(map(int,I[j]));S=list(map(int,s[ids]));K=list(map(int,lifts[ids]))
   branch=['axis_semicircle_triple',off,ids,S,K]
   # Ensure this is actually an excluded LP point in the literal exact rows.
   C0=axis_triple_args(w,branch[1:])
   if not all(sum(float(a)*b for a,b in zip(row[-1],x))>1e-10 for row in C0):continue
   best=float(score[j]),branch,float(val[j])
 return best

def choose_motion(x,best):
   u=x[28:56]-x[:28]+1-x[84]
   v=x[56:84]-x[:28]+1-x[85]
   bank,H=motion_convex_tangents(r0);S=-u+v;D=-u-v;vv=[]
   for k in (1,-1):
      row=[k*u,-k*v,k*S-float(H)]
      for m,b in bank:
         M=float(m);B=float(b)
         row.append((np.abs(D)-M*k*S-B)/(1+abs(M)))
      vv.append(np.max(np.asarray(row),axis=0))
   val=np.minimum(*vv)
   i=int(np.argmax(val));g=float(val[i]);score=g/2**.7
   if g>1e-8 and (best is None or score>best[0]):
      best=score,['reciprocal_motion_convex',i],g
   au,av=np.abs(u),np.abs(v)
   gap=np.minimum(au[CROSS[:,1]]-au[CROSS[:,0]],av[CROSS[:,0]]-av[CROSS[:,1]])
   i=int(np.argmax(gap));g=float(gap[i]);score=g/4**.7

   if g>1e-8 and (best is None or score>best[0]):
      best=score,['crossing_motion_compare',i],g
   ae,af=au[CROSS[:,0]],au[CROSS[:,1]]
   be,bf=av[CROSS[:,0]],av[CROSS[:,1]]
   K=np.rint(10000*np.clip((ae+af)/np.maximum(be+bf,1e-18),1/float(r0),float(r0)))/10000
   G=np.minimum(K*be-ae,af-K*bf)
   score=G/(np.maximum(K,1)*4**.7)
   i=int(np.argmax(score));g=float(G[i]);ss=float(score[i])
   if g>1e-8 and (best is None or ss>best[0]):
      best=ss,['crossing_angle_ratio',i,str(F(int(round(K[i]*10000)),10000))],g
   s=np.abs(v-u);d=np.abs(u+v);R=d/np.maximum(s,1e-18)
   # For equal-pair ratios, bisect only strict inconsistencies using rational k.
   K=np.rint(10000*np.clip((R[:,None]+R[None,:])/2,1/10000,9999/10000))/10000
   M=np.minimum(s[:,None]-s[None,:],np.minimum(d[:,None]-K*s[:,None],K*s[None,:]-d[None,:]))
   e,f=np.unravel_index(np.argmax(M),M.shape);g=float(M[e,f]);score=g/6**.7
   if g>1e-8 and (best is None or score>best[0]):
      kk=F(int(round(K[e,f]*10000)),10000)
      best=score,['common_motion_radial',int(e),int(f),str(kk)],g
   return best

SQ=[]
for Q in Cmb(range(28),4):
 if all((adj0[a]>>b&1) or (adj0[b]>>a&1) for a,b in Cmb(Q,2)):
   WQ=tuple(sorted(Q,key=lambda e:sum(adj0[f]>>e&1 for f in Q)))
   assert all(adj0[a]>>b&1 for a,b in zip(WQ,WQ[1:]))
   SQ.append(WQ)
SQ=np.array(SQ,dtype=np.int16)
print('sinusoid four ordered candidates',len(SQ),flush=True)
def choose_sinusoid(x,best):
 if not len(SQ):return best
 S=x[56:84]-x[28:56];Y=S[SQ]
 for sg in (0,1):
   high=Y[:,sg::2];low=Y[:,1-sg::2]
   gap=np.min(high,axis=1)-np.max(low,axis=1)
   j=int(np.argmax(gap));g=float(gap[j]);score=g/4**.7
   if g>1e-8 and (best is None or score>best[0]):
      best=(score,['sinusoid_four',list(map(int,SQ[j])),sg],g)
 return best

PAIR0=np.asarray([(i,j) for i in range(28) for j in range(28) if i!=j and adj0[i]>>j&1],dtype=np.int16)
TB=signed_pair_tangent_bank(r0)
TM=np.array([float(m) for m,h in TB]);TH=np.array([float(h) for m,h in TB])
def choose_pair_tangent(x):
   D=x[PAIR0[:,1]]-x[PAIR0[:,0]];Y=x[56:84]-x[28:56]
   S=Y[PAIR0[:,1]]-Y[PAIR0[:,0]]
   violation=np.abs(S)[:,None]-D[:,None]*TM[None,:]-TH[None,:]
   ids=np.argwhere(violation>2e-7)
   if not len(ids):return None
   vl=violation[ids[:,0],ids[:,1]]/(1+np.abs(TM[ids[:,1]]))
   top=np.argsort(vl)[-64:]
   B=[]
   for k in top:
      j,p=map(int,ids[k]);i,l=map(int,PAIR0[j]);B.append([i,l,p,1 if S[j]>0 else -1])
   return float(max(vl)),['signed_pair_tangent',B],float(max(vl))

PV,PM,PF=peak_valley_bank(w);PA=np.asarray(PV,dtype=np.int16)
print('peak-valley cover cases',len(peak_valley_cases(w)),'rows',len(PV),flush=True)
def choose_peak(x,best):
   a=x[:28];b=x[56:84]-x[28:56]
   v0=a[PA[:,1]]-a[PA[:,2]];v1=b[PA[:,1]]-b[PA[:,2]]
   v=np.where(PA[:,0]==0,v0,v1)
   ids=[int(i) for i in np.nonzero(v>1e-8)[0]]
   cover=0
   for j in ids:cover|=PM[j]
   if cover!=PF:return best
   todo=PF;chosen=[]
   while todo:
      j=max(ids,key=lambda i:((PM[i]&todo).bit_count()*min(float(v[i]),.1)**.4,float(v[i]),-i))
      assert PM[j]&todo;chosen.append(j);todo&=~PM[j]
      if len(chosen)>18:return best
   for j in tuple(chosen):
      cover=0
      for i in chosen:
         if i!=j:cover|=PM[i]
      if cover==PF:chosen.remove(j)
   g=min(float(v[i]) for i in chosen);score=g/len(chosen)**.7
   if best is None or score>best[0]:return score,['peak_valley_cover',[list(PV[i]) for i in chosen]],g
   return best
# Floating candidate search for well-separated simultaneous axis intervals.
AXT=axis_support_bank(r0);AXM=np.asarray([float(m) for m,h in AXT]);AXH=np.asarray([float(h) for m,h in AXT])
def choose_axis_interval(x):
 u=x[28:56]-x[:28]+1-x[84];v=x[56:84]-x[:28]+1-x[85];S=v-u
 sg=np.where(S>0,1,-1);a=-sg*u;b=sg*v
 L=sg*(x[:28]+u);H=sg*(x[:28]+v)
 X=L[:,None]+(AXH[None,:]-a[:,None])/AXM[None,:]
 Y=H[:,None]-.5+(b[:,None]-AXH[None,:])/AXM[None,:]
 ll=np.where(AXM[None,:]>0,Y,X);hh=np.where(AXM[None,:]>0,X,Y)
 LOW=np.where(sg[:,None]>0,ll,-hh);HIGH=np.where(sg[:,None]>0,hh,-ll)
 LI=np.argmax(LOW,axis=1);HI=np.argmin(HIGH,axis=1)
 ls=LOW[np.arange(28),LI];hs=HIGH[np.arange(28),HI]
 D=[];V=[]
 for i in range(28):
  if abs(S[i])<=1e-8:continue
  D.append([0,i,int(sg[i]),int(LI[i]),int(HI[i])]);V.append((float(ls[i]),float(hs[i]),float(abs(S[i]))))
 # Ratio-backed near-axis windows supplement the concave tangent bank.
 kap=float(r0/(r0-1))
 for i in range(28):
  if abs(S[i])<=1e-8:continue
  aa=float(-sg[i]*u[i]);bb=float(sg[i]*v[i]);xx=float(sg[i]*x[i])
  if min(aa,bb)<=1e-10:continue
  side=int(bb>aa);big,sm=(bb,aa) if side else (aa,bb)
  if big<=sm:continue
  k=F(max(10001,int(10000*(1+.75*(big/sm-1)))),10000)
  k=min(k,F(16))
  if not k>1:continue
  q=float(k);sl=big-q*sm
  if sl<=1e-7:continue
  K=float(k/(k-1))
  if side==0:l,h=xx+kap*bb-.5,xx+K*bb-.5
  else:l,h=xx-K*aa,xx-kap*aa
  if sg[i]<0:l,h=-h,-l
  if h-l>.5:continue
  if l<=ls[i]+1e-8 and h>=hs[i]-1e-8:continue
  D.append([2,i,int(sg[i]),side,k.numerator,k.denominator]);V.append((l,h,min(abs(float(S[i])),sl)))
 for i,(e,f) in enumerate(CROSS):
  o=x[e]-x[f];s=int(o>0)
  a,b=(int(f),int(e)) if s else (int(e),int(f))
  if adj0[b]>>a&1:continue
  gap=1. if adj0[a]>>b&1 else abs(float(o))
  if gap<=1e-8:continue
  for off in (0,28,56):
   d=1-x[84] if off==28 else 1-x[85] if off==56 else 0
   l=float((x[off+e]+x[off+f]-s)/2+d)
   D.append([1,i,s,off]);V.append((l,l+.5,gap))
 if not V:return None
 V=np.asarray(V);A,B,sign=V.T
 best=None
 def offer(I,K,g):
  nonlocal best
  g=min(float(g),*(float(sign[i]) for i in I))
  if g<=1e-7:return
  if len({tuple(D[i]) for i in I})<len(I):return
  if any(not -4<=k<=4 for k in K):return
  # exact generator validates all forms. A preview checks actual children.
  payload=['axis_intervals_disjoint',[D[i] for i in I],list(map(int,K))]
  C0=axis_interval_args(w,payload[1:]);q=g/len(C0)**.7
  if best is None or q>best[0]:
   if not all(sum(float(a)*b for a,b in zip(rr[-1],x))>1e-10 for rr in C0):return
   best=q,payload,g
 for i in range(len(D)):
  offer([i],[0],A[i]-B[i])
 # Complete short-anchor arc consistency scan, with robust floating proposals
 # rechecked by exact linear branch generation and literal child proofs.
 for a in np.argsort(B-A)[:min(4,len(D))]:
  a=int(a)
  if B[a]-A[a]>=.5-1e-9 or B[a]<A[a]:continue
  K0=np.ceil(A[a]-B-1e-10).astype(int);K1=np.floor(B[a]-A+1e-10).astype(int)
  bad=np.nonzero(K0>K1)[0]
  if len(bad):
   for j in bad:
    j=int(j);k=int(K1[j])+1
    offer([a,j],[0,k],min(A[j]+k-B[a],A[a]+1-B[j]-k))
   continue
  if np.any(K0!=K1):continue
  U=np.minimum(B[a],B+K0);L=np.maximum(A[a],A+K0)
  j=int(np.argmin(U));k=int(np.argmax(L))
  if L[k]>U[j]+1e-9 and j!=k and j!=a and k!=a:
   offer([j,a,k],[0,int(K0[a]-K0[j]),int(K0[k]-K0[j])],min(A[k]+K0[k]-B[j]-K0[j],A[j]+K0[j]+1-B[a]-K0[a],A[a]+K0[a]+1-B[k]-K0[k]))

 K=np.floor(B[:,None]-A[None,:]+1e-10)+1
 G=np.minimum(A[None,:]+K-B[:,None],A[:,None]+1-B[None,:]-K)
 G=np.minimum(G,np.minimum(sign[:,None],sign[None,:]))
 for k in np.argsort(G.ravel())[-6:]:
  i,j=np.unravel_index(k,G.shape)
  if i!=j:offer([int(i),int(j)],[0,int(K[i,j])],G[i,j])

 return best


def choose_majorize(x,best):
 for off in (0,28,56):
  y=np.zeros(88);y[:28]=x[off:off+28];y[87]=1
  raw=arows@y;val=np.minimum(raw,1-raw)
  for k,(cs,nn,dd) in cycles.items():
   N=val[nn];D=val[dd]
   pn=np.argsort(N,axis=1);pd=np.argsort(D,axis=1)
   NN=np.take_along_axis(N,pn,axis=1);DD=np.take_along_axis(D,pd,axis=1)
   g=np.cumsum(NN-DD,axis=1)/np.arange(1,k+1)[None,:]
   v=np.min(g,axis=1)
   # Prefer strict majorization without termwise dominance, the actual increment.
   v=np.where(np.min(NN-DD,axis=1)<-1e-8,v,-np.inf)
   for j in np.argsort(v)[-8:]:
    if v[j]<=1e-8:continue
    C=list(map(int,cs[j]));PN=list(map(int,pn[j]));PD=list(map(int,pd[j]))
    SN=list(map(int,raw[nn[j]]>.5));SD=list(map(int,raw[dd[j]]>.5))
    branch=['sine_majorize_prefix',off,C,PN,SN,PD,SD]
    try:R=sine_majorize_args(w,branch[1:])
    except AssertionError:continue
    gg=min(sum(float(a)*b for a,b in zip(q[-1],x))/max(abs(float(a)) for a in q[-1]) for q in R)
    if gg<=1e-9:continue
    score=gg/len(R)**.7
    if best is None or score>best[0]:best=score,branch,gg
 return best


def choose(x):
 ch0=choose_pair_tangent(x)
 if ch0:return ch0

 best=None
 for off in (0,28,56):
   y=np.zeros(88);y[:28]=x[off:off+28];y[87]=1
   raw=arows@y;val=np.minimum(raw,1-raw)
   for k,(cs,nn,dd) in cycles.items():
      N=val[nn];D=val[dd]
      # stable ascending matching, denominator reflected into acute angle.
      pn=np.argsort(N,axis=1);pd=np.argsort(D,axis=1)
      gap=np.min(np.take_along_axis(N,pn,axis=1)-np.take_along_axis(D,pd,axis=1),axis=1)
      # number of both-sided rows ~2k, prefer shorter splits.
      pen=np.sum((pn!=pd)| (np.take_along_axis(raw[dd],pd,axis=1)>.5),axis=1)+k
      score=gap/pen**.7
      j=int(np.argmax(score))
      if gap[j]<=1e-8:continue
      q=float(score[j])
      if best is not None and q<=best[0]:continue
      C=list(map(int,cs[j]));P=[-1]*k;R=[0]*k
      for a,b in zip(pn[j],pd[j]):
        P[a]=int(b);R[a]=int(raw[dd[j,b]]>.5)
      best=q,['sine_cycle_prefix_tight',off,C,P,R],float(gap[j])
 return choose_majorize(x,choose_peak(x,choose_sinusoid(x,choose_motion(x,choose_proj(x,best)))))
def branchrows(b):
 if b[0]=='reciprocal_pair_sum_global':return pair_sum_global_args(w,b[1:])
 if b[0]=='reciprocal_pair_cot_box':return pair_cot_args(w,b[1:])
 if b[0]=='reciprocal_pair_sum_tangent':return pair_sum_args(w,b[1:])
 if b[0]=='sine_majorize_prefix':return sine_majorize_args(w,b[1:])
 if b[0]=='common_scale_lower_gap':return common_scale_args(b[1:])
 if b[0] in ('direct_metric_scale_bound','direct_metric_scale_gap','direct_metric_axis_gap'):return direct_metric_args(b[0],b[1:])
 if b[0]=='axis_intervals_disjoint':return axis_interval_args(w,b[1:])
 if b[0]=='crossing_angle_ratio':return crossing_angle_ratio_args(w,b[1:])
 if b[0]=='peak_valley_cover':return peak_valley_args(w,b[1:])
 if b[0]=='signed_pair_tangent':return signed_pair_tangent_args(w,b[1:])
 if b[0]=='sinusoid_four':return sinusoid_four_args(w,b[1:])
 if b[0]=='motion_convex_hull_all':return motion_convex_hull_args(b[1:])
 if b[0]=='common_motion_radial':return common_motion_radial_args(b[1:])
 if b[0]=='reciprocal_motion_convex':return reciprocal_motion_convex_args(b[1:])
 if b[0]=='reciprocal_motion_ratio':return reciprocal_motion_ratio_args(b[1:])
 if b[0]=='crossing_motion_compare':return crossing_motion_args(w,b[1:])
 if b[0]=='opposite_motion':return opposite_motion_args(b[1:])
 if b[0]=='axis_semicircle_triple':return axis_triple_args(w,b[1:])
 if b[0]=='projective_sine_prefix':return projective_args(w,b[1:])
 if b[0]=='direction_order':
   _,i,j=b;assert 0<=i<j<28
   rr=[form(diff(off+i,off+j)) for off in (0,28,56)]
   return (rr,[tuple(-v for v in r) for r in rr])
 kind,off,C,P,S=b
 assert kind=='sine_cycle_prefix_tight'
 N=[];D=[];rr0=[]
 for e,f in zip(C,C[1:]+C[:1]):
  a,b=edges[e],edges[f];tr=set(a)|set(b);assert len(tr)==3
  N.append(ins(*b,next(iter(tr-set(b))),off));D.append(ins(*a,next(iter(tr-set(a))),off))
 for i in range(len(C)):
   a=N[i];b=D[P[i]]
   if S[i]:b=one0+times(b)
   rr0.append(form(a,times(b)))
   if P[i]!=i or S[i]:rr0.append(form(one0,times(a),times(b)))
 out=[];pre=[]
 for u in rr0:out.append(pre+[u]);pre=pre+[tuple(-z for z in u)]
 return tuple(out)
# Restriction row-generation on fixed finite chart. Every tentative feasible
# point must pass all chart rows before a geometric split. Every closed leaf
# must have literal positive integral certificate in the original row order.
def compress(rows,cert):
 w={int(i):int(a) for i,a in cert['weights']}
 t=[0]*88
 for i,a in w.items():
   for j,v in enumerate(rows[i]):
    if v:t[j]+=a*v
 assert min(t)>=0 and t[int(cert['coord'])]>0
 if t[87]==0:return cert
 B={j:2 if j in (84,85) else 1 for j in range(87)}
 # Uniform scaling, integer rounding, then compensate using literal box rows.
 # Scaled target constant L dominates worst possible lost constant and all negative variable coefficients.
 error=sum(abs(rows[i][87])+sum(B[j]*abs(rows[i][j]) for j in range(87)) for i in w)
 L=2*error+1
 v={i:a*L//t[87] for i,a in w.items()}
 v={i:a for i,a in v.items() if a}
 x=[0]*88
 for i,a in v.items():
    for j,z in enumerate(rows[i]):
       if z:x[j]+=a*z
 for j in range(87):
    if x[j]<0:
       q=-x[j];i=boxstart+j
       v[i]=v.get(i,0)+q;x[87]-=B[j]*q;x[j]=0
 assert min(x)>=0 and x[87]>0
 g=math.gcd(*v.values());v={i:a//g for i,a in v.items()};x=[z//g for z in x]
 return {'coord':87,'den':'1','weights':[[i,str(a)] for i,a in sorted(v.items())],'target':[[i,str(a)] for i,a in enumerate(x) if a]}

BASECOUNT=len(base);boxstart=BASECOUNT-87; basepool=set(boxmap.values())
def Csolve(rows,inds,target):
 ws=solve_support(rows,inds,boxmap,target)
 if ws is not None:ws={i:a for i,a in ws.items() if a>0}
 if not ws:return None
 try:cert=certfix(rows,ws,boxmap,boxbounds) if ws is not None else None
 except AssertionError:return None
 return compress(rows,cert) if cert is not None else None
# Exact leaf-reuse cache. Only literal row identity after reindexing is
# accepted; no floating similarity and no replacement of existing tree nodes.
# Cached proof may come from a discarded preview, but it is not counted until
# independently revalidated and emitted at a real previously open path.
REUSE=collections.deque(maxlen=1536)
def remember_reuse(ex,c):
 suffix=[];W=[]
 for i,a in c['weights']:
  i=int(i);a=int(a)
  if i<BASECOUNT:W.append((i,a))
  else:
   assert 0<=i-BASECOUNT<len(ex)
   suffix.append((ex[i-BASECOUNT],a))
 REUSE.append((tuple(suffix),tuple(W),c['target'],c.get('coord',87),c['den']))
def try_reuse(ex):
 if not REUSE:return None
 M={r:BASECOUNT+i for i,r in enumerate(ex)}
 for suffix,W,T,co,den in reversed(REUSE):
  if not all(r in M for r,a in suffix):continue
  Z=dict(W)
  for r,a in suffix:
   i=M[r];Z[i]=Z.get(i,0)+a
  tt=[0]*88
  for i,a in Z.items():
   row=base[i] if i<BASECOUNT else ex[i-BASECOUNT]
   for j,b in enumerate(row):
    if b:tt[j]+=a*b
  assert min(tt)>=0 and tt[co]>=int(den)
  assert [[i,str(a)] for i,a in enumerate(tt) if a]==T
  return {'coord':co,'den':den,'weights':[[i,str(a)] for i,a in sorted(Z.items())],'target':T}
 return None

def original_work(extra,pool):
 rows=base+extra;H=sparse.vstack([B,matrix(extra)],format='csr')
 pp=set(pool)|basepool|set(range(BASECOUNT,len(rows)))
 for it in range(70):
  jj=sorted(pp);r=primal(H[jj,:])
  if not r.success:
   cert=Csolve(rows,jj,87)
   if cert:return 'leaf',cert,pp,it+1
   cert=Csolve(rows,jj,86)
   if cert:return 'leaf',cert,pp,it+1
   return 'fail',('no exact cert',r.status),pp,it+1
  x=np.r_[r.x,1];z=H@x
  if max(z)<1e-8:
   if x[86]<1e-8:
    cert=Csolve(rows,jj,86)
    if cert:return 'leaf',cert,pp,it+1
    cert=Csolve(rows,jj,87)
    if cert:return 'leaf',cert,pp,it+1
   return 'primal',x,pp,it+1
  good=np.nonzero(z>1e-9)[0];new=good[np.argsort(z[good])[-512:]]
  pp.update(map(int,new))
 return 'fail','row generation budget',pp,70


def work(extra,pool):
 c=try_reuse(extra)
 if c is not None:
  # The exact target was independently recomputed after row reindexing.
  # Never count it outside a subsequently emitted literal leaf.
  if 'cnt' in globals():cnt['reuse_hits']+=1
  return 'leaf',c,pool,0
 typ,c,pp,n=original_work(extra,pool)
 if typ=='leaf':remember_reuse(extra,c)
 return typ,c,pp,n

# Discover gaps in the literal old prefix tree, not from a numerical guess.
recmap={z['path']:z for z in rr};assert len(recmap)==len(rr)
openpaths=[]
def find(path):
 if path not in recmap:openpaths.append(path);return
 rec=recmap[path]
 if rec['kind']=='leaf':return
 kind=rec['branch'][0]
 if kind in ('opposite_motion','reciprocal_motion_ratio','reciprocal_motion_convex'):n=2
 elif kind in ('crossing_motion_compare','crossing_angle_ratio'):n=4
 elif kind=='common_motion_radial':n=6
 elif kind=='motion_convex_hull_all':n=1
 elif kind=='sinusoid_four':n=4
 elif kind=='signed_pair_tangent':n=1
 elif kind=='peak_valley_cover':n=len(rec['branch'][1])
 elif kind=='axis_intervals_disjoint':n=len(axis_interval_args(w,rec['branch'][1:]))
 elif kind=='sine_majorize_prefix':n=len(sine_majorize_args(w,rec['branch'][1:]))
 elif kind=='common_scale_lower_gap':n=len(common_scale_args(rec['branch'][1:]))
 elif kind in ('direct_metric_scale_bound','direct_metric_scale_gap','direct_metric_axis_gap'):n=len(direct_metric_args(kind,rec['branch'][1:]))
 elif kind=='reciprocal_pair_sum_global':n=1
 elif kind=='reciprocal_pair_cot_box':n=6
 elif kind=='reciprocal_pair_sum_tangent':n=2
 elif kind=='axis_semicircle_triple':n=len(axis_triple_args(w,rec['branch'][1:]))
 elif kind=='projective_sine_prefix':n=8
 elif kind=='direction_order':n=2
 else:
   _,off,C,*args=rec['branch']
   if kind in ('cycle','cycle_prefix'):n=len(C)
   else:
    assert kind in ('sine_cycle_prefix','sine_cycle_prefix_tight')
    P,S=args
    n=len(C)+sum(kind!='sine_cycle_prefix_tight' or P[i]!=i or S[i] for i in range(len(C)))
 for k in range(n):find(path+'.'+str(k))
find('root');print('original holes',cl,len(openpaths),openpaths[:10],flush=True)
# Seed cache from nearby exact leaf predecessors/successors in the literal path order.
import bisect
paths=sorted(p for p,r in recmap.items() if r['kind']=='leaf');seed=set()
for p in openpaths[:512]:
 j=bisect.bisect_left(paths,p)
 for k in range(max(0,j-2),min(len(paths),j+2)):seed.add(paths[k])
for p in sorted(seed):remember_reuse(suf(p),recmap[p]['cert'])
print('reuse seeded leaves',len(REUSE),flush=True)
todo=[(path,suf(path),basepool) for path in reversed(openpaths)];new=[];cnt=collections.Counter()

# Numeric proposal of direct scale/directed-axis interval contradictions.
# Every proposal is subsequently checked by exact rational interval generator.
def choose_direct_metric(x):
 u=x[28:56]-x[:28]+1-x[84];v=x[56:84]-x[:28]+1-x[85]
 sg=np.where(v-u>0,1,-1);A=-sg*u;B=sg*v
 ids=[i for i in range(28) if min(A[i],B[i])>2e-6 and A[i]+B[i]<.5-1e-5]
 if not ids:return None
 P=np.tan(np.pi*np.maximum(A,1e-9));Q=np.tan(np.pi*np.maximum(B,1e-9))
 with np.errstate(divide='ignore',invalid='ignore'):C=(P/Q+Q/P+2*P*Q)/(1-P*Q)
 def make(i,eta):
  a,b=A[i],B[i];n=10**6
  lo,hi=math.floor(n*a*(1-eta))/n,math.ceil(n*a*(1+eta))/n
  ll,hh=math.floor(n*b*(1-eta))/n,math.ceil(n*b*(1+eta))/n
  if lo<=0 or ll<=0 or hi+hh>=.5:return None
  return (lo,hi,ll,hh),min(a-lo,hi-a,b-ll,hh-b)
 def strings(V):
  return [str(F(int(round(x*10**6)),10**6)) for x in V]
 def scale_range(V):
  a,b,c,d=map(lambda t:math.tan(math.pi*t),V);zl=a*c;zh=b*d
  kl=a/d;kh=b/c;f=lambda t:t+1/t
  lo=2 if kl<=1<=kh else min(f(kl),f(kh));hi=max(f(kl),f(kh))
  return (lo+2*zl)/(1-zl),(hi+2*zh)/(1-zh)
 def fmul(a,b):
  v=[q*w for q in a for w in b];return min(v),max(v)
 def fadd(a,b):return a[0]+b[0],a[1]+b[1]
 def fsub(a,b):return a[0]-b[1],a[1]-b[0]
 def fscale(a,s):return min(a[0]*s,a[1]*s),max(a[0]*s,a[1]*s)
 def erow(V,sg):
  a,b,c,d=V
  return fscale(fmul((math.sin(math.pi*a),math.sin(math.pi*b)),(math.sin(math.pi*c),math.sin(math.pi*d))),-2*sg),(math.sin(math.pi*(a-d)),math.sin(math.pi*(b-c)))
 def arange(V,W,s,t,G):
  x,y=erow(V,s);u,v=erow(W,t)
  D=fsub(fmul(x,v),fmul(y,u));H=fadd(fmul(x,u),fmul(y,v))
  c=math.pi*(G[0]+G[1]);w=math.pi*(G[1]-G[0])
  S=(max(-1,math.sin(c)-w),min(1,math.sin(c)+w));C=(max(-1,math.cos(c)-w),min(1,math.cos(c)+w))
  return fadd(fmul(C,D),fmul(S,H)),fsub(fmul(C,H),fmul(S,D))
 etas=(.4,.25,.15,.09,.05,.025,.012,.006,.003,.0015)
 candidates=[]
 maxscale=float(r0+1/r0)
 ids0=sorted(ids,key=lambda i:C[i])
 for i in ids0[-4:]:
  if C[i]<=maxscale+1e-3:continue
  for eta in etas:
   q=make(i,eta)
   if q is None:continue
   V,g=q
   if scale_range(V)[0]>maxscale+1e-6:
    candidates.append((g/4**.7,['direct_metric_scale_bound',i,int(sg[i]),strings(V)],g));break
 for i in ids0[-4:]:
  for j in ids0[:4]:
   if i==j or C[i]<=C[j]+1e-3:continue
   for eta in etas:
    p=make(i,eta);q=make(j,eta)
    if p is None or q is None:continue
    V,g=p;W,h=q
    if scale_range(V)[0]>scale_range(W)[1]+1e-6:
     g=min(g,h);candidates.append((g/8**.7,['direct_metric_scale_gap',i,j,int(sg[i]),int(sg[j]),strings(V),strings(W)],g));break
 # Rank numerical mismatch of actual directed quartic rows, normalized to
 # unit vectors to avoid favoring only large angle magnitudes.
 U0=-2*sg*np.sin(np.pi*A)*np.sin(np.pi*B);V0=np.sin(np.pi*(A-B))
 th=2*np.pi*x[:28];R0=np.column_stack((U0*np.cos(th)-V0*np.sin(th),U0*np.sin(th)+V0*np.cos(th)))
 norm=np.linalg.norm(R0,axis=1);R0=R0/np.maximum(norm[:,None],1e-30)
 pair=[]
 for i,j in itertools.combinations(ids,2):
  d0=abs(R0[i,0]*R0[j,1]-R0[i,1]*R0[j,0]);h0=-float(R0[i]@R0[j])
  v0=max(d0,h0);g0=v0*min(A[i],B[i],A[j],B[j])
  if v0>.005:pair.append((g0,i,j))
 for _,i,j in sorted(pair,reverse=True)[:12]:
  for eta in etas:
   p=make(i,eta);q=make(j,eta)
   if p is None or q is None:continue
   V,g=p;W,h=q;d=float(x[j]-x[i]);n=10**6
   width=.1*eta
   l=max(-1,math.floor(n*(d-width))/n);r=min(1,math.ceil(n*(d+width))/n)
   if not l<d<r:continue
   DD,HH=arange(V,W,int(sg[i]),int(sg[j]),(l,r))
   if DD[0]>1e-10 or DD[1]<-1e-10 or HH[1]<-1e-10:
    g=min(g,h,d-l,r-d)
    candidates.append((g/10**.7,['direct_metric_axis_gap',i,j,int(sg[i]),int(sg[j]),strings(V),strings(W),strings([l,r])],g));break
 for score,branch,gap in sorted(candidates,key=lambda q:q[0],reverse=True)[:5]:
  if score<2e-5:continue
  try:C0=direct_metric_args(branch[0],branch[1:])
  except AssertionError:continue
  if not all(sum(float(a)*b for a,b in zip(rr[-1],x))>1e-9 for rr in C0):continue
  return score,branch,gap
 return None

# Lower secant vs upper support: broad common-scale failure region.
SCALEK=[k for k in map(F,['6/5','7/5','3/2','9/5','2','11/5','12/5','5/2','13/5','14/5','3','31/10','16/5','33/10']) if k<=r0]
def choose_common_scale(x):
 u=x[28:56]-x[:28]+1-x[84];v=x[56:84]-x[:28]+1-x[85]
 sg=np.where(v-u>=0,1,-1);S=np.abs(v-u);D=np.abs(u+v)
 A=-sg*u;B=sg*v
 best=None
 for k in SCALEK:
  U,H=motion_convex_tangents(k);V=scale_lower_segments(k)
  witnesses=[(S-float(H),['sum'],None)]
  for i,(m,b) in enumerate(U):
   vals=np.minimum(S,(D-float(m)*S-float(b))/(1+abs(float(m))))
   witnesses.append((vals,['tangent',i],np.where(u+v>=0,1,-1)))
  for side in (0,1):
   val=(A-float(k)*B if side==0 else B-float(k)*A)/float(k)
   witnesses.append((np.minimum(S,val),['ratio',side],None))
  for j,(l,h,m,b) in enumerate(V):
   G=np.minimum.reduce((S-float(l),float(h)-S,(float(m)*S+float(b)-D)/(1+abs(float(m)))))
   ids=np.argsort(G)[-2:]
   for W,typ,signs in witnesses:
    ei=np.argsort(W)[-2:]
    for e in ei:
     for f in ids:
      if e==f:continue
      gap=min(float(W[e]),float(G[f]))
      if gap<=1e-7:continue
      WW=typ if signs is None else typ+[int(signs[e])]
      score=gap/(5 if WW[0]=='sum' else 6)**.7
      if best is None or score>best[0]:
       branch=['common_scale_lower_gap',int(e),int(f),int(sg[e]),int(sg[f]),str(k),WW,j]
       C0=common_scale_args(branch[1:])
       if all(sum(float(a)*b for a,b in zip(rr[-1],x))>1e-10 for rr in C0):best=score,branch,gap
 return best
# Preview budgets: with acceptance threshold n-1, two nonclosed children
# already make acceptance impossible. Stop there rather than solving discarded
# children. Retain any exact leaf in the literal-row reuse cache only.
def screened_preview(C,ex,pp,key):
 result=[];fail=0;n=0
 for child in C:
  r=work(ex+child,pp);result.append(r);cnt[key+'_children_run']+=1
  if r[0]=='leaf':n+=1;cnt[key+'_closed']+=1
  else:fail+=1
  if fail>=2:return None
 return n,result


def scale_lower_preview(x,ex,pp):
 ch=choose_common_scale(x)
 if ch is None:return None
 cnt['scale_lower_offered']+=1;q,b,gap=ch;C=branchrows(b)
 if q<.003:return None
 z=screened_preview(C,ex,pp,'scale_lower_preview')
 if z is None:return None
 n,result=z
 if n>=max(1,len(C)-1):
  cnt['scale_lower_chosen']+=1
  return n,b,C,result,gap
 return None


def cycle_preview(x,ex,pp):
 ch=choose(x)
 if ch is None:return None
 q,b,gap=ch
 if b[0] not in ('sine_cycle_prefix_tight','sine_majorize_prefix','projective_sine_prefix','sinusoid_four') or q<.015:return None
 C=branchrows(b);cnt['cycle_preview_offered']+=1
 z=screened_preview(C,ex,pp,'cycle_preview')
 if z is None:return None
 n,result=z
 if n>=max(1,len(C)-1):
  cnt['cycle_preview_chosen']+=1
  return n,b,C,result,gap
 return None


def direct_preview(x,ex,pp):
 ch=choose_direct_metric(x)
 if ch is None:return None
 cnt['direct_offered']+=1;q,b,gap=ch;C=branchrows(b)
 z=screened_preview(C,ex,pp,'direct_preview')
 if z is None:return None
 n,result=z
 if n>=max(1,len(C)-1):
  cnt['direct_chosen']+=1
  return n,b,C,result,gap
 return None


def axis_preview(x,ex,pp):
   ch=choose_axis_interval(x)
   if ch is None:return None
   cnt['axis_offered']+=1
   q,b,gap=ch
   if q<.015:return None
   C=branchrows(b)
   z=screened_preview(C,ex,pp,'axis_preview')
   if z is None:return None
   n,result=z
   if n>=max(1,len(C)-1):
    cnt['axis_chosen']+=1
    return n,b,C,result,gap
   return None

def preview(x,ex,pp):
   u=x[28:56]-x[:28]+1-x[84]
   v=x[56:84]-x[:28]+1-x[85]
   bank,H=motion_convex_tangents(r0);S=-u+v;D=-u-v;vv=[]
   for k in (1,-1):
      row=[k*u,-k*v,k*S-float(H)]
      for m,b in bank:
         M=float(m);B=float(b)
         row.append((np.abs(D)-M*k*S-B)/(1+abs(M)))
      vv.append(np.max(np.asarray(row),axis=0))
   val=np.minimum(*vv);i=int(np.argmax(val));gap=float(val[i])
   if gap<1e-6:return None
   b=['reciprocal_motion_convex',i];children=branchrows(b)
   result=[work(ex+child,pp) for child in children]
   n=sum(r[0]=='leaf' for r in result)
   return (n,b,children,result,gap) if n else None

# Floating row chooser, independently revalidated by exact branch functions.
SUM_TAN=sum_tangent_bank(q0);SUM_M=np.array([float(m) for m,h in SUM_TAN]);SUM_H=np.array([float(h) for m,h in SUM_TAN])
def pair_deltas(x):
 e,f=PAIR0[:,0],PAIR0[:,1]
 return np.column_stack([x[off+f]-x[off+e] for off in (0,28,56)])
def choose_pair_sum(x):
 D=pair_deltas(x);A=2*D[:,0];B=D[:,1]+D[:,2]
 sg=(A>1);X=np.where(sg,2-A,A);Y=np.where(sg,2-B,B)
 V0=Y[:,None]-X[:,None]*SUM_M-SUM_H;V1=X[:,None]-Y[:,None]*SUM_M-SUM_H
 V=np.maximum(V0,V1)
 score=np.minimum(np.abs(A-1)[:,None],V/(1+SUM_M))/2
 j,k=map(int,np.unravel_index(np.argmax(score),score.shape));gap=float(score[j,k])
 if gap<.001:return None
 e,f=map(int,PAIR0[j]);which=int(V1[j,k]>V0[j,k])
 b=['reciprocal_pair_sum_tangent',e,f,int(sg[j]),k,which];C=pair_sum_args(w,b[1:])
 if not all(sum(float(a)*v for a,v in zip(rr[-1],x))>1e-9 for rr in C):return None
 return gap,b,gap
def choose_pair_cot(x):
 D=pair_deltas(x);ids=np.flatnonzero(np.min(np.minimum(D,1-D),axis=1)>2e-6)
 if not len(ids):return None
 D=D[ids];L0,H0=map(float,TRACE);lo=np.zeros(len(D));hi=np.min(np.minimum(D,1-D),axis=1)*.999
 for _ in range(17):
  mid=(lo+hi)/2;al=D-mid[:,None];ah=D+mid[:,None]
  cl=1/np.tan(np.pi*ah);ch=1/np.tan(np.pi*al)
  m=np.minimum.reduce([L0*cl[:,0],H0*cl[:,0],L0*ch[:,0],H0*ch[:,0]])
  M=np.maximum.reduce([L0*cl[:,0],H0*cl[:,0],L0*ch[:,0],H0*ch[:,0]])
  good=(cl[:,1]+cl[:,2]-M>1e-8)|(ch[:,1]+ch[:,2]-m< -1e-8)
  lo=np.where(good,mid,lo);hi=np.where(good,hi,mid)
 for j in np.argsort(lo)[-6:][::-1]:
  width=float(lo[j])*.8
  if width<.001:return None
  n=10**6;B=[]
  for d in D[j]:B.extend([str(F(math.floor(n*(d-width)),n)),str(F(math.ceil(n*(d+width)),n))])
  e,f=map(int,PAIR0[ids[j]]);b=['reciprocal_pair_cot_box',e,f,B]
  try:C=pair_cot_args(w,b[1:])
  except AssertionError:continue
  if not all(sum(float(a)*v for a,v in zip(rr[-1],x))>1e-9 for rr in C):continue
  return width/6**.7,b,width
 return None
def pair_preview(x,ex,pp,kind):
 ch=(choose_pair_sum if kind=='sum' else choose_pair_cot)(x)
 if ch is None:return None
 cnt['pair_'+kind+'_offered']+=1;q,b,gap=ch;C=branchrows(b)
 z=screened_preview(C,ex,pp,'pair_'+kind+'_preview')
 if z is None:return None
 n,result=z
 if n>=max(1,len(C)-1):
  cnt['pair_'+kind+'_chosen']+=1;return n,b,C,result,gap
 return None


SUM_GLOBAL=sum_global_bank(q0);SGM=np.array([float(m) for m,h in SUM_GLOBAL]);SGH=np.array([float(h) for m,h in SUM_GLOBAL])
def choose_pair_global(x):
 D=pair_deltas(x);A=(2*D[:,0])[:,None];B=(D[:,1]+D[:,2])[:,None]
 V=np.stack((B-A*SGM-SGH,A-B*SGM-SGH,(2-B)-(2-A)*SGM-SGH,(2-A)-(2-B)*SGM-SGH),axis=2)
 ids=np.argwhere(V>2e-7)
 if not len(ids):return None
 vl=V[ids[:,0],ids[:,1],ids[:,2]]/(1+SGM[ids[:,1]])
 top=np.argsort(vl)[-64:];bank=[]
 for k in top:
  p,j,mode=map(int,ids[k]);e,f=map(int,PAIR0[p]);bank.append([e,f,j,mode])
 b=['reciprocal_pair_sum_global',bank];C=pair_sum_global_args(w,b[1:])
 if not all(sum(float(a)*v for a,v in zip(row,x))>1e-9 for row in C[0]):return None
 return float(max(vl)),b,float(max(vl))

failed=[]
batch=0
warm=collections.deque(maxlen=16)
rootset=set(openpaths)
HULL=motion_convex_hull_args([])[0];print('universal hull rows',len(HULL),flush=True)
def has_hull(p):
 t=p.split('.');q=t[0]
 for i in t[1:]:
   r=recmap.get(q)
   if r and r['kind']=='branch' and r['branch'][0]=='motion_convex_hull_all':return True
   q+='.'+i
 return False
while True:
 new=[];cnt=collections.Counter()
 for i in range(180):
  if not todo:break
  p,ex,pp=todo.pop()
  if p in rootset and warm:pp=pp|set.union(*warm)
  if p in rootset and not has_hull(p):
    new.append({'kind':'branch','path':p,'branch':['motion_convex_hull_all']});cnt['hull_branch']+=1
    p=p+'.0';ex=ex+HULL
  typ,r,pp,n=work(ex,pp);cnt[typ]+=1
  if typ=='leaf':
    new.append({'kind':'leaf','path':p,'cert':r})
    warm.append({i for i,a in r['weights'] if i<BASECOUNT})
    print(i,p,'leaf',len(r['weights']),'it',n,'frontier',len(todo),flush=True);continue
  if typ=='fail':
    failed.append(p)
    print(i,p,'FAILED',r,'frontier',len(todo),flush=True);continue
  ch0=choose_pair_tangent(r)
  if ch0 is None:ch0=choose_pair_global(r)
  shot=None if ch0 else pair_preview(r,ex,pp,'sum')
  if not ch0 and shot is None:shot=axis_preview(r,ex,pp)
  if not ch0 and shot is None and len(p.split('.'))>=12:shot=pair_preview(r,ex,pp,'cot')
  if not ch0 and shot is None and len(p.split('.'))>=14:shot=cycle_preview(r,ex,pp)
  if not ch0 and shot is None and len(p.split('.'))>=18:shot=direct_preview(r,ex,pp)
  if not ch0 and shot is None:shot=preview(r,ex,pp)
  if not ch0 and shot is None and len(p.split('.'))<18:shot=direct_preview(r,ex,pp)
  if not ch0 and shot is None:shot=scale_lower_preview(r,ex,pp)
  if shot:
    closed,b,C,results,gap=shot
    new.append({'kind':'branch','path':p,'branch':b})
    cnt[b[0]+'_preview_branch']+=1
    for k,(child,(typ0,rchild,pp0,n0)) in reversed(list(enumerate(zip(C,results)))):
      childpath=p+'.'+str(k)
      if typ0=='leaf':
        new.append({'kind':'leaf','path':childpath,'cert':rchild})
        cnt['convex_preview_leaf']+=1
        warm.append({i for i,a in rchild['weights'] if i<BASECOUNT})
      else:todo.append((childpath,ex+child,{j for j in pp0 if j<BASECOUNT}))
    print(i,p,'CONVEX branch preview closed',closed,'gap',round(gap,6),'frontier',len(todo),flush=True)
    continue
  ch=ch0 if ch0 else choose(r)
  if ch is None:
    failed.append(p)
    print(i,p,'NO CYCLE',r[86],'frontier',len(todo),flush=True);continue
  q,b,gap=ch
  new.append({'kind':'branch','path':p,'branch':b})
  C=branchrows(b)
  # Earlier path rows retained; only base row pool inherited across siblings.
  pp={j for j in pp if j<BASECOUNT}
  for k,child in reversed(list(enumerate(C))):
    todo.append((p+'.'+str(k),ex+child,pp))
  print(i,p,b[0],'branch',len(C),'gap',round(gap,6),'margin',round(r[86],8),'it',n,'frontier',len(todo),flush=True)
 
 print('PILOT',cnt,'records types',collections.Counter(z['kind'] for z in new),'remaining',len(todo),'other_failed',len(failed),flush=True)
 data=('\n'.join(json.dumps(z,separators=(',',':')) for z in new)+'\n').encode()
 enc=lzma.compress(data,preset=6);bb=base64.b64encode(enc).decode()
 parts=[bb[i:i+12000] for i in range(0,len(bb),12000)]
 print('READY',len(parts),len(new),len(data),hashlib.sha256(data).hexdigest(),len(enc),hashlib.sha256(enc).hexdigest(),flush=True)
 
 resume=False
 for line in sys.stdin:
   i=int(line)
   if i==-1:break
   if i==-2:resume=True;break
   print('DUMP',i,parts[i],flush=True)
 if not resume or not todo:break
 batch+=1
