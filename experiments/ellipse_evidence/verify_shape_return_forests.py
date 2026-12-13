"""用有理数和有限次序表核验 38jc 至 38jh。各类样例分别检验对应引理的假设。"""

from collections import defaultdict
from fractions import Fraction as Q
from itertools import permutations, product
from math import isqrt
from random import Random


def sign(value):
    return (value > 0) - (value < 0)


def check_shapes(start, side, count=8, ratio=4096):
    """在真实单位圆的两侧插值。独立检验异号候选、同名次序、三角形符号和角区间。"""
    a = [Q(ratio**(2 * i + 1)) for i in range(count)]
    b = [r * ratio for r in a]
    step = 1 / (b[-1] * ratio**3)
    u = [Q(2**i) for i in range(count)]
    unit = Q(1, 2**32)

    def point(t):
        p = start + step * t
        return 2 * p / (1 + p**2), (1 - p**2) / (1 + p**2)

    def interpolate(first, second, third, c):
        x, y = zip(*(point(t) for t in (first, second, third)))
        m = (y[1] - y[0]) / (x[1] - x[0])
        bend = ((y[2] - y[1]) / (x[2] - x[1]) - m) / (x[2] - x[0])
        linear = m - bend * (x[0] + x[1])
        constant = y[0] - x[0] * (linear + x[0] * bend)
        # 令 Q_v-Q_w 为纵坐标与插值抛物线之差的常数倍。
        vertical = side * c
        v = (c, 1 - vertical * bend, -vertical * linear, -1 - vertical * constant)
        assert abs(v[1] - 1) < Q(1, 1000) and v[3] < 0
        for t in (first, second, third):
            assert implicit(v, t) == 0
        return v

    def implicit(v, t):
        c, gamma, linear, constant = v
        x, y = point(t)
        assert y * 2 + side * c > 0
        return (gamma - 1) * x**2 + side * c * y + linear * x + constant + 1

    def slope(v):
        return (v[1] - 1) / v[0]

    targets = [interpolate(-u[i], a[i], b[i], -unit) for i in range(count)]
    # 早名样例仅检验形状读数与参考处的符号，不假设插值已实现整张配对表。
    early = [interpolate(-2 * u[i], 8 * a[i], b[i] / 2, -2 * unit) for i in range(count)]
    opposite = [interpolate(2 * a[i], 64 * a[i], 10000 * b[-1], unit) for i in range(count)]
    marks = [r for i in range(count) for r in (a[i] / 4, 2 * b[i])]
    assert all(implicit(v, p) > 0 for v in targets + early + opposite for p in marks)
    for guard in (1024 * b[-1], 1025 * b[-1]):
        assert all(implicit(v, guard) > 0 for v in targets + early + opposite)
    x0, y0 = point(0)
    base = side / (2 * y0**3)
    assert x0 * side >= 0 and point(10000 * b[-1])[0] * side > 0
    slopes = list(map(slope, targets))

    def determinant(i, v):
        return v[1] - 1 - slopes[i] * v[0]

    def divided(first, middle, last):
        x, y = zip(*(point(t) for t in (first, middle, last)))
        return -side * ((y[2] - y[1]) / (x[2] - x[1])
                        - (y[1] - y[0]) / (x[1] - x[0])) / (x[2] - x[0])

    angular = differences = matrix = derivatives = 0
    p = marks[0]
    xp, yp = point(p)
    for i, v in enumerate(targets):
        s = slopes[i] - base
        assert s > 0 and 0 < slope(early[i]) - base < s
        if i:
            assert slope(early[i]) - base > 32 * (slopes[i-1] - base)
        for j in range(count):
            assert sign(determinant(i, targets[j])) == sign(i - j)
            assert sign(determinant(i, early[j])) == (1 if i >= j else -1)
            angular += 1

        # 直接读取 P 处导数和未经修正的二次项，逐一检查真实候选的符号。
        c, gamma, linear, _ = v
        lead = 1 - gamma + side * c / (2 * yp**3)
        initial = 2 * (gamma - 1) * xp + linear - side * c * xp / yp
        assert initial > 0 and lead > 0
        assert 0 < initial / lead < point(a[i])[0] - xp
        for j in range(count):
            t = 16 * a[j]
            x, _ = point(t)
            assert sign(initial - lead * (x - xp)) == (1 if j < i else -1)
            derivatives += 1
            assert implicit(targets[j], t) < 0 and implicit(opposite[j], t) < 0
            if j < i:
                low = divided(p, t, a[i] / 4)
                assert 0 < low - base < s / 2
                assert determinant(i, targets[j]) > unit * s / 2
                differences += 1
            high = divided(p, t, 1024 * b[-1])
            assert high - base > 16 * s and determinant(i, opposite[j]) > 0
            differences += 1
            matrix += 1
    # 把首标改到第二根约一半处，首次用途的导数不再为正。这个符号不能无条件外推。
    xp, yp = point(a[0] / 2)
    c, gamma, linear, _ = targets[0]
    assert 2 * (gamma - 1) * xp + linear - side * c * xp / yp < 0
    return angular, differences, matrix, derivatives


