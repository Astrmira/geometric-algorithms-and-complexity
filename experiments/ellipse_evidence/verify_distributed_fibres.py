"""精确核对删位字表、前缀约束、角区几何与三边矩形点库。"""

from bisect import bisect_right, insort
from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import product
from math import prod
from random import Random


def prefix_time(word, length, base):
    index = 0
    for value in word[:length]:
        index = index*base + value
    return index * base**(len(word)-length), length


def point_of(word, j, copy):
    return j, word[:j]+word[j+1:], copy


def explicit_table(base, height, copies, degree, k, budget):
    s, r = 3*height, 3*height*copies
    words = list(product(range(base), repeat=s))
    pts, rows, pos, negative, gates = {}, [], {}, [], []
    for v in words:
        edges = []
        for j in range(s):
            for e in range(copies):
                key = point_of(v, j, e)
                x = prefix_time(v, j, base)
                y = (*prefix_time(v[::-1], s-1-j, base), e)
                if key not in pts:
                    pts[key] = len(pts)
                    pos[pts[key]] = (x, y)
                z = pts[key]
                assert pos[z] == (x, y)
                edges.append(z)
        rows.append(edges)
        gates.append((prefix_time(v, s, base), (*prefix_time(v[::-1], s, base), 0)))
    assert len(pts) == s*copies*base**(s-1)
    assert len(set(pos.values())) == len(pts)
    g = height*copies
    anchors, partners = [row[:g] for row in rows], [row[-g:] for row in rows]
    adj, rsrc = defaultdict(list), defaultdict(list)
    total_degree = Counter(z for row in rows for z in row)
    assert set(total_degree.values()) == {base}
    for i, row in enumerate(rows):
        for z in anchors[i]:
            adj[z].append(i)
        for z in partners[i]:
            rsrc[z].append(i)
        assert all(pos[z][0] < gates[i][0] and pos[z][1] < gates[i][1] for z in row)
        for a, b in zip(row[copies-1::copies], row[copies::copies]):
            assert pos[a][0] < pos[b][0] and pos[a][1] > pos[b][1]
    cuts = [sorted(pos[z][0] for z in row[g:2*g])[(r-1)//128] for row in rows]
    for z, qs in adj.items():
        assert all(gates[a][0] < cuts[b] for a, b in zip(qs, qs[1:]))
    for i in range(len(words)):
        median = sorted(pos[z][0] for z in anchors[i])[(g-1)//2]
        negative.append({z for z in rsrc if median < pos[z][0] < cuts[i]
                         and pos[z][1] < gates[i][1] and z not in rows[i]})
    history, live = [], set(range(len(rows)))
    t = 0
    while live:
        history.append(len(live))
        freq = Counter(z for i in live for z in partners[i])
        high = {z for z, a in freq.items() if a >= degree}
        good = Counter()
        for z, qs in adj.items():
            keep = [i for i in qs if i in live]
            for i in keep[k:len(keep)-k]:
                good[i] += 1
        live = {i for i in live if 2*len(high.intersection(partners[i])) >= g
                and 2*good[i] >= g and 32*len(negative[i] & high) > (budget-65)*r}
        t += 1
        side = base-2*k*(t-1)
        if side >= degree and copies*side**(2*height-1) >= (budget-65)*r//32+1:
            assert all(i in live for i, v in enumerate(words)
                       if all(t*k <= val < base-t*k for val in v))
    print(f"小表 {len(pts)} 点、{len(rows)} 条迹。同步更新的非空规模为 {history}。")
    return words, rows, pos, gates


def check_prefixes(words, rows, pos, gates, base, copies):
    rng = Random(36118)
    count = 0
    for axis in (0, 1):
        view = words if not axis else [v[::-1] for v in words]
        cuts = sorted({p[axis] for p in pos.values()} | {p[axis] for p in gates})
        for cut in cuts:
            candidates = sorted((view[i], i) for i in range(len(words)) if gates[i][axis] >= cut)
            if not candidates:
                continue
            first = candidates[0][0]
            old = {p for p, xy in pos.items() if xy[axis] < cut and rng.randrange(4) != 0}
            unique = defaultdict(set)
            for word, i in candidates[1:]:
                j = next(k for k, (a,b) in enumerate(zip(first, word)) if a != b)
                hits = 0
                for index, z in enumerate(rows[i]):
                    slot = index//copies if not axis else len(word)-1-index//copies
                    if z not in old:
                        continue
                    assert slot <= j
                    if slot < j:
                        assert z not in unique[j]
                        unique[j].add(z)
                    else:
                        hits += 1
                assert hits <= copies
            count += 1
    print(f"正、反两种次序共检查 {count} 个截面，每一分组的早期位置均无重复收费。")


def check_entropy():
    # 逐个枚举小表的标签子族与每个点库。幂比较和条件纤维度乘积均只用整数。
    words = list(product(range(2), repeat=3))
    rows = [{point_of(v, j, 0) for j in range(3)} for v in words]
    points = sorted(set.union(*rows))
    masks = [sum(1 << points.index(z) for z in row) for row in rows]
    nontrivial = 0
    for flags in range(1, 1 << len(words)):
        take = [i for i in range(len(words)) if flags >> i & 1]
        f = len(take)
        deg = Counter(z for i in take for z in rows[i])
        assert prod(val**val for val in deg.values()) <= f**f
        cover = 0
        for i in take:
            cover |= masks[i]
        for a in range(1, 1 << len(points)):
            mass = min((a & masks[i]).bit_count() for i in take)
            if mass:
                size = (a & cover).bit_count()
                assert size**mass >= mass**mass * f**(mass-1)
                nontrivial += 1
    print(f"无序点库幂不等式逐一通过 {nontrivial} 个非空重覆盖组合。")


def check_ends(rows, pos, gates):
    rng = Random(36452)
    checks = 0
    for axis in (0, 1):
        fibres = defaultdict(set)
        for z, xy in pos.items():
            fibres[xy[axis]].add(z)
        for _ in range(4):
            samples = {a:{z for z in pool if rng.randrange(4)} for a, pool in fibres.items()}
            for row, cuts in zip(rows, gates):
                hit = defaultdict(list)
                for z in row:
                    a = pos[z][axis]
                    if z in samples[a]:
                        hit[a].append(pos[z][1-axis])
                for a, heights in hit.items():
                    above = [pos[z][1-axis] for z in samples[a] if pos[z][1-axis] < cuts[1-axis]]
                    assert max(heights) == max(above)
                    checks += 1
    print(f"任取列、行子样本的最高命中点共复核 {checks} 项。")


def check_large():
    # 只核验符号构造的计数与具体路径，不展开指数张表。
    b, H, w, k, D, B = 2**20, 128, 20, 4, 100, 80
    s, r = 3*H, 3*H*w
    n, m, t = r*b**(s-1), b**s, b//(4*k)
    side = b-2*k*(t-1)
    assert n*b == m*r and w < F(r, 128) and 2*k*t < b
    assert side >= D and 32*w*side**(2*H-1) > (B-65)*r
    v = tuple(k*t+(i*317) % (b-2*k*t) for i in range(s))
    for j in range(0, s, 7):
        j2 = (j+1) % s
        u = list(v)
        u[j] -= k
        u = tuple(u)
        assert point_of(v, j, 0) == point_of(u, j, 0)
        assert point_of(v, j2, 0) != point_of(u, j2, 0)
        if j < H:
            assert prefix_time(u, s, b) < prefix_time(v, H, b)
    prev = list(v)
    prev[H-1] -= 1
    prev = tuple(prev)
    y = prefix_time(prev[::-1], 0, b)
    x = prefix_time(prev, s-1, b)
    assert prefix_time(v, H-1, b) < x < prefix_time(v, H, b)
    assert y < prefix_time(v[::-1], s, b)
    print(f"正式参数的压缩核验通过。每迹 {r} 点，两迹最大交 {w}，归纳保证至少 {t} 轮。")


def check_shallow():
    rng = Random(36119)
    checked = 0
    for _ in range(120):
        n = rng.randrange(6, 31)
        limit = rng.randrange(1, n+1)
        order = list(range(n))
        rng.shuffle(order)
        contents = [[]]
        active = [0]
        boundaries = []
        tuples = {(0,)}
        prefixes = []
        for x in order:
            i = bisect_right(boundaries, x)
            ident = active[i]
            insort(contents[ident], x)
            if len(contents[ident]) == 2*limit:
                left, right = contents[ident][:limit], contents[ident][limit:]
                active[i:i+1] = [len(contents), len(contents)+1]
                boundaries.insert(i, right[0])
                contents.extend((left, right))
            for start in range(len(active)):
                for span in range(1, min(3, len(active)-start)+1):
                    tuples.add(tuple(active[start:start+span]))
            prefixes.append(tuple(active))
        pools = {t: set().union(*(contents[i] for i in t)) for t in tuples}
        assert sum(map(len, pools.values())) <= 240*n
        prev = []
        for x, active_at_time in zip(order, prefixes):
            insort(prev, x)
            index = {z:i for i,c in enumerate(active_at_time) for z in contents[c] if z in prev}
            for i in range(len(prev)):
                for size in range(1, min(limit, len(prev)-i)+1):
                    hit = prev[i:i+size]
                    t = active_at_time[index[hit[0]]:index[hit[-1]]+1]
                    assert len(t) <= 3 and set(hit) <= pools[t] and len(pools[t]) <= 6*limit
                    checked += 1
    print(f"三边矩形覆盖逐一核对 {checked} 条浅迹，包含容量一和插入后分裂的边界。")


def check_geometry():
    rng = Random(36120)
    accepted = 0
    for _ in range(6000):
        a = F(rng.randrange(100, 200), 100)
        b = F(rng.randrange(8, 120))
        ax = a*F(rng.randrange(80, 98), 100)
        ay = F(rng.randrange(1, 31), 128)*b
        if not ay > b*(1-ax/a):
            continue
        vx = F(rng.randrange(int(ax*100)+1, 200), 100)
        vb = F(rng.randrange(4, 135))
        if not (4*ay <= vb and ay > vb*(1-ax/vx)):
            continue
        rx = (a+ax)/2
        ry = (ay + b*(1-rx/a))/2
        assert ax < rx < a and 0 < ry < ay and b*(1-rx/a) < ry < b/4
        assert a*(1-vb/(4*b)) < rx < a and ry < vb/4
        accepted += 1
    assert accepted > 100
    print(f"真实闭顶的共享枢点与窄矩形包含关系通过 {accepted} 组有理数核验。")


def check_rank_sums():
    rng = Random(36121)
    calls = 0
    ties = 0
    for _ in range(50):
        pts = sorted({(rng.randrange(18), rng.randrange(13)) for _ in range(55)})
        family = []
        for _ in range(48):
            a, top = rng.randrange(6, 20), rng.randrange(4, 14)
            slope, intercept = rng.randrange(1, 7), rng.randrange(2, 42)
            closed = bool(rng.randrange(2))
            at_top = lambda y: y < top or (closed and y == top)
            hits = {p for p in pts if p[0] < a and at_top(p[1])
                    and p[1] + slope*p[0] > intercept}
            witnesses = {p for p in sorted(hits) if rng.randrange(4) != 0}
            family.append((a, top, closed, hits, witnesses))
        blocks = [pts]
        for block in blocks:
            if len(block) > 1:
                mid = len(block)//2
                blocks.extend((block[:mid], block[mid:]))
            for axis in (0, 1):
                points = sorted(block, key=lambda p: (p[axis], p[1-axis]))
                k = 3
                active = [0]*(len(points)+1)
                direct_sum = F(0)
                for a, top, closed, hits, witnesses in family:
                    allowed = [p[0] < a if axis == 0 else
                               p[1] < top or (closed and p[1] == top) for p in points]
                    h = sum(allowed)
                    assert allowed == [True]*h+[False]*(len(points)-h)
                    ranks = [i for i, p in enumerate(points, 1) if p in witnesses]
                    if len(ranks) < k:
                        continue
                    first = ranks[k-1]
                    assert first <= h
                    direct_sum += sum((F(1, j) for j in range(first, h+1)), F(0))
                    seen = 0
                    for j, p in enumerate(points, 1):
                        seen += p in witnesses
                        if j <= h and seen >= k:
                            active[j] += 1
                            assert first <= j <= h
                            if j < len(points) and points[j][axis] == p[axis]:
                                ties += 1
                        if p in hits:
                            assert j <= h
                assert direct_sum == sum((F(count, j) for j, count
                                          in enumerate(active[1:], 1)), F(0))
                calls += 1
    assert ties > 0
    print(f"局部秩调和求和在 {calls} 个区间与轴的组合上吻合，含 {ties} 次并列组内截断。")


if __name__ == "__main__":
    data = explicit_table(9, 1, 2, 3, 1, 80)
    check_prefixes(*data, 9, 2)
    check_ends(*data[1:])
    data = explicit_table(3, 2, 1, 2, 1, 80)
    check_prefixes(*data, 3, 1)
    check_entropy()
    check_large()
    check_shallow()
    check_geometry()
    check_rank_sums()
