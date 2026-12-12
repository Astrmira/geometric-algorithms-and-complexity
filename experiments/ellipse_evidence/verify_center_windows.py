"""用有理数复核笔记 36e 的局部匹配证书、两路归组和逐点反例。"""

from collections import Counter, defaultdict
from bisect import bisect_left, bisect_right
from fractions import Fraction as F
from itertools import combinations, product
from random import Random

from certify_curtain_lp import certify, rational_pool_fixture
from verify_curtain_runs import gates, inside
from verify_median_gap import build_dispersed
from verify_predecessor_duals import center_counts, contains


def anchor(interval, size):
    """返回平衡二叉搜索树中区间内深度最小的整数。"""
    a, b = interval
    assert 0 <= a <= b < size
    l, h = 0, size - 1
    while l <= h:
        z = (l + h) // 2
        if z < a:
            l = z + 1
        elif z > b:
            h = z - 1
        else:
            return z
    raise AssertionError('区间必须有锚点')


def cover(edges):
    """增广匹配后从未匹配左点出发，返回等大的点覆盖及匹配。"""
    adj = defaultdict(set)
    for x, y in edges:
        adj[x].add(y)
    right = {}

    def augment(x, seen):
        for y in sorted(adj[x]):
            if y not in seen:
                seen.add(y)
                if y not in right or augment(right[y], seen):
                    right[y] = x
                    return True
        return False

    for x in sorted(adj):
        augment(x, set())
    matching = {(x, y) for y, x in right.items()}
    left_seen = set(adj) - set(right.values())
    todo = list(left_seen)
    right_seen = set()
    while todo:
        x = todo.pop()
        for y in adj[x]:
            if (x, y) not in matching and y not in right_seen:
                right_seen.add(y)
                assert y in right
                if right[y] not in left_seen:
                    left_seen.add(right[y])
                    todo.append(right[y])
    hit = ({(0, x) for x in set(adj) - left_seen}
           | {(1, y) for y in right_seen})
    assert len(hit) == len(matching)
    assert all((0, x) in hit or (1, y) in hit for x, y in edges)
    assert len({x for x, _ in matching}) == len({y for _, y in matching}) == len(matching)
    return hit, matching


def disjoint(a, b):
    return a[1] < b[0] or b[1] < a[0]


def independent(windows):
    """小输入用子集穷举独立计算两轴同时不交的最大条数。"""
    win = list(windows)
    for k in range(len(win), 0, -1):
        for sub in combinations(win, k):
            if all(disjoint(i[0], j[0]) and disjoint(i[1], j[1])
                   for i, j in combinations(sub, 2)):
                return k
    return 0


def rank_windows(points, labels, chosen, ranks, horn, compressed=True):
    """在两种秩轴上取得见证分位数和锚点。"""
    m = len(labels)
    height_order = sorted(range(m), key=lambda i: (labels[i][1], labels[i][0], i))
    Y = {q: k for k, q in enumerate(height_order)}
    stride = (min(map(len, chosen.values()))+3)//4
    grids = []
    for i in (0, 1):
        coords = sorted(ranks[p][i] for p in points)
        grid = sorted({z for z in coords[stride-1::stride] if z < m})
        grids.append(grid if compressed else list(range(m)))
    windows, cores, edges = {}, {}, {}
    for q, pts in chosen.items():
        assert pts and all(inside(p, labels[q], horn) for p in pts)
        k = (3 * len(pts) + 3) // 4 - 1
        u, v = (sorted(ranks[p][i] for p in pts)[k] for i in (0, 1))
        windows[q] = ((u, q), (v, Y[q]))
        zz = []
        for w, g in zip(windows[q], grids):
            lo, hi = bisect_left(g, w[0]), bisect_right(g, w[1])-1
            assert lo <= hi
            zz.append(g[anchor((lo, hi), len(g))])
        edges[q] = tuple(zz)
        cores[q] = {p for p in pts if ranks[p][0] <= u and ranks[p][1] <= v}
        assert 2 * len(cores[q]) >= len(pts)
    return windows, cores, edges, Y


def fractional_supports(points, labels, chosen, ranks, horn):
    """把同一数据点和锚点能服务的全部真实标签合并为一个支撑集。"""
    _, _, edges, _ = rank_windows(points, labels, chosen, ranks, horn)
    counts = Counter()
    for p in points:
        by_group = defaultdict(list)
        for q in sorted(chosen):
            if not inside(p, labels[q], horn):
                continue
            for i, z in enumerate(edges[q]):
                if ranks[p][i] <= z:
                    by_group[i, z].append(q)
        counts.update(tuple(qs) for qs in by_group.values())
    return counts