def check_crossings():
    """枚举形状横截及横标全序。只使用两个排除条件和五项交替禁形。"""
    # 外层边的斜率较小，交换两个参数点的位置可覆盖所有横截方向。
    shape_types = set()
    crossings = 0
    for ck, cw, ch, cv in product(range(4), repeat=4):
        if ck >= cw or ch >= cv:
            continue
        for tk, th, offset in product(range(-2, 3), range(-2, 3), range(-5, 6)):
            if tk == th:
                continue
            joint = Q(offset, tk - th)
            if not max(ck, ch) < joint < min(cw, cv):
                continue
            at_e = lambda c: offset + (th - tk) * c
            if at_e(cv) <= 0:
                continue
            assert at_e(ch) < 0 and at_e(cw) > 0 and at_e(ck) < 0 and th > tk
            if cw < cv:
                assert tk < Q(tk * cw - (th * ch + offset), cw - ch) < th
                assert Q(th * cv + offset - tk * cw, cv - cw) > th
            crossings += 1
            shape_types.add(sign(cw - cv))
    assert shape_types == {-1, 0, 1}
    cases = 0
    # a,b 为首标，c,d 为本次左标，e 为外名末标，f 为内名本次右标，x,y 为内目标保留端点。
    for a, b, c, d, e, f, x, y in permutations(range(8)):
        if not (a < b < c < e and x < b < d < y < f):
            continue
        if b < c < d or a < x < c or a < y < c:
            continue
        if a < d < c < f < e:
            continue
        for kind in shape_types:
            if kind >= 0 and b < c < f:
                continue
            assert kind < 0 and x < a < b < d < c < y < f and c < e < f
            cases += 1
    assert cases
    return crossings, cases


def layered_table(width, levels, size):
    """缩取 38hx 的平移层，只作次序检验。横标统一乘八，使用整数。"""
    rows = []
    shifts = [8 * (16 * width)**i for i in range(levels)]
    # 横标离散取子集，使多层共享足够多的左名与右名。
    starts = set(range(size))
    for value in shifts:
        starts.update(x - value for x in range(size))
    limit = 16 * (max(shifts) * (width + 2) + size)
    for shift in shifts:
        for first in sorted(starts):
            if first - 2 * shift in starts:
                continue
            indices = [first + 2 * shift * t for t in range(width)]
            tail = indices[-1] + shift
            pair = []
            for a in indices:
                b = a + shift
                pair.append(((("左", a), 8*a, 8*a+2*shift, 8*tail+6, limit),
                             (("右", b), -limit, 8*(a-2*width*shift), 8*a+4*shift, 8*b+1)))
            rows.append((8*first-4, 8*tail+4, pair))
    return rows


def nested_table():
    """两条起始闭段严格嵌套。乙的第二次用途能送到甲的第一次，末次却另选终点。"""
    return [
        (-5, 90, [(("甲", 0, 10, 100, 320), ("丙", -25, -15, 15, 20)),
                  (("乙", 30, 55, 110, 230), ("丁", -26, -18, 65, 70))]),
        (25, 43, [(("乙", 30, 35, 45, 230), ("戊", 16, 21, 38, 40))]),
        (23, 210, [(("乙", 30, 170, 220, 230), ("己", 12, 18, 180, 190))]),
        (-1, 165, [(("甲", 0, 140, 169, 320), ("庚", -12, -3, 148, 155))]),
        (-2, 305, [(("甲", 0, 260, 310, 320), ("辛", -14, -10, 280, 290))]),
    ]


def mixed_table():
    """同一名字先早后晚，另一个名字先晚后早。两类都要检验。"""
    return [
        (15, 110, [(("甲", 18, 20, 130, 160), ("乙", 0, 10, 30, 100))]),
        (-10, 75, [(("乙", 0, 60, 80, 100), ("丙", -40, -20, 70, 72))]),
        (145, 177, [(("丁", 147, 150, 180, 190), ("甲", 18, 140, 155, 160))]),
    ]


