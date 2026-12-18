"""笔记 603–609。精确核验通道解码、单包含图和两张核的接合。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, product
from random import Random

from verify_local_cuttings import check


def subsets(items):
    items = tuple(items)
    for k in range(len(items) + 1):
        yield from map(frozenset, combinations(items, k))


def events(lines):
    """用所有候选线段一次排好事件，缺席线段只增加检查位置。"""
    times = {Q(0), Q(7), Q(13)}
    for i, (a, b, l, r) in enumerate(lines):
        if b == 0:
            return None
        for x in (l, r):
            if 0 <= x <= 13:
                if x in times:
                    return None
                times.add(x)
        for c, d, u, v in lines[:i]:
            if a == c:
                return None
            x = Q(d-b, a-c)
            if max(0, l, u) <= x <= min(13, r, v):
                if x in times:
                    return None
                times.add(x)
    return sorted(times)


def strips(lines, times):
    """独立重建每个样本的起始空隙，记录全部未选段的进出位置。"""
    n = len(lines)
    height = {x: [a*x+b for a, b, l, r in lines] for x in times}
    mids = [(x+y)/2 for x, y in zip(times, times[1:])]
    for x in mids:
        height[x] = [a*x+b for a, b, l, r in lines]
    active = {x: {i for i, (a, b, l, r) in enumerate(lines) if l < x < r}
              for x in mids}
    arrangements = {}
    for sample in subsets(range(n)):
        floor = {i for i in sample & active[mids[0]] if height[Q(0)][i] < 0}
        roof = (sample & active[mids[0]]) - floor
        traces = []
        for j, mid in enumerate(mids):
            t = times[j]
            z = height[t]
            low = max((z[i] for i in floor), default=-5000)
            high = min((z[i] for i in roof), default=5000)
            if low == high:
                stop = {i for i in floor | roof if z[i] == low}
                break
            ended = (floor | roof) - active[mid]
            if any(low <= z[i] <= high for i in ended):
                stop = set()
                break
            floor -= ended
            roof -= ended
            new = (sample & active[mid]) - floor - roof
            if any(low <= z[i] <= high for i in new):
                stop = set()
                break
            floor |= {i for i in new if z[i] < low}
            roof |= {i for i in new if z[i] > high}
            y = height[mid]
            lo = max((y[i] for i in floor), default=-5000)
            hi = min((y[i] for i in roof), default=5000)
            check(lo < hi, "空隙不应在事件之间翻转")
            traces.append((set(floor), set(roof)))
        else:
            stop = set()
        target = times.index(Q(7))
        witness = set()
        if target < len(traces):
            a, b = traces[target]
            y = height[Q(7)]
            if a:
                witness.add(max(a, key=y.__getitem__))
            if b:
                witness.add(min(b, key=y.__getitem__))
        span = set()
        touch = set()
        for i in set(range(n)) - sample:
            marks = []
            for j, (a, b) in enumerate(traces):
                mid = mids[j]
                z = height[mid]
                if i not in active[mid]:
                    marks.append(None)
                elif any(z[i] < z[k] for k in a):
                    marks.append(-1)
                elif any(z[i] > z[k] for k in b):
                    marks.append(1)
                else:
                    marks.append(0)
            inside = [j for j, value in enumerate(marks) if value == 0]
            if not inside:
                continue
            l, r = inside[0], inside[-1]
            check(len(inside) == r-l+1, "开凸带内不应出现断弦")
            if l == 0 or marks[l-1] is None:
                continue
            if r+1 < len(marks) and marks[r+1] == -marks[l-1]:
                span.add(i)
            if l <= target <= r:
                touch.add(i)
        arrangements[sample] = (span, touch, stop, witness, len(traces) > target)
    return arrangements


def restore():
    rng = Random(604)
    trials = checked = multiple = 0
    while trials < 24:
        lines = [(rng.randint(-90, 90), rng.randint(-120, 120),
                  rng.choice([-5, -4, -3, -2, -1, Q(rng.randint(1, 120), 11)]),
                  rng.choice([14, 15, 16, 17, Q(rng.randint(100, 169), 13)]))
                 for _ in range(8)]
        if any(l >= r for a, b, l, r in lines):
            continue
        times = events(lines)
        if times is None:
            continue
        records = strips(lines, times)
        trials += 1
        for mode in (0, 1):
            inverse = Counter()
            for old, data in records.items():
                for extra in subsets(data[mode]):
                    if not extra:
                        continue
                    bigger = old | extra
                    span, touch, stop, witness, reached = records[bigger]
                    decoded = witness if mode == 1 and reached else stop
                    check(bool(decoded & extra), "第一处封口或目标列没有指出新增标签")
                    inverse[bigger, len(extra)] += 1
                    checked += 1
                    multiple += len(extra) >= 2
            for (_, k), count in inverse.items():
                check(count <= 2**k, "固定补全表的逆像超过二叉树叶数")
    check(multiple > 0, "没有覆盖多条同时放回的情况")
    return trials * 256, checked, multiple


def predict(rows, size):
    """在每一份列限制上定向，按目标行逐一验算半抽样误差。"""
    vc = max(mask.bit_count() for mask in range(1 << size)
             if len({v & mask for v in rows}) == 1 << mask.bit_count())
    directed = {}
    for mask in range(1 << size):
        vertices = {v & mask for v in rows}
        edges = {u: {u ^ (1 << j) for j in range(size)
                     if u ^ (1 << j) in vertices} for u in vertices}
        while vertices:
            u = min(vertices, key=lambda v: (len(edges[v]), v))
            check(len(edges[u]) <= 2*vc, "子图最小度超过两倍维数")
            directed[mask, u] = set(edges[u])
            for v in edges[u]:
                edges[v].remove(u)
            vertices.remove(u)
    errors = Counter()
    for mask in range(1 << size):
        guesses = {}
        for row in rows:
            view = row & mask
            guess = view
            for j in range(size):
                bit = 1 << j
                if mask & bit:
                    continue
                restricted = mask | bit
                both = (restricted, view) in directed and (restricted, view | bit) in directed
                if (restricted, view) not in directed or (
                    both and view | bit in directed[restricted, view]
                ):
                    guess |= bit
            check(guesses.setdefault(view, guess) == guess, "同一份观测给出了不同预测")
            errors[row] += (guess ^ row).bit_count()
    for row in rows:
        target = sum(len(directed[m, row & m]) for m in range(1 << size))
        check(errors[row] == target <= (2*vc << size), "留一误差与相应出度不相等")
    return len(rows) * (1 << size)


def orientations():
    total = sum(predict(rows, 3) for rows in subsets(range(8)) if rows)
    rng = Random(607)
    for _ in range(25):
        total += predict(tuple(rng.sample(range(64), rng.randint(3, 28))), 6)
    return total


def section(lines, seed, mask):
    """把起点所在的二维格直接写成所有下界小于所有上界。"""
    x, z = seed
    below = [(0, 0)]
    above = [(0, 1)]
    for i, (a, b) in enumerate(lines):
        if mask & (1 << i):
            (below if a*x+b < z else above).append((a, b))
    l, r = Q(0), Q(1)
    for (a, b), (c, d) in product(below, above):
        if a > c:
            r = min(r, Q(d-b) / (a-c))
        elif a < c:
            l = max(l, Q(d-b) / (a-c))
    check(l < x < r, "起点未落在所选开区间中")
    def limits(t):
        return max(a*t+b for a, b in below), min(a*t+b for a, b in above)
    return [(t, *limits(t)) for t in (l, x, r)]


def interpolate(columns, t):
    for (x, l, u), (y, a, b) in zip(columns, columns[1:]):
        if x <= t <= y:
            q = (t-x)/(y-x)
            return l+q*(a-l), u+q*(b-u)
    return None


def conflicts(lines, columns, mask):
    out = set()
    for i, (a, b) in enumerate(lines):
        if not mask & (1 << i):
            residuals = [a*t+b-h for t, l, u in columns for h in (l, u)]
            if min(residuals) <= 0 <= max(residuals):
                out.add(i)
    return out


def joints():
    """在三维方盒内用真平面逐点验算接合前后的名单差。"""
    def height(i, x, y):
        a, b, c = planes[i]
        return (a*x+b*y+c)/101
    def signature(x, y, z):
        check(all(height(i, x, y) != z for i in range(len(planes))), "起点在截面上")
        return {i for i in range(len(planes)) if height(i, x, y) < z}
    rows = [(Q(j, 29), Q(3*j % 17 + 1, 23), Q(17*j % 31 + 1, 37))
            for j in (2, 5, 11, 19, 23, 27)]
    cols = [(Q(j, 31), Q(11*j % 29 + 1, 33), Q(23*j % 37 + 1, 43))
            for j in (1, 4, 9, 15, 21, 30)]
    # 在水平测试面的两侧各加两张斜面，使两条弦在相反的真界上返回。
    planes = [(160, 0, -4), (-159, 0, 156), (0, 160, -54),
              (0, -159, 104), (0, 0, 50), (21, 95, -33), (73, 92, -41)]
    rows.append((Q(1, 2), Q(1, 5), Q(27, 101)))
    cols.append((Q(1, 2), Q(79, 100), Q(74, 101)))
    count = special = 0
    for mask in range(1 << len(planes)):
        cells = []
        for vertical, values in enumerate((rows, cols)):
            data = []
            for u, t, z in values:
                lines = ([(Q(b, 101), (a*u+c)/101) for a, b, c in planes] if vertical
                         else [(Q(a, 101), (b*u+c)/101) for a, b, c in planes])
                signs = signature(u, t, z) if vertical else signature(t, u, z)
                core = section(lines, (t, z), mask)
                data.append((u, signs, lines, core, conflicts(lines, core, mask)))
            cells.append(data)
        for (y, s, f, left, a), (x, t, g, right, b) in product(*cells):
            if any(mask & (1 << i) for i in s ^ t):
                continue
            l = interpolate(left, x)
            h = interpolate(right, y)
            if l is None or h is None or l[0] == l[1] or h[0] == h[1]:
                continue
            aa = conflicts(f, left+[(x, *h)], mask)
            bb = conflicts(g, right+[(y, *l)], mask)
            extra = (aa | bb) - (a | b)
            check(extra <= s ^ t, "扩核的新增横穿不在两点差中")
            count += 1
            special += bool(extra)
    check(special > 0, "缺少原核以外的新增交点")
    return count, special


def bundles():
    """以二进概率直接计算小带胜者包中的空包事件。"""
    total = 0
    for p, d, b in product((Q(1, 2), Q(1, 3), Q(2, 5)), range(1, 5), range(1, 4)):
        expected = 1-(1-(1-p)**d)**b
        actual = Q(0)
        for selected in subsets(range(b*d)):
            if len({i//d for i in selected}) < b:
                actual += p**len(selected)*(1-p)**(b*d-len(selected))
        check(actual == expected, "空包的独立概率与逐样本枚举不符")
        total += 2**(b*d)
    return total


if __name__ == "__main__":
    a, b, c = restore()
    print(f"已核验 {a} 份竖带样本，{b} 次恢复，其中 {c} 次同时放回多条弦。")
    print(f"已核验 {bundles()} 份空包样本，{orientations()} 项受限行预测。")
    a, b = joints()
    print(f"已核验 {a} 次局部接合，其中 {b} 次有两核以外的横穿。")
