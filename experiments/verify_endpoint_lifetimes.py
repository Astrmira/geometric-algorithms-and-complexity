"""独立重建平面分轮切割，以有理数检查笔记 180–182 的登记、端点和条件概率。"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations, product
from random import Random

from verify_local_cuttings import check


def prepare(n, seed):
    rng = Random(seed)
    lines, intervals = [], []
    coordinates = set()
    while len(lines) < n:
        m = rng.choice([x for x in range(-80, 81) if x])
        b = rng.randrange(-125, 126)
        if not b or any(u == m for u, _ in lines):
            continue
        crossings = [F(b-d, c-m) for c, d in [*lines, (0, 0)]]
        if (len(set(crossings)) != len(crossings)
                or any(x in coordinates or abs(x) == 20 for x in crossings)):
            continue
        left = F(rng.randrange(-2250, 250), 137)
        right = left + F(rng.randrange(120, 3650), 173)
        if {left, right}.intersection([*crossings, *coordinates]):
            continue
        lines.append((m, b))
        intervals.append((left, right))
        coordinates.update([*crossings, left, right])
    return lines, intervals


def root(line):
    m, b = line
    return F(-b, m)


def point(line, x):
    m, b = line
    return x, m*x+b


def clip(cell, lines, i, interval):
    # 系数范围使全部真线在根竖条内均离上下外框有正距离。
    lo = max(-20, interval[0])
    hi = min(20, interval[1])
    m, b = lines[i]
    for j, sign in cell.items():
        if i == j:
            continue
        u, v = lines[j]
        x = F(v-b, m-u)
        if sign * (m-u) > 0:
            lo = max(lo, x)
        else:
            hi = min(hi, x)
    if lo < hi:
        return lo, hi
    return None


def inside(cell, lines, pt):
    x, y = pt
    return abs(x) < 20 and all(sign*(y-m*x-b) > 0 for j, sign in cell.items()
                                for m, b in [lines[j]])


def halves(lines, intervals, i):
    a, b = intervals[i]
    z = root(lines[i])
    if a < z < b:
        return [(a, z), (z, b)]
    return [(a, b)]


def build(lines, intervals, rounds, extra, omit=None):
    # 分割由参考线上各切点独立计算。部分标签可因截面外的真输入而提早启动。
    tree = [{(): ((F(-20), F(20)), {})}]
    for chosen in rounds:
        layer = {}
        for key, ((l, r), cell) in tree[-1].items():
            fresh = []
            for i in sorted(chosen - {omit} - set(cell)):
                span = (-20, 20) if i in extra else intervals[i]
                if clip(cell, lines, i, span):
                    fresh.append(i)
            bounds = [l, *sorted(root(lines[i]) for i in fresh if l < root(lines[i]) < r), r]
            for k, (a, b) in enumerate(zip(bounds, bounds[1:])):
                mid = (a+b)/2
                next_cell = dict(cell)
                for i in fresh:
                    m, c = lines[i]
                    next_cell[i] = 1 if m*mid+c < 0 else -1
                layer[key+(k,)] = ((a, b), next_cell)
        tree.append(layer)
    return tree


def orient(p, q, r):
    return (q[0]-p[0])*(r[1]-p[1]) - (q[1]-p[1])*(r[0]-p[0])


def blocked(e, p, segment):
    a, b = segment
    # 测试点取所有投影临界量之间的中点，不会有端点重合或共线接触。
    return orient(e, p, a)*orient(e, p, b) < 0 and orient(a, b, e)*orient(a, b, p) < 0


def reachable(e, window, obstacles):
    # 直接扫描从端点看向参考线的所有可能方向，不借助删标签后的格信息。
    if e[1] == 0:
        return True
    lo, hi = window
    critical = {lo, hi}
    for a, b in obstacles:
        for x, y in (a, b):
            if e[1] != y:
                z = (e[1]*x - e[0]*y) / (e[1]-y)
                if lo < z < hi:
                    critical.add(z)
        if a[1]*b[1] < 0:
            z = (a[1]*b[0] - b[1]*a[0]) / (a[1]-b[1])
            if lo < z < hi:
                critical.add(z)
    ordered = sorted(critical)
    for left, right in zip(ordered, ordered[1:]):
        dest = (F(left+right)/2, F(0))
        if all(not blocked(e, dest, p) for p in obstacles):
            return True
    return False


def lifetimes(lines, intervals, rounds, extra, tree, totals):
    for s, line in enumerate(lines):
        after = build(lines, intervals, rounds, extra, s)
        for w in {x for pair in halves(lines, intervals, s) for x in pair}:
            e = point(line, w)
            paths = [[p for p, (_, cell) in layer.items() if inside(cell, lines, e)]
                     for layer in after]
            death = next((j for j, ps in enumerate(paths) if not ps), len(after))
            check(all(len(ps) == int(i < death) for i, ps in enumerate(paths)),
                  "失效端点重新进入了后代格")
            for k in range(min(len(rounds), death)):
                if k and s in rounds[k-1]:
                    break
                check(tree[k] == after[k], "初次入样前的删样格不一致")
                parent = paths[k][0]
                window, _ = tree[k][parent]
                others = set()
                for c in range(k+1, len(after)):
                    others.update(rounds[c-1] - {s})
                    obstacles = [tuple(point(lines[i], z) for z in intervals[i]) for i in others]
                    success = reachable(e, window, obstacles)
                    check(success or k < death <= c, "不可达端点没有按时失效")
                    totals["无阻可达"] += int(success)
                    totals["不可达"] += int(not success)
                    totals["失效仍可达"] += int(success and c >= death)
                    if c < death:
                        check(parent == paths[c][0][:k], "留在后代的端点不在原父格")


def carrying(lines, intervals, rounds, tree, totals):
    before = set()
    last = 0
    for j, selected in enumerate(rounds, 1):
        actual, fresh = set(), set()
        for path, (_, cell) in tree[j].items():
            for s in (before | selected):
                segment = clip(cell, lines, s, intervals[s])
                if segment:
                    check(s in cell, "分区内部还残留已选真截段")
                    actual.add((path, s))
                    if s not in before:
                        fresh.add((path, s))
        splits = len(tree[j]) - len(tree[j-1])
        check(len(actual) <= last + len(fresh) + 2*splits, "旧边继承计数失败")
        for variant in (0, 1, 2):
            sources, contacts = set(), set()
            destinations = defaultdict(set)
            for path, s in sorted(fresh):
                _, final = tree[j][path]
                for part in halves(lines, intervals, s):
                    if not clip(final, lines, s, part):
                        continue
                    allowed = []
                    for k in range(j):
                        (a, b), cell = tree[k][path[:k]]
                        real = clip(cell, lines, s, part)
                        whole = clip(cell, lines, s, (-20, 20))
                        check(real, "末层正长接触没有进入其祖先")
                        if not any(inside(cell, lines, point(lines[s], x)) for x in part):
                            check(real == whole and not (a < root(lines[s]) < b),
                                  "无端点的截段未贯穿或仍穿过参考线")
                            allowed.append(k)
                    if not allowed:
                        continue
                    first = allowed[(0, -1, len(allowed)//2)[variant]]
                    sources.add((path[:first], s, part))
                    contacts.add((path, s, part))
                    for k in range(first, j):
                        destinations[path[:k], s, part].add(path[k])
            extra = Counter()
            for (key, _, _), kids in destinations.items():
                extra[key] += len(kids)-1
            for path, x in extra.items():
                children = sum(p[:-1] == path for p in tree[len(path)+1])
                check(x <= 2*(children-1), "公共凸边界在一层中分裂过多")
            check(len(contacts) <= len(sources)+2*(len(tree[j])-1), "登记的总分裂界失败")
            totals["整弦登记"] += len(sources)
            totals["实际分裂"] += sum(extra.values())
        last = len(actual)
        before.update(selected)
        totals["真实接触"] += last


def conditioning(totals):
    # 先穷举全部时序。只给出前缀、区间并集和后缀，在同一条件下比较每轮的完整分布。
    n, h = 3, 5
    probabilities = [F(2**j, 19) for j in range(h)]
    masks = range(1 << n)
    weights = [[p**s.bit_count() * (1-p)**(n-s.bit_count()) for s in masks]
               for p in probabilities]
    laws = defaultdict(Counter)
    for prefix, a, b, c, suffix in product(masks, repeat=h):
        seq = (prefix, a, b, c, suffix)
        weight = 1
        for j, bits in enumerate(seq):
            weight *= weights[j][bits]
        for j in (1, 2, 3):
            laws[prefix, a | b | c, suffix, j][seq[j]] += weight
    pi = 1-(1-probabilities[1])*(1-probabilities[2])*(1-probabilities[3])
    for (_, merged, _, j), hist in laws.items():
        mass, p = sum(hist.values()), probabilities[j]/pi
        for sample, val in hist.items():
            check(sample & ~merged == 0, "出现并集之外的标签")
            k = sample.bit_count()
            check(val == mass * p**k * (1-p)**(merged.bit_count()-k), "条件薄化概率不正确")
            totals["条件概率"] += 1


def potential(totals):
    # 对平方根直接作整数不等式核对。使用两孩子同时出现时最小的下降估计。
    for h in (200_000, 288_888, 312_411, 1_000_003, 17_777_777, 10**12):
        z = h // 100_000
        check(100_000*z <= h <= 200_000*z and 12*z < h, "时间分点位置错误")
        check(4*12*z*24**2 < h, "两子区间势函数下降不足")
        for death in range(0, 150):
            tau = h*death//148
            left = 0 < tau <= 12*z
            right = z < tau <= h
            if left and right:
                check(z*z*h >= (2*24*z)**2*tau, "重叠区势函数下降不足")
            elif right:
                check(h*(tau-z) <= tau*(h-z), "右侧坐标未缩小")
            totals["时间收缩"] += 1
        # 同时抽查两个孩子的交集内点，以免失效值的统一网格漏过极短区间。
        for tau in (z+1, 6*z, 12*z):
            check(z < tau <= 12*z and z*z*h >= (2*24*z)**2*tau, "交叠端点的势不足")
            totals["交叠区间"] += 1


def main():
    rng = Random(181)
    totals = Counter()
    for n in (5, 8, 12):
        for seed in range(18):
            lines, intervals = prepare(n, seed+400)
            extra = {i for i in range(n) if i % 5 == 0}
            rounds = [{i for i in range(n) if rng.randrange(den) < num}
                      for num, den in ((1, 10), (1, 6), (1, 4), (1, 2), (1, 1))]
            tree = build(lines, intervals, rounds, extra)
            lifetimes(lines, intervals, rounds, extra, tree, totals)
            carrying(lines, intervals, rounds, tree, totals)
            totals["区域格"] += sum(map(len, tree))
    check(totals["实际分裂"] and totals["不可达"] and totals["失效仍可达"], "分支覆盖不足")
    conditioning(totals)
    potential(totals)
    print("端点失效、整弦登记和分轮概率核验通过")
    for item, count in totals.items():
        print(f"{item} {count}")


if __name__ == "__main__":
    main()