def check_forest(table):
    by_name = defaultdict(list)
    endpoints, owners, anchors = {}, {}, {}
    slots = []
    for k, (left, right, pairs) in enumerate(table):
        for a, (late, early) in enumerate(pairs):
            _, lw, pw, qw, _ = late
            _, _, pu, qu, ru = early
            assert pu < left < lw <= pw < qu <= ru < right < qw
            if a:
                assert pairs[a-1][1][-1] < lw
            slots.append((k, a))
            for kind, (name, lo, p, q, hi) in enumerate((late, early)):
                assert lo <= p < q <= hi
                assert anchors.setdefault(name, (lo, hi)) == (lo, hi)
                node = k, a, kind
                endpoints[node] = (p, q)
                owners[node] = name
                by_name[name].append(node)

    children = {node: set() for node in endpoints}
    expected = {node: 0 for node in endpoints}
    neighbours = {}
    pure = True
    for names in by_name.values():
        names.sort(key=endpoints.get)
        assert all(endpoints[g][1] <= endpoints[h][0] for g, h in zip(names, names[1:]))
        pure &= len({g[2] for g in names}) == 1
        for i, node in enumerate(names):
            k, a, kind = node
            neighbours[node] = (names[i-1] if i else None,
                                names[i+1] if i+1 < len(names) else None)
            width = len(table[k][2])
            for src in (names[:i] if kind == 0 else names[i+1:]):
                expected[src] += width
                for b in range(width):
                    child = (k, b, int(b >= a + kind))
                    p, q = endpoints[src]
                    l, r = endpoints[child]
                    assert l < p < q < r
                    children[src].add(child)
        leaves = [g for g in names if not expected[g]]
        assert len(leaves) <= 2
        if any(g[2] and not h[2] for i, h in enumerate(names) for g in names[:i]):
            assert not leaves
    assert all(len(children[g]) == expected[g] for g in children)

    # 严格包含使大区间先算。若同一个叶子由两条路抵达，下式即报错。
    terminal = {}
    depth = {}
    for g in sorted(endpoints, key=lambda x: endpoints[x][0] - endpoints[x][1]):
        reached = set()
        for v in children[g]:
            assert reached.isdisjoint(terminal[v])
            reached.update(terminal[v])
        terminal[g] = reached if reached else {g}
        depth[g] = max((depth[v] + 1 for v in children[g]), default=0)

    # 每个开区间端点及相邻端点间的整个单元各检查一次。
    marks = sorted({x for p in endpoints.values() for x in p} |
                   {x for l, r, _ in table for x in (l, r)})
    cuts = [2*x for x in marks] + [l+r for l, r in zip(marks, marks[1:])]
    for x in cuts:
        active = {g for g, (p, q) in endpoints.items() if 2*p < x < 2*q}
        assert len({owners[g] for g in active}) == len(active)
        incoming = set()
        for g in active:
            assert children[g] <= active and not (incoming & children[g])
            incoming.update(children[g])
        roots = active - incoming
        leaves = sum(not children[g] for g in active)
        assert len(roots) + sum(len(children[g])-1 for g in active if children[g]) == leaves
        assert sum(expected[g] for g in active) == len(active) - len(roots)
        load = sum(len(pairs) for l, r, pairs in table if 2*l <= x <= 2*r)
        both = {(k, a) for k, a in slots if (k, a, 0) in active and (k, a, 1) in active}
        assert load + len(both) <= len(active)
        assert all((k, a, role) in roots for k, a in both for role in (0, 1))

    if pure:
        for names in by_name.values():
            if len(names) < 3:
                continue
            left, right = anchors[owners[names[0]]]
            if names[0][2] == 0:
                cases = [(names[0], left, endpoints[names[1]][0]),
                         (names[-2], left, endpoints[names[-1]][0])]
            else:
                cases = [(names[-1], endpoints[names[-2]][1], right),
                         (names[1], endpoints[names[0]][1], right)]
            for node, start, end in cases:
                assert all(endpoints[l][0] < start <= end < endpoints[l][1] for l in terminal[node])
    shared = 0
    for k, a in slots:
        vertices = [(k, b, 0) for b in range(a+1)] + [(k, b, 1) for b in range(a, len(table[k][2]))]
        block = set()
        for g in vertices:
            assert block.isdisjoint(terminal[g])
            block.update(terminal[g])
        if pure:
            before, after = neighbours[k, a, 0]
            prior, later = neighbours[k, a, 1]
            if before and after:
                assert terminal[before] == block
            if prior and later:
                assert terminal[later] == block
            if before and after and prior and later:
                shared += 1
                first = by_name[owners[k, a, 0]][0]
                last = by_name[owners[k, a, 1]][-1]
                for leaf in block:
                    assert endpoints[leaf][0] < endpoints[first][0]
                    assert endpoints[leaf][1] > endpoints[last][1]
    weighted = check_terminal_weights(table, by_name, terminal, neighbours) if pure else 0
    counts = check_choices(anchors, by_name, endpoints, children, terminal) if pure else (0, 0, 0, 0)
    return len(slots), len(cuts), sum(expected.values()), max(depth.values()), shared, weighted, *counts


