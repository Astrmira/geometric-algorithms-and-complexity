"""Exact high-bound C4 seven-site direction-atlas certificate. Plain Python 3; no optimized assertions.
Usage: python3 c4-seven-refined-check.py PINNED_REPO MANIFEST_JSON
"""
from pathlib import Path
import sys,json,hashlib
if not __debug__:raise RuntimeError("Enable assertions.")
assert len(sys.argv)==3
study=Path(sys.argv[1]).resolve()/"experiments"/"geometry_20261224"
manifest_path=Path(sys.argv[2]).resolve()
manifest=json.loads(manifest_path.read_text())
assert manifest["format"]=="c4-phase-wave-ratio-atlas-v1"
digest={"base-certificates":"73008d665bf1d8ef747cf0b7d32bd5da844f10bbbd390ec5f0b099a4429bec0b","nonlinear-2":"8b7c0266090b935195e2330eece7dc03b5e93d9ef13e08f54d20ecb669f0632f","nonlinear-29a":"eda9aa182a1145c988143b6d52dcbafb7f770474a3d19a0c0e152fbfcfd237af","nonlinear-29b":"892bf2822b48b1c619905f7e53487a1a18eaf72e4e35d0ac2663654c2e068254","replay-atlas":"7d30a8fb4a538d5728398b5c5a9a60df48c763423b69f64f1e3b5412d99d766d","plan":"ae8b4993af8ebf7a483b034fc751d26e340f142626d3939c967102e76287d160","script":"b269328458ac2cce0fbd997da63ffc416c68b464963c6930f3adce4aef93569c"}
for key,d in digest.items():
 f=study/"verify_seven.py" if key=="script" else study/"certificates"/(key+".json")
 assert hashlib.sha256(f.read_text(encoding="utf-8-sig").encode()).hexdigest()==d
# Pinned original orientation enumeration and rational angle chart, with explicitly tighter displacement constants, extra true half-angle inequalities.
"""复核七点双度量下界的枚举、分枝证书、四元多项式和上界构造用到的根区间。"""
from pathlib import Path
import sys
import json

HERE=study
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
def tangent_rows(G,special=None):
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
    for n in ([200, 190, 180, 160, 140, 120, 100, 80, 60, 55, 50] if special is None else special):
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


