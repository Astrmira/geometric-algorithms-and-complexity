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


terms=0;leaves=0;splits=0
# Shared immutable base rows with a small per-path suffix; indexing is identical
# to literal base + suffix concatenation, but avoids copying >220k references
# at every branch.
class RowBank:
 def __init__(self,base,extra=()):
    self.base=base;self.extra=tuple(extra)
 def __len__(self):return len(self.base)+len(self.extra)
 def __getitem__(self,i):
    if i<len(self.base):return self.base[i]
    return self.extra[i-len(self.base)]
 def __add__(self,extra):return RowBank(self.base,self.extra+tuple(extra))
def checkcert(rows,cert):
 global terms,leaves
 den=int(cert["den"]);target=[0]*88
 co=cert.get("coord",87)
 assert den>0 and co in (86,87)
 for i,v in cert["weights"]:
  assert type(i)==int and 0<=i<len(rows) and int(v)>0
  ww=int(v)
  for j,a in enumerate(rows[i]):
   if a:target[j]+=a*ww
  terms+=1
 assert min(target)>=0 and target[co]>=den
 assert [[j,str(v)] for j,v in enumerate(target) if v]==cert["target"]
 leaves+=1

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
 y=sum((-1)**j*x*xx**j/math.factorial(2*j+1) for j in range(24))
 z=sum((-1)**j*xx**j/math.factorial(2*j) for j in range(24))
 e=abs(t)*(q-p)/2
 es=abs(x)**48/math.factorial(48)+e;ec=abs(x)**47/math.factorial(47)+e
 return (max(F(-1),y-es),min(F(1),y+es)),(max(F(-1),z-ec),min(F(1),z+ec))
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


# Direct one-sided rational cutoff contradiction of actual sine-cycle equality.
def sine_product_cut_args(code,arg):
 off,C,swap,L0,U0,S=arg
 assert type(off)==type(swap)==int and off in (0,28,56) and swap in (0,1)
 k=len(C);assert 3<=k<=8 and len(set(C))==k and all(type(j)==int and 0<=j<28 for j in C)
 assert len(L0)==len(U0)==len(S)==k and all(type(j)==str for j in L0+U0)
 assert all(type(j)==int and j in (0,1) for j in S)
 L=list(map(F,L0));U=list(map(F,U0))
 assert all(0<l<F(1,2) for l in L) and all(0<u<=F(1,2) for u in U)
 PL=[direct_sincos(l)[0][0] for l in L];PU=[direct_sincos(u)[0][1] for u in U]
 assert all(z>0 for z in PL+PU) and math.prod(PL)>math.prod(PU)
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
 if swap:N,D=D,N
 rows=[]
 for q,l in zip(N,L):
  rows.extend([form(q,times(one0,-l)),form(times(q),times(one0,1-l))])
 for q,u,s in zip(D,U,S):
  if u==F(1,2):continue
  if s:q=one0+times(q)
  rows.append(form(times(q),times(one0,u)))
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