def check_terminal_weights(table, by_name, terminal, neighbours):
    """用整数平方根上界和有理连乘，独立检查角度总和、相消及两侧边界。"""
    rng = Random(883855)
    leaves = sorted(g for g in terminal if terminal[g] == {g})
    rounds = 0
    for power in (0, 2, 12, 40, 128):
        mass = {g: 1 if not power else 2**rng.randrange(power) for g in leaves}
        size = {g: sum(mass[l] for l in values) for g, values in terminal.items()}
        full, internal, bound = Q(1), Q(1), Q(1)
        for k, (_, _, pairs) in enumerate(table):
            n = len(pairs)
            aa = [size[k, a, 0] for a in range(n)]
            bb = [size[k, a, 1] for a in range(n)]
            scale = 2**80
            total = Q(0)
            d = 0
            for a in range(n):
                z = sum(aa[:a+1]) + sum(bb[a:])
                total += Q(isqrt(aa[a] * bb[a] * scale**2) + 1, scale * z)
                ok = []
                for role in (0, 1):
                    g = (k, a, role)
                    ok.append(all(neighbours[g]))
                    if ok[-1]:
                        full *= Q(z, size[g])
                if all(ok):
                    d += 1
                    internal *= Q(z * z, aa[a] * bb[a])
            # 本批有限样例用略小于 π/2 的有理数即可。一般证明不使用该截断。
            assert total < Q(157, 100)
            if d:
                bound *= Q(100*d, 157)**(2*d)
        boundary = Q(1)
        for names in by_name.values():
            if len(names) >= 3:
                first, last = (names[0], names[-2]) if names[0][2] == 0 else (names[-1], names[1])
                assert terminal[last] <= terminal[first]
                boundary *= Q(size[first], size[last])
        assert full == boundary and bound <= internal <= full
        rounds += 1
    return rounds


def check_choices(anchors, by_name, endpoints, children, terminal):
    """统一选路。重新计算闭段、定向包含、分量内的分离边和删点后的标签次序。"""
    start, narrow, segments = {}, {}, {}
    for name, seq in by_name.items():
        if len(seq) < 3:
            continue
        left, right = anchors[name]
        if seq[0][2] == 0:
            start[name], narrow[name] = seq[0], seq[-2]
            segments[name] = (left, endpoints[seq[1]][0])
        else:
            start[name], narrow[name] = seq[-1], seq[1]
            segments[name] = (endpoints[seq[-2]][1], right)
    rng = Random(384733)
    allowed = {start[v]: children[narrow[v]] for v in start}
    lengths = {u: r-l for u, (l, r) in segments.items()}
    arrows = overlaps = gaps = grouped = 0
    order = sorted(endpoints, key=lambda g: endpoints[g][0] - endpoints[g][1])
    for _ in range(6):
        picked = {}
        for g in order:
            options = allowed.get(g, children[g])
            if options:
                assert options <= children[g]
                picked[g] = picked[rng.choice(sorted(options))]
            else:
                picked[g] = g
        labels = {u: picked[g] for u, g in start.items()}
        out = {v: {u for u in start if labels[u] in terminal[g]} for v, g in start.items()}
        reach = {v: row.copy() for v, row in out.items()}
        for u in start:
            for row in reach.values():
                if u in row:
                    row.update(reach[u])
        removed = set()
        for v, row in out.items():
            assert v in row and labels[v] in terminal[narrow[v]]
            l, r = segments[v]
            for u in sorted(row):
                if labels[v] == labels[u]:
                    continue
                a, b = segments[u]
                arrows += 1
                if max(a, l) <= min(b, r):
                    assert a < l < r < b
                    overlaps += 1
                elif v in reach[u]:
                    gaps += 1
                    if u not in removed and v not in removed:
                        removed.update((u, v))
        pending = set(start)
        while pending:
            root = min(pending)
            group = {u for u in reach[root] if root in reach[u]}
            pending.difference_update(group)
            grouped += len(group) > 1
            remain = group - removed
            representatives = {}
            for u in remain:
                representatives[labels[u]] = min(lengths[u], representatives.get(labels[u], lengths[u]))
            for v in remain:
                for u in out[v] & remain:
                    if labels[v] != labels[u]:
                        assert representatives[labels[v]] < representatives[labels[u]]
    return arrows, overlaps, gaps, grouped