def certificate(points, labels, chosen, ranks, horn, compressed=True):
    """只用真实见证算匹配以及每个锚点的实际数据域。"""
    windows, cores, edges, Y = rank_windows(points, labels, chosen, ranks, horn, compressed)
    incident = defaultdict(list)
    for q in chosen:
        for p in cores[q]:
            incident[p].append(q)
    votes = defaultdict(lambda: [set(), set()])
    values = {}
    for p, qs in incident.items():
        hit, mat = cover({edges[q] for q in qs})
        values[p] = len(mat)
        for q in qs:
            x, y = edges[q]
            i = 0 if (0, x) in hit else 1
            assert (i, edges[q][i]) in hit
            votes[q][i].add(p)
    groups = defaultdict(dict)
    for q, pts in chosen.items():
        i = int(len(votes[q][1]) > len(votes[q][0]))
        needed = votes[q][i]
        assert 4 * len(needed) >= len(pts)
        groups[i, edges[q][i]][q] = needed
    cost = 0
    for (i, z), members in groups.items():
        domain = set.union(*members.values())
        cost += len(domain)
        for q in members:
            for p in domain:
                gx, gy, slant = gates(p, labels[q], horn)
                assert ranks[p][i] <= z <= (q, Y[q])[i]
                assert (gx, gy)[i]
                assert inside(p, labels[q], horn) == ((gy, gx)[i] and slant)
    assert cost <= sum(values.values())
    return windows, cores, values, cost


def construction(J, h):
    """生成 J 组尖角；只有公共点同时属于多条目标迹。"""
    r, K, x0 = 2*h+1, 8**(h+4), F(3, 2)
    p0 = (x0, F(1))
    vs = [F(1, 16*8**t) for t in range(1, h+1)]
    wmin = F(1, 16*8**(J*h))
    rows = []
    for i in range(J):
        s = F(K**(J-i))
        a = x0 + 1/(8*s)
        H = s*a/4
        upper = {(a-v, 2*s*v) for v in vs}
        ws = [v/8**(i*h) for v in vs]
        lower = {(a-w/(2*s), w) for w in ws}
        rows.extend([(('T', i), a, H, upper | lower | {p0}),
                     (('B', i), 1+F(i+1, 16*J), H/2, set()),
                     (('U', i), a-wmin/(8*s), wmin/8, set())])
    rows.sort(key=lambda row: row[1])
    gap = min(rows[k+1][1]-rows[k][1] for k in range(len(rows)-1))
    smin = min(4*H/a for _, a, H, _ in rows)
    start = min(smin*gap/8, min(H for _, _, H, _ in rows)/8)
    serial = 0
    for (kind, _), a, H, own in rows:
        if kind != 'T':
            s = 4*H/a
            for _ in range(r):
                y = start/8**serial
                serial += 1
                own.add((a-y/(2*s), y))
    return rows, p0


def check_obstruction(J, h):
    r = 2*h+1
    rows, p0 = construction(J, h)
    labels = [(a, 4*H) for _, a, H, _ in rows]
    keys = [name for name, *_ in rows]
    own = [S for *_, S in rows]
    pts = set.union(*own)
    assert len(pts) == 1+J*(3*r-1)
    guards = {p: (p[0], p[1]/(16 if p == p0 else 4)) for p in pts}
    spans = sorted((g[1], p[1]) for p, g in guards.items())
    assert all(a[1] < b[0] for a, b in zip(spans, spans[1:]))
    guarded = pts | set(guards.values())
    assert len(guarded) == 2*len(pts)
    for q, S in enumerate(own):
        assert len(S) == r
        assert {p for p in guarded if inside(p, labels[q], True)} == S
        for u, v in combinations(S, 2):
            lo, hi = sorted((u,v), key=lambda p: p[1])
            assert lo[1] < guards[hi][1] < hi[1]
        a, b = labels[q]
        intervals = sorted((a-y*a/b, x) for x, y in S)
        assert all(h1 <= l2 for (_, h1), (l2, _) in zip(intervals, intervals[1:]))
    assert max(len(a & b) for a, b in combinations(own, 2)) == 1
    prev, groups, _, _, ranks = center_counts(guarded, labels)
    targets = {keys.index(('T', i)): own[keys.index(('T', i))] for i in range(J)}
    bx = {}
    for q in targets:
        _, i = keys[q]
        A, B = prev[q]
        assert (keys[A], keys[B]) == (('U', i), ('B', i))
        box, = [bb for bb, qs in groups.items() if q in qs]
        bx[q] = box
        assert all(contains(box, *ranks[p]) for p in own[q])
        # 直接检查两个首个可行段均不覆盖这些点。
        hy = sorted(range(len(keys)), key=lambda j: (labels[j][1], labels[j][0], j))
        for p in own[q]:
            s, t = ranks[p]
            assert any(not gates(p, labels[j], True)[1] for j in range(s, q+1))
            assert any(not gates(p, labels[j], True)[0] for j in hy[t:hy.index(q)+1])
    assert len(set(bx.values())) == J
    for compressed in (False, True):
        wins, cores, mu, cost = certificate(guarded, labels, targets, ranks, True, compressed)
        assert cores == targets
        for q, j in combinations(targets, 2):
            assert all(disjoint(wins[q][i], wins[j][i]) for i in (0, 1))
        assert mu[p0] == J and sum(mu.values()) == cost == J*r
    return len(guarded), r, J, sum(mu.values())


