"""用整数重算三项筛选、两轮条带、来源退出和公共前缀化简。"""

from bisect import bisect_left, bisect_right
from collections import Counter, defaultdict
from fractions import Fraction as F
from math import isqrt
from random import Random


def certify_table(stages, g, prime, degree, neighbors, budget):
    r = 12 * g
    assert prime > g >= max(11, 4 * neighbors)
    assert not any(prime % j == 0 for j in range(2, isqrt(prime) + 1))
    h = (budget - 65) * r // 32 + 1
    assert degree <= prime and g * prime >= h > 0
    # 三种点使用不同编码空间，私有点直接按数量补足。
    roots = []
    anchor_x, partner_x = {}, {}
    anchor_to_root, partner_to_root = defaultdict(list), defaultdict(list)
    for i in range(1, stages + 1):
        for a in range(prime):
            for b in range(prime):
                q = len(roots)
                anchors, partners = [], []
                for j in range(g):
                    e = i - j
                    x = ((e + g) * prime + (a + i*e) % prime) * prime + b
                    y = (i * g + j) * prime + (a*j + b) % prime
                    anchors.append(x)
                    partners.append(y)
                    anchor_x[x], partner_x[y] = 8*e + 1, 8*i + 6
                    anchor_to_root[x].append(q)
                    partner_to_root[y].append(q)
                median = sorted(anchor_x[x] for x in anchors)[(g-1)//2]
                roots.append((i, tuple(anchors), tuple(partners), median, 8*i+4, 8*i+8))
    assert len(anchor_x) == (stages + g - 1) * prime**2
    assert len(partner_x) == stages*g*prime
    assert all(len(vs) == prime for vs in partner_to_root.values())
    # 同一对标签在全部非私有点上至多相遇一次。逐根复核避免存储平方张表。
    for q, (_, anchors, partners, _, cut, gate) in enumerate(roots):
        assert all(anchor_x[x] < cut for x in anchors)
        assert all(cut < partner_x[y] < gate for y in partners)
        counts = Counter(v for x in anchors for v in anchor_to_root[x] if v != q)
        counts.update(v for y in partners for v in partner_to_root[y] if v != q)
        assert max(counts.values(), default=0) <= 1
    for labels in anchor_to_root.values():
        assert all(roots[u][5] <= roots[v][4] for u, v in zip(labels, labels[1:]))

    live = set(range(len(roots)))
    history, pools, fronts, widths = [], [], [], []
    expected_l, expected_j = 1, stages
    while live:
        history.append(live)
        degrees = Counter(y for q in live for y in roots[q][2])
        high = {y for y, k in degrees.items() if k >= degree}
        pools.append(high)
        assert high
        coords = sorted(partner_x[y] for y in high)
        fronts.append(coords[0])
        ranks = {}
        for x, edges in anchor_to_root.items():
            current = [q for q in edges if q in live]
            for rank, q in enumerate(current):
                ranks[q, x] = (rank, len(current)-rank-1)
        nxt = set()
        for q in live:
            _, anchors, partners, median, cut, _ = roots[q]
            # 高次数点都是伙伴。在该开区间内本标签没有伙伴或其他同类真点。
            negative_count = bisect_left(coords, cut) - bisect_right(coords, median)
            if (2*sum(y in high for y in partners) >= g and
                    2*sum(min(ranks[q, x]) >= neighbors for x in anchors) >= g and
                    negative_count >= h):
                nxt.add(q)
        expected_l += neighbors
        expected_j -= neighbors
        assert nxt == {q for q, row in enumerate(roots) if expected_l <= row[0] <= expected_j}
        live = nxt
    assert len(history) == (stages + 2*neighbors - 1)//(2*neighbors)
    for t in range(1, len(history)):
        assert fronts[t-1] < fronts[t]
        assert sum(partner_x[y] < fronts[t] for y in pools[t-1]) >= h
        assert all(roots[q][4] > fronts[t-1] for q in history[t])
    for t in range(2, len(history)):
        z = next(y for y in pools[t] if partner_x[y] == fronts[t])
        sources = [q for q in partner_to_root[z] if q in history[t]][:degree]
        anchor_union = [x for q in sources for x in roots[q][1]]
        assert len(set(anchor_union)) == len(anchor_union) == degree*g
        for q in sources:
            good = 0
            for x in roots[q][1]:
                candidates = [v for v in anchor_to_root[x] if v in history[t-1]]
                prev = [v for v in candidates if roots[v][5] <= roots[q][4]]
                later = [v for v in candidates if roots[q][5] <= roots[v][4]]
                if min(len(prev), len(later)) < neighbors:
                    continue
                good += 1
                marked = [y for v in prev[-neighbors:] for y in roots[v][2]]
                assert len(set(marked)) == g*neighbors
                assert all(fronts[t-2] < partner_x[y] < fronts[t] for y in marked)
                retired = set(marked) & pools[t-2]
                assert 2*len(retired) >= g*neighbors and not retired & pools[t]
                earlier_sources = {v for y in retired for v in partner_to_root[y] if v in history[t-2]}
                if t+1 < len(history):
                    assert earlier_sources.isdisjoint(history[t+1])
                if t >= 3:
                    short = {v for v in earlier_sources if roots[v][5] <= fronts[t]}
                    long = earlier_sources - short
                    assert all(fronts[t-3] < partner_x[y] <= fronts[t]
                               for v in short for y in roots[v][2])
                    assert all(roots[v][4] < fronts[t] < roots[v][5] for v in long)
                    assert len({p for v in long for p in roots[v][1]}) == g*len(long)
            assert 2*good >= g
        widths.append(sum(fronts[t-2] < u <= fronts[t] for u in partner_x.values()))
    w = g // 4
    i0 = 1 + (stages-w)//2
    old = {x for x, u in anchor_x.items() if 8*(i0+w-g)+1 <= u <= 8*i0+1}
    cohort = [row for row in roots if i0 <= row[0] < i0+w]
    assert len(old) == (g-w+1)*prime**2 and len(cohort) == w*prime**2
    assert all(max(anchor_x[x] for x in a if x in old) < gate and
               len(old.intersection(a)) == g-w+1 for _, a, _, _, _, gate in cohort)
    # 从实际行重新投影两个相邻出生层，沿两份匹配交替走，检查全部顶点在同一环。
    matchings = []
    for i in (i0, i0+1):
        edges = {}
        for stage, anchors, *_ in roots:
            if stage != i or anchors[0] % prime:
                continue
            left, = [x for x in anchors if anchor_x[x] == 8*(i0-1)+1]
            right, = [x for x in anchors if anchor_x[x] == 8*i0+1]
            edges[left] = right
        assert len(edges) == len(set(edges.values())) == prime
        matchings.append(edges)
    first, second = matchings
    reverse = {v:k for k, v in second.items()}
    start = next(iter(first))
    seen, current = set(), start
    while current not in seen:
        seen.add(current)
        current = reverse[first[current]]
    assert current == start and len(seen) == prime
    assert len(set(first.items()) | set(second.items())) == 2*prime
    n = len(anchor_x) + len(partner_x) + len(roots)*(r-2*g)
    print(f"抽象表共 {n} 点、{len(roots)} 条标签、{stages} 个阶段。"
          f"实际删空用 {len(history)} 轮。小交、旧点库和 {len(widths)} 条两轮坐标带已核对。"
          f"两列抽出 {2*prime} 环，超过几何容量 {2*prime-1}。")


def check_wedges():
    rng = Random(830179)
    trials = [0, 0]
    for closed in (False, True):
        scale = 4 if closed else 1
        for _ in range(120):
            pts = [(rng.randrange(1, 25), rng.randrange(1, 25)) for _ in range(65)]
            for a, b in [(rng.randrange(3, 28), rng.randrange(3, 85)) for _ in range(14)]:
                for axis in (0, 1):
                    cut = rng.randrange(1, a+1) if axis == 0 else rng.randrange(1, b//scale+1) if b >= scale else 0
                    for x, y in pts:
                        if (x, y)[axis] >= cut:
                            continue
                        top = scale*y <= b if closed else y < b
                        slant = b*x+a*y > a*b
                        hit = x < a and top and slant
                        wedge = (top if axis == 0 else x < a) and slant
                        assert hit == wedge
                        trials[axis] += 1
    print(f"真实开顶与闭顶三角形的前缀楔形等式沿两轴分别通过 {trials[0]}、{trials[1]} 次整数检查。")


def check_real_crossing():
    # 相邻切线的间隙保护每条查询的私有点，共享点严格位于共同截面左侧。
    r, g, size = 132, 11, 19
    x0, z, front = F(5, 4), (F(4, 3), F(1, 8)), F(65, 48)
    step = F(1, 10000)
    data = {z}
    queries = []
    for i in range(1, size+1):
        u = i*step
        s = 2+2*u
        b = s*x0+F(1, 4)+u*u
        private = []
        for j in range(1, r):
            x = x0+u+step*F(2*j-r, 20*r)
            private.append((x, b-s*x+step*step/20))
        data.update(private)
        queries.append((s, b, private))
    anchor_union = set()
    for s, b, private in queries:
        for closed in (False, True):
            actual = {p for p in data if s*p[0] < b and s*p[0]+p[1] > b and
                      (4*p[1] <= b if closed else p[1] < b)}
            assert actual == set(private) | {z}
        anchors, middle = private[:g], private[g:2*g]
        partners = private[-g+1:] + [z]
        cut = middle[(r-1)//128][0]
        assert cut < z[0] < front < b/s and all(cut < x < b/s for x, _ in partners)
        assert max(s*x+y for x, y in anchors) <= min(s*x+y for x, y in middle)
        assert anchor_union.isdisjoint(anchors)
        anchor_union.update(anchors)
    print(f"真实有理数实例共 {len(data)} 点。{size} 条跨同一截面的来源只共享一个伙伴，"
          f"两种顶门均保留全部真迹，合计 {len(anchor_union)} 个指定枢点互不重复。")


def check_lifetime_cost():
    rng = Random(38241)
    for _ in range(200):
        degree = rng.randrange(2, 9)
        rows = [set(rng.sample(range(50), 8)) for _ in range(85)]
        alive = list(range(len(rows)))
        charges = Counter()
        while alive:
            counts = Counter(z for q in alive for z in rows[q])
            low = {q for q in alive if 2*sum(counts[z] < degree for z in rows[q]) > len(rows[q])}
            charges.update(z for q in low for z in rows[q] if counts[z] < degree)
            # 另外两种失败可以同时删去其他标签，退出后再重算伙伴次数。
            discard = low | set(rng.sample(alive, min(len(alive), rng.randrange(2, 9))))
            alive = [q for q in alive if q not in discard]
        assert max(charges.values(), default=0) < degree
    print("低伙伴次数失败的全程收费已在 200 张分批退出的表上复核。")


def check_chain_ends():
    rng = Random(181299)
    seen = 0
    for closed in (False, True):
        for _ in range(65):
            chains = []
            for j in range(2):
                heights = sorted(rng.sample(range(2, 36), 9))
                chains.append([(2*t+j+1, h) for t, h in enumerate(heights)])
            states = set()
            for a in (19, 22, 35):
                for b in range(1, 160):
                    tops = []
                    for chain in chains:
                        prefix = [(x, y) for x, y in chain if (4*y <= b if closed else y < b)]
                        trace = [(x, y) for x, y in prefix if x < a and b*x+a*y > a*b]
                        if trace:
                            assert trace[-1] == prefix[-1]
                            tops.append(trace[-1][1])
                    if len(tops) == 2:
                        states.add(tuple(tops))
            pairs = sorted(states)
            assert all(z[1] <= w[1] for z, w in zip(pairs, pairs[1:]))
            assert len(states) <= sum(map(len, chains))-1
            seen += len(states)
    print(f"两条单调链的最高命中点共核对 {seen} 个非空状态。")


def check_unordered_pool():
    for g, prime in ((13, 17), (17, 101), (17, 347), (24, 613)):
        m = min(prime, g*g)
        w = g//4
        cohorts = range(w-g+1, 2)
        counts = []
        for e in cohorts:
            values = {(a+i*e) % prime for i in range(1, w+1) for a in range(m)}
            counts.append(len(values))
        assert len(counts) == g-w+1 and max(counts) <= 3*m
        assert sum(counts) <= 3*g*m
    print("无序局部点库的四组取模计数通过，覆盖素数位于组长平方两侧的情形。")


if __name__ == "__main__":
    check_wedges()
    check_real_crossing()
    check_lifetime_cost()
    check_chain_ends()
    check_unordered_pool()
    certify_table(37, 11, 13, 3, 2, 80)
    certify_table(22, 13, 17, 7, 3, 90)