def check_assignments():
    """直接枚举短表的标签次数。用置换与按次数字典独立计算两个永久式。"""
    from collections import Counter
    from math import factorial, prod

    def counts(rows):
        return Counter(tuple(sorted(labels)) for labels in product(*rows))

    def copies(rows, chosen):
        return sum(all(chosen[j] in rows[i] for i, j in enumerate(perm))
                   for perm in permutations(range(len(rows))))

    rng = Random(173386)
    tests = repeated = separated = 0
    for n in range(1, 7):
        for _ in range(12):
            small, large = [], []
            for _ in range(n):
                universe = list(range(4))
                rng.shuffle(universe)
                a = rng.randint(1, 3)
                small.append(universe[:a])
                large.append(universe[:rng.randint(a, 4)])
            lo, hi = counts(small), counts(large)
            least = min(Q(hi[key], lo[key]) for key in lo)
            assert least >= 1
            for _ in range(4):
                mu = [rng.randint(1, 1000) for _ in range(4)]
                ratio = prod(Q(sum(mu[j] for j in f), sum(mu[j] for j in h))
                             for f, h in zip(large, small))
                assert least <= ratio
            for key in lo:
                q = prod(factorial(x) for x in Counter(key).values())
                low = copies(small, key)
                high = copies(large, key)
                assert low == q * lo[key] and high == q * hi[key]
                assert Q(high, low) == Q(hi[key], lo[key])
                # 这里 key 按值排序，未必是小集合合法的逐行选择，先还原一份合法分配。
                picked = next(labels for labels in product(*small) if tuple(sorted(labels)) == key)
                out = [{j for j, label in enumerate(picked) if label in row} for row in large]
                reach = [xs.copy() for xs in out]
                for mid in range(n):
                    for row in reach:
                        if mid in row:
                            row.update(reach[mid])
                bound = prod(len({picked[j] for j in out[i] if i in reach[j]}) for i in range(n))
                assert hi[key] <= bound
                separated += any(i not in reach[j] for i in range(n) for j in out[i])
                repeated += q > 1
                tests += 1
    assert repeated > 0 and separated > 0
    return tests, repeated, separated


if __name__ == "__main__":
    for origin, side in ((Q(1, 3), 1), (-Q(1, 3), -1), (Q(0), 1), (Q(1, 2**180), 1)):
        angles, diff, entries, slopes = check_shapes(origin, side)
        print(f"圆弧起点参数 {origin} 通过，角区间 {angles} 项，差商 {diff} 项，"
              f"形状符号 {entries} 项，导数 {slopes} 项。")
    pairs, orders = check_crossings()
    print(f"形状横截核验通过，符号条件相符的形状配置 {pairs} 组、横标全序 {orders} 种。")
    tests, repeated, separated = check_assignments()
    print(f"固定终点次数核验通过，共 {tests} 组，其中重复标签 {repeated} 组、含跨分量箭头 {separated} 组。")
    data = [mixed_table(), nested_table()]
    for dimensions in ((1, 4, 4), (2, 4, 8), (3, 4, 8), (4, 4, 6), (6, 5, 5)):
        data.append(layered_table(*dimensions))
    counts = [check_forest(table) for table in data]
    slots, cuts, edges, _, shared, weighted, arrows, overlaps, gaps, grouped = map(sum, zip(*counts))
    assert min(arrows, overlaps, gaps, grouped) > 0
    assert shared > 0 and max(row[3] for row in counts) >= 3
    print(f"次序表核验通过，共 {slots} 个位置、{cuts} 个横轴单元、{edges} 条有向边，"
          f"双侧共同终端等式 {shared} 处、正权总量与相消 {weighted} 组。")
    print(f"一致选路核验通过，异标签箭头 {arrows} 条，闭段相交 {overlaps} 条，"
          f"分量内分离箭头 {gaps} 条，非单点强连通分量 {grouped} 个。")