def check_small():
    rnd = Random(3605)
    # 全部 3 乘 3 二分图，包含空图和需要混合覆盖的图。
    universe = list(product(range(3), repeat=2))
    for mask in range(1 << len(universe)):
        es = {e for i, e in enumerate(universe) if mask >> i & 1}
        cover(es)
    for m in range(1, 41):
        paths = {}
        for z in range(m):
            a, b = 0, m-1
            path = set()
            while a <= b:
                c = (a+b)//2
                path.add(c)
                if z == c:
                    break
                if z < c:
                    b = c-1
                else:
                    a = c+1
            paths[z] = path
        for a, b in combinations(range(m+1), 2):
            v = anchor((a,b-1), m)
            assert all(v in paths[z] for z in range(a,b))
        for _ in range(10):
            ws = [tuple(tuple(sorted((rnd.randrange(m), rnd.randrange(m))))
                        for _ in (0,1)) for _ in range(7)]
            _, matching = cover({tuple(anchor(w,m) for w in pair) for pair in ws})
            nu = independent(ws)
            assert nu <= len(matching) <= 2*m.bit_length()*nu
    # 附加含并列参数和边界点的测试，两种顶边均直接与原谓词比对。
    labels = [(F(a,4), F(b,2)) for a in range(4,9) for b in range(1,10)]
    pts = [(F(a,8), F(b,8)) for a in range(1,17) for b in range(1,25)]
    for horn in (True, False):
        *_, ranks = center_counts(pts, labels, horn)
        traces = {i: {p for p in pts if inside(p,T,horn)} for i,T in enumerate(labels)}
        certificate(pts, labels, {i:s for i,s in traces.items() if s}, ranks, horn)


def check_fractional():
    """固定两张有理几何表，独立核对分数成本的正反两份证书。"""
    pts, hs, _ = build_dispersed()
    for (points, labels), expected in (
        ((pts, sorted((a,4*h) for a,h in hs)), 143),
        (rational_pool_fixture(), 63),
    ):
        *_, ranks = center_counts(points, labels)
        D = {i: {p for p in points if inside(p, t, True)} for i,t in enumerate(labels)}
        h = F(min(map(len,D.values())), 2)
        ss = fractional_supports(points, labels, D, ranks, True)
        shared, = [S for S in ss if len(S) > 1]
        assert len(shared) == 2 and ss[shared] == 1
        w = {S: (1 if len(S)>1 else h-int(S[0] in shared)) for S in ss}
        cost = certify(ss, [h]*len(D), w, [1]*len(D))
        assert cost == expected
        print(f'{len(points)} 点实例的固定锚点分数成本为 {cost}，'
              f'每条两轴总需求为 {h}，原始方案与对偶证书相等。')


if __name__ == '__main__':
    check_small()
    check_fractional()
    print('通过全部 512 个三乘三二分图、区间树祖先检查、双轴不交对照及开闭顶边测试。')
    for J, h in ((2, 4), (5, 8), (12, 8), (6, 20)):
        n, r, peak, total = check_obstruction(J, h)
        print(f'有理尖角核验通过：{n} 点，{3*J} 条代表，每迹 {r} 点；'
              f'公共点匹配数 {peak}，目标族局部匹配数之和 {total}。')