G0=F(manifest["G"])
assert 2<G0<3
r0=F(math.isqrt((10**8*G0)//1)+1,10**4)
q0 = (r0 + 1 / r0) / 2
rlow=F(math.isqrt((10**12*r0)//1),10**6)
def arct_upper(x): return sum((-1)**k*x**(2*k+1)/(2*k+1) for k in range(9))
pilo=16*sum((-1)**k*F(1,5)**(2*k+1)/(2*k+1) for k in range(8))-4*arct_upper(F(1,239))
assert pilo>F(314159,100000)
hm=F(math.ceil(10**6*arct_upper((r0-1)/(2*rlow))/pilo),10**6)
hz=F(math.ceil(10**6*arct_upper((q0-1)/2)/pilo),10**6)
assert rlow**2<=r0 and r0**2>G0
tans = tangent_rows(G0)
rtans=tangent_rows(r0,[n for n in [140,130,120,110,100,90,80,75,70] if 1/r0<F(n,100)<r0])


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
    base = set(); tag = {}
    graph = collections.defaultdict(list)
    arcs = []; phasebounds=[]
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
        for row, h in ((u, hm), (v, hm), (u + v, hz)):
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
                for sl,ix in rtans[2:]:
                    base.add(form(t,times(u,-sl),times(one0,-ix)))
                    base.add(form(u,times(t,-sl),times(one0,-ix)))
                base.add(form(t, times(u, -r0)))
                base.add(form(times(u, 1 / r0), times(t)))
            for sl,ix in tans[2:]:
                base.add(form(v,times(w,-sl),times(one0,-ix)))
                base.add(form(w,times(v,-sl),times(one0,-ix)))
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
                vv=(i,t,p,r)
                vals=[]
                for perm in itertools.permutations(vv):
                    if any((adj[b1]>>a1)&1 for a1,b1 in itertools.combinations(perm,2)):continue
                    for k0 in range(5):
                        qm={v0:int(j0>=k0) for j0,v0 in enumerate(perm)}
                        vals.append(sum(qm.get(k1,1)*c1 for k1,c1 in phase))
                lo,hi=min(vals),max(vals)
                phasebounds.append((lo,hi))
                rho=(G0-1)/(G0+1)
                for j0 in range(-2,2):
                    if lo>=2*j0 and hi<=2*j0+2:
                        ph=phase+times(one0,-2*j0)
                        du=U+times(V)
                        for sg in [1,-1]:
                            base.add(form(times(du,sg),times(ph,-rho)))
                            base.add(form(times(du,sg),times(ph,rho),times(one0,-2*rho)))
                        break


                for ti,(slope, y0) in enumerate(tans):
                    rr=form(U, times(V, -slope), times(one0, -y0)); base.add(rr); tag[rr]=ti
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
        yield cs, sorted(base | restr), arcs, phasebounds


# The chart generator above is the original combinatorial model with strengthened geometric rows. Verify every supplied branch and positive combination exactly.
assert F(1,1)<r0<2 and 0<rlow<2
assert F(0)<(r0-1)/(2*rlow)<1 and F(0)<(q0-1)/2<1
G=G0
total=collections.Counter()
recovered=set()
groups=("base-certificates","nonlinear-2","nonlinear-29a","nonlinear-29b")
assert set(manifest["groups"])==set(groups)
def walk(lst,arcs,path,depth=0):
 global nterm,maxdepth
 maxdepth=max(maxdepth,depth)
 assert path not in used and path not in seen
 if path in overlay["bank"]:
  used.add(path)
  den,W=overlay["bank"][path]
  den=int(den);assert den>0
  assert isinstance(W,list) and W
  target=[0]*67
  for i,w in W:
   assert type(i) is int and 0<=i<len(lst) and int(w)>0
   for j,v in enumerate(lst[i]):target[j]+=int(w)*v
  assert target[65]>=den and min(target)>=0
  nterm+=len(W)
  return
 mode,i,w,d=overlay["branches"][path]
 if mode=="unimodal":
  assert isinstance(i,list) and len(i)==5
  a,b,c,db,dc=i
  assert all(type(k) is int and 0<=k<21 for k in (a,b,c)) and len({a,b,c})==3
  assert db in (0,1) and dc in (0,1)
  assert type(w) is int and w in (-1,1) and d==0
  sg=w
  def D(k):return diff(21+k,42+k)+diff(64,63)
  rr=[form(diff(b,a),times(one0,db)),form(diff(c,b),times(one0,dc-db)),form(diff(a,c),times(one0,F(1,2)-dc)),form(times(D(a),sg)),form(times(D(c),sg)),form(times(D(a)+times(D(b)),sg)),form(times(D(c)+times(D(b)),sg))]
  seen.add(path)
  for j,row in enumerate(rr):
   walk(lst+[row]+[tuple(-v for v in r) for r in rr[:j]],arcs,path+"u"+str(j),depth+1)
  return
 if mode=="sumratio":
  assert type(i) is int and 0<=i<21 and w==0 and d==0
  D=diff(21+i,42+i)+diff(64,63)
  S=diff(21+i,i)+diff(42+i,i)+times(one0,2)+times(unit(63))+times(unit(64))
  ku=(r0-1/r0)/2
  CR=(r0-1)/(r0+1)/(1-ku*ku/3)
  seen.add(path)
  for j,sg in enumerate((-1,1)):
   rr=[form(times(D,-sg)),form(S,times(D,-CR*sg)),form(times(S),times(D,-CR*sg))]
   walk(lst+rr,arcs,path+"r"+str(j),depth+1)
  return
 if mode=="sumwave":
  assert isinstance(i,list) and len(i)==2 and all(type(k) is int and 0<=k<21 for k in i) and i[0]!=i[1]
  assert w==0 and d==0
  a,b=i
  def D(k):return diff(21+k,42+k)+diff(64,63)
  DD=D(a)+D(b);dx=diff(b,a);ku=(r0-1/r0)/2
  seen.add(path)
  for j,(lo,hi,c0,c1) in enumerate(((-1,F(-1,2),-1,-2),(F(-1,2),0,1,2),(0,F(1,2),1,-2),(F(1,2),1,-1,2))):
   rr=[form(dx,times(one0,-hi)),form(times(dx),times(one0,lo))]
   for sg in (-1,1):rr.append(form(times(DD,sg),times(one0,-ku*c0),times(dx,-ku*c1)))
   walk(lst+rr,arcs,path+"s"+str(j),depth+1)
  return
 assert type(i) is int and 0<=i<len(arcs)
 w=F(w);d=F(d)
 assert w>1 and 0<d<F(1,2)
 y=F(355,113)*d
 assert y<F(157,100)
 high=sum((-1)**k*y**(2*k+1)/math.factorial(2*k+1) for k in range(9))
 assert high**2 < G/w*((w-1)/(G-1))**2
 seen.add(path)
 u,v,z=arcs[i]
 sa=u+times(v,-w)
 if mode=="ratio":
  walk(lst+[form(sa)],arcs,path+"0",depth+1)
  for j in range(-2,2):
   walk(lst+[form(times(sa)),form(times(z),times(one0,2*(j+d))),form(z,times(one0,-2*(j+1-d)))],arcs,path+str(j+3),depth+1)
 elif mode=="phase":
  lo,hi=phasebounds[i]
  j=next((j for j in range(-2,2) if lo>=2*j and hi<=2*j+2),None)
  assert j is not None
  ph=z+times(one0,-2*j)
  rows=[form(u,times(v,-w)),form(v,times(u,-w)),form(times(u),times(v,w),times(one0,1-w)),form(times(v),times(u,w),times(one0,1-w))]
  walk(lst+rows+[form(ph,times(one0,-2*d))],arcs,path+"a",depth+1)
  walk(lst+[form(times(ph),times(one0,2*d)),form(ph,times(one0,-2+2*d))],arcs,path+"b",depth+1)
  walk(lst+rows+[form(times(ph),times(one0,2-2*d))],arcs,path+"c",depth+1)
 else:raise AssertionError("unknown branch type")
for group in groups:
 obj=manifest["groups"][group]
 packed="".join((manifest_path.parent/item).read_text().strip() for item in obj["parts"])
 overlay=json.loads(zlib.decompress(base64.b64decode(packed,validate=True)))
 assert set(overlay)=={"bank","branches"}
 data=json.loads(certificate(group+".json"))
 certs=data if group=="base-certificates" else [json.loads(zlib.decompress(base64.b64decode(e,validate=True))) for e in data]
 used=set();seen=set();nterm=maxdepth=colorcount=0
 for c in certs:
  j=int(c["k"].split("-")[0]);assert c["G"]==[[a] for a in inds]
  assert any(all(d[k]==c[k] for k in ("s","e","bound","G")) for d in atlas[j]["sw"])
  key=(j,tuple(c["s"]),c["e"],c["bound"]);assert key not in recovered;recovered.add(key)
  cases=list(charts(c["s"][0]+(c["s"][1]<<20),c["e"],c["bound"]))
  assert len(cases)==len(c["cases"])
  for (mix,lst,arcs,phasebounds),item in zip(cases,c["cases"]):
   assert tuple(item["mask"])==mix
   colorcount+=1;walk(lst,arcs,c["k"]+str(mix)+"/")
 assert used==set(overlay["bank"]) and seen==set(overlay["branches"])
 info=dict(cases=len(certs),colorings=colorcount,leaves=len(used),splits=len(seen),terms=nterm)
 assert info["leaves"]==obj["leaves"] and info["splits"]==obj["splits"]
 total.update(info);print(group,info,"max depth",maxdepth,flush=True)
direct={x[0] for x in recovered}
assert all(sum(t[0]==j for t in recovered)==len(atlas[j]["sw"]) for j in direct)
rest=set(range(31))-direct-{atlas[j]["mirror"] for j in direct}
assert rest=={21,30} and all(atlas[j]["canon"]=="35619836" for j in rest)
assert total["cases"]==54 and total["colorings"]==78
assert total["leaves"]==manifest["leaves"] and total["splits"]==manifest["splits"]
print("Exact refined atlas",str(G),"R",str(r0),"h",str(hm),"hpair",str(hz),dict(total),"remaining:",sorted(rest),flush=True)
print("Residual mirrored classes: consult c4-seven-residual-225 proof (G=9/4).")