def walk(rows,arcs,comps,c,path,seenb,seenl):
 global splits
 if path in c["bank"]:
  assert path not in seenl and path not in c["branches"];seenl.add(path)
  checkcert(rows,c["bank"][path]);return
 if path not in c["branches"]:
  if partial:
   holes.append((c["cls"],path))
   assert path not in CURRENT_HOLES and isinstance(rows,RowBank)
   CURRENT_HOLES[path]=rows.extra
   return
  raise AssertionError(("missing exact subtree",c["cls"],path))
 assert path not in seenb;seenb.add(path);splits+=1
 kind,*arg=c['branches'][path]
 if kind=='sine_product_cut':
  for i,rr in enumerate(sine_product_cut_args(int(c['s']),arg)):
   walk(rows+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
  return
 if kind=='sine_majorize_prefix':
  for i,rr in enumerate(sine_majorize_args(int(c['s']),arg)):
   walk(rows+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
  return
 if kind=='reciprocal_pair_sum_global':
  for i,rr in enumerate(pair_sum_global_args(int(c['s']),arg)):walk(rows+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
  return
 if kind in ('reciprocal_pair_cot_box','reciprocal_pair_sum_tangent'):
  children=pair_cot_args(int(c['s']),arg) if kind=='reciprocal_pair_cot_box' else pair_sum_args(int(c['s']),arg)
  for i,rr in enumerate(children):walk(rows+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
  return
 if kind=='common_scale_lower_gap':
  for i,rr in enumerate(common_scale_args(arg)):
   walk(rows+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
  return
 if kind in ('direct_metric_scale_bound','direct_metric_scale_gap','direct_metric_axis_gap'):
  for i,rr in enumerate(direct_metric_args(kind,arg)):
   walk(rows+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
  return
 if kind=='axis_intervals_disjoint':
  for i,rr in enumerate(axis_interval_args(int(c['s']),arg)):
   walk(rows+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
  return
 if kind=='crossing_angle_ratio':
  for i,rr in enumerate(crossing_angle_ratio_args(int(c['s']),arg)):
   walk(rows+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
  return
 if kind=='peak_valley_cover':
  for i,rr in enumerate(peak_valley_args(int(c['s']),arg)):
   walk(rows+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
  return
 if kind=='signed_pair_tangent':
  for i,rr in enumerate(signed_pair_tangent_args(int(c['s']),arg)):
   walk(rows+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
  return
 if kind=='sinusoid_four':
  for i,rr in enumerate(sinusoid_four_args(int(c['s']),arg)):
   walk(rows+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
  return
 if kind=='motion_convex_hull_all':
  for i,rr in enumerate(motion_convex_hull_args(arg)):
   walk(rows+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
  return
 if kind=='common_motion_radial':
  for i,rr in enumerate(common_motion_radial_args(arg)):
   walk(rows+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
  return
 if kind=='reciprocal_motion_convex':
  for i,rr in enumerate(reciprocal_motion_convex_args(arg)):
   walk(rows+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
  return
 if kind=='reciprocal_motion_ratio':
  for i,rr in enumerate(reciprocal_motion_ratio_args(arg)):
   walk(rows+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
  return
 if kind=='crossing_motion_compare':
  for i,rr in enumerate(crossing_motion_args(int(c['s']),arg)):
   walk(rows+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
  return
 if kind=='opposite_motion':
  for i,rr in enumerate(opposite_motion_args(arg)):
   walk(rows+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
  return
 if kind=='axis_semicircle_triple':
  for i,rr in enumerate(axis_triple_args(int(c['s']),arg)):
   walk(rows+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
  return
 if kind=='projective_sine_prefix':
  for i,rr in enumerate(projective_args(int(c['s']),arg)):
   walk(rows+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
  return
 if kind=='direction_order':
  i,j=arg;assert type(i)==type(j)==int and 0<=i<j<28
  R=[form(diff(off+i,off+j)) for off in (0,28,56)]
  walk(rows+R,arcs,comps,c,path+'.0',seenb,seenl)
  walk(rows+[tuple(-a for a in r) for r in R],arcs,comps,c,path+'.1',seenb,seenl)
  return
 if kind in ('cycle','cycle_prefix'):
  off,C=arg;assert off in (0,28,56) and len(C)>=2
  arcs0=[];children=[]
  for ci,sg in C:
   assert type(ci)==int and 0<=ci<len(comps[off]) and sg in (-1,1)
   i,j,row=comps[off][ci]
   if sg==1:arcs0.append((j,i))
   else:arcs0.append((i,j));row=times(row)
   children.append([form(row)])
  starts=[a for a,b in arcs0];ends=[b for a,b in arcs0]
  assert len(set(starts))==len(C) and sorted(starts)==sorted(ends)
  D=dict(arcs0);v=starts[0];seen=set()
  while v not in seen:seen.add(v);v=D[v]
  assert v==starts[0] and len(seen)==len(C)
  prefix=[]
  for i,rr in enumerate(children):
   walk(rows+prefix+rr,arcs,comps,c,path+'.'+str(i),seenb,seenl)
   if kind=='cycle_prefix':prefix=prefix+[tuple(-q for q in rr[0])]
  return

 if kind in ('sine_cycle_prefix','sine_cycle_prefix_tight'):
  off,C,P,S=arg
  assert type(off)==int and off in (0,28,56)
  k=len(C)
  assert k>=3 and len(set(C))==k and all(type(j)==int and 0<=j<28 for j in C)
  assert len(P)==k and all(type(j)==int for j in P) and sorted(P)==list(range(k))
  assert len(S)==k and all(type(j)==int and j in (0,1) for j in S)
  code=int(c['s'])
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
   a,b=edges[e],edges[f]
   assert len(set(a)&set(b))==1
   tr=set(a)|set(b);assert len(tr)==3
   N.append(ins(*b,next(iter(tr-set(b)))))
   D.append(ins(*a,next(iter(tr-set(a)))))
  rr=[]
  for i in range(k):
   alpha=N[i];beta=D[P[i]]
   if S[i]:beta=one0+times(beta)
   rr.append(form(alpha,times(beta)))
   if kind!='sine_cycle_prefix_tight' or P[i]!=i or S[i]:rr.append(form(one0,times(alpha),times(beta)))
  prefix=[]
  for i,q in enumerate(rr):
   walk(rows+prefix+[q],arcs,comps,c,path+'.'+str(i),seenb,seenl)
   prefix.append(tuple(-x for x in q))
  return
 assert kind=='ratio'
 k,sg,s,d=arg;s,d=F(s),F(d)
 assert type(k)==int and 0<=k<len(arcs) and sg in (0,1) and s>1 and 0<d<F(1,2)
 zz=F(355,113)*d;assert zz<F(1571,1000)
 high=sum((-1)**j*zz**(2*j+1)/math.factorial(2*j+1) for j in range(9))
 assert high**2<ratio_coeff(s)*G0/s*((s-1)/(G0-1))**2
 u,v,z=arcs[k]
 if sg:u,v=v,u
 row=u+times(v,-s)
 children=[[form(row)]]+[[form(times(row)),form(times(z),times(one0,2*(j+d))),form(z,times(one0,-2*(j+1-d)))] for j in range(-2,2)]
 for i,rr in enumerate(children):walk(rows+rr,arcs,comps,c,path+"."+str(i),seenb,seenl)


import base64,lzma,gc
make_constants('11');partial=True
STATE={}
def base_digest(rows):
 h=hashlib.sha256()
 for row in rows:h.update((','+','.join(map(str,row))+'\n').encode())
 return h.hexdigest()
def class_rows(cl):
 w,e,b=AT[cl][1][0];_,rows,arcs=next(charts(w,e,b))
 for j in range(87):
  r=[0]*88;r[j]=1;r[87]=-2 if j in (84,85) else -1;rows.append(tuple(r))
 return w,rows,arcs,mkcomp(w)
def pathok(p):
 if type(p)!=str:return False
 t=p.split('.')
 return t[0]=='root' and all(a.isascii() and a.isdigit() and str(int(a))==a for a in t[1:])
while True:
 line=sys.stdin.readline()
 if not line:break
 v=line.split()
 if v==['STOP']:break
 mode=v[0];cl=int(v[1]);counts=list(map(int,v[2:]))
 assert mode in ('INIT','ADD') and 0<=cl<7 and counts and min(counts)>0
 rr={}
 for n in counts:
  vals=[sys.stdin.readline().strip() for _ in range(n)];assert all(vals)
  raw=lzma.decompress(base64.b64decode(''.join(vals),validate=True))
  for l in raw.splitlines():
   r=json.loads(l);p=r['path'];assert pathok(p) and p not in rr and r['kind'] in ('leaf','branch');rr[p]=r
 assert rr
 w,rows,arcs,comps=class_rows(cl);dg=base_digest(rows)
 c={'s':str(w),'cls':cl,'bank':{p:r['cert'] for p,r in rr.items() if r['kind']=='leaf'},'branches':{p:r['branch'] for p,r in rr.items() if r['kind']=='branch'}}
 before=(leaves,splits,terms);seenb=set();seenl=set();holes.clear()
 if mode=='INIT':
  assert cl not in STATE
  CURRENT_HOLES={}
  walk(RowBank(rows),arcs,comps,c,'root',seenb,seenl)
  roots=['root'];old=(0,0,0)
 else:
  assert cl in STATE
  state=STATE[cl];assert (len(rows),dg)==state['base']
  oldholes=state['holes'];CURRENT_HOLES=dict(oldholes);roots=set()
  # Each new record must descend from exactly one old audited unknown root.
  # The old hole set was generated by a complete recursive audit and is an antichain.
  for p in rr:
   q=p
   while q not in oldholes:
    assert '.' in q,('new record not in an old hole',p)
    q=q.rsplit('.',1)[0]
   roots.add(q)
  assert roots<=set(rr),('missing old-hole root record',roots-set(rr))
  for p in sorted(roots):
   suffix=CURRENT_HOLES.pop(p)
   walk(RowBank(rows,suffix),arcs,comps,c,p,seenb,seenl)
  old=state['totals']
 assert seenb==set(c['branches']) and seenl==set(c['bank'])
 delta=(leaves-before[0],splits-before[1],terms-before[2])
 totals=tuple(a+b for a,b in zip(old,delta))
 hd=hashlib.sha256(('\n'.join(sorted(CURRENT_HOLES))+'\n').encode()).hexdigest()
 STATE[cl]={'base':(len(rows),dg),'holes':CURRENT_HOLES,'totals':totals}
 print('INC AUDIT',cl,mode,len(rows),'leaves',totals[0],'splits',totals[1],'weights',totals[2],'holes',len(CURRENT_HOLES),'roots',len(roots),'delta',delta,'base_sha',dg,'hole_sha',hd,flush=True)
 del rr,c,rows,arcs,comps,raw,vals
 form.cache_clear();gc.collect()
