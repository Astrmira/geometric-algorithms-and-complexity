"""笔记 702–709。独立枚举恢复、保密旁查、封口、跨列投影和加权图。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, product
from math import comb
from random import Random

from verify_local_cuttings import check, subsets

B = 97


def height(line, x):
    return line[0]*x+line[1]


def event(x, y):
    """求两段所在直线的交点横标。"""
    return Q(y[1]-x[1], x[0]-y[0])


def add_line(lines, line):
    if any(line[0] == old[0] for old in lines):
        return False
    cuts = [event(line, old) for old in lines]
    if len(set(cuts)) != len(cuts) or 0 in cuts or B in cuts:
        return False
    lines.append(line)
    return True


def lines_for_scan(rng):
    """固定若干真支撑，另让候选线从起步的不同侧加入。"""
    lines = [(B-2*t, t*t) for t in (0, 27, 63, B)]
    lines.append((1, -20000))
    for sign in [0]*6+[1, 2, 1]:
        while True:
            l = rng.randrange(-17, -1) if sign == 1 else rng.randrange(2, 45)
            r = rng.randrange(B+2, B+18) if sign == 2 else rng.randrange(51, B-1)
            if add_line(lines, (B-l-r, l*r+rng.choice([-1, 0, 1]))):
                break
    return lines


def make_table(lines):
    """预列每张支撑的下降横穿次序，不看任何随机标签。"""
    return [sorted((event(x, y), j) for j, y in enumerate(lines)
                   if y[0] < x[0] and 0 < event(x, y) < B) for x in lines]


def first_close(lines, real):
    """只用最后恢复的真线，直接按两族的上下高度求第一次封口。"""
    high = [i for i in real if lines[i][1] >= 0]
    low = [i for i in real if lines[i][1] < 0]
    t, pair = min([(B, ())]+[(event(lines[i], lines[j]), (i, j))
                             for i, j in product(low, high)
                             if lines[i][0] > lines[j][0]])
    return t, pair, high, low


def scan(table, start, real):
    """提前存下每次主失败的完整旁查表，模拟时可任意挑其中几次。"""
    support, left, seen = start, 0, set()
    main = []
    while True:
        nxt = None
        for t, i in table[support]:
            if t <= left:
                continue
            if i in real:
                nxt = t, i
                break
            if i in seen:
                continue
            seen.add(i)
            branch = []
            for u, j in table[i]:
                if u <= t:
                    continue
                if j in real:
                    break
                branch.append(j)
            main.append((i, t, branch, set(branch)-seen))
        if nxt is None:
            break
        left, support = nxt
    return main


def test_auxiliary(main, out):
    for choice in subsets(range(len(main))):
        visible, all_seen, expected, fresh = set(), set(), set(), set()
        for k, (i, _, branch, new) in enumerate(main):
            visible.add(i)
            all_seen.add(i)
            if k in choice:
                expected.update(new)
                check(new == set(branch)-visible, "旁查结果改变了主扫描的可见历史")
                fresh.update(set(branch)-all_seen)
                all_seen.update(branch)
        check(expected == fresh, "并邻域与旁查新揭示的失败不一致")
        out["自选旁查"] += 1


def test_recoveries(out):
    rng = Random(704)
    for attempt in range(5):
        forward = lines_for_scan(rng)
        for reverse in (False, True):
            lines = [(-m, m*B+b) for m, b in forward] if reverse else forward
            start = 3 if reverse else 0
            table = make_table(lines)
            optional = tuple(range(5, len(lines)))
            mass = total = 0
            claimed = set()
            crossings = [(event(lines[i], lines[j]), i, j) for i, j in combinations(optional, 2)]
            for restore in subsets(optional):
                real = set(restore) | set(range(5))
                stop, _, top, bottom = first_close(lines, real)
                main = scan(table, start, real)
                lookup = {i: (t, targets) for i, t, _, targets in main}
                if attempt == 0 or len(restore) >= 5:
                    test_auxiliary(main, out)
                mass_here = 2**(len(optional)-len(restore))
                total += mass_here
                for t, i, j in crossings:
                    if i in real or j in real or not 0 < t < stop:
                        continue
                    z = height(lines[i], t)
                    if z >= min(height(lines[x], t) for x in top):
                        continue
                    if z <= max(height(lines[x], t) for x in bottom):
                        continue
                    a, b = sorted((i, j), key=lambda x: lines[x][1])
                    if lines[a][1] > 0:
                        check(a in lookup and b in lookup, "双高交对没有在主扫描中进入")
                        ti, targets = lookup[a]
                        check(ti < lookup[b][0] < t and b in targets, "向下旁查漏掉交对")
                        out["双高交对"] += 1
                    elif lines[b][1] > 0:
                        nxt = frozenset(real | {a, b})
                        closure, pair, _, _ = first_close(lines, nxt)
                        check(closure == t and pair == (a, b), "同时放回后没有在指定交点封口")
                        check(nxt not in claimed, "两份封口证据映到了同一恢复结果")
                        claimed.add(nxt)
                        mass += mass_here
                        out["混合封口"] += 1
                    else:
                        out["双低另付"] += 1
                out["恢复结果"] += 1
            check(total == 3**len(optional) and mass <= 4*total, "恢复权重或封口加权上界不符")


def test_bipartite(out):
    """对三乘四的全部二部图，直接计算样本覆盖以及最小度参数。"""
    pairs = list(product(range(3), range(4)))
    for chosen in subsets(pairs):
        left = {i for i, _ in chosen}
        right = {j for _, j in chosen}
        if not chosen:
            continue
        if len(left) > len(right):
            left, right = right, left
            chosen = [(j, i) for i, j in chosen]
        ld = Counter(i for i, _ in chosen)
        rd = Counter(j for _, j in chosen)
        d = min(*ld.values(), *rd.values())
        x, y = len(left), len(right)
        k = (x+d-1)//d
        covered = sum(len({j for i, j in chosen if i in sample}) for sample in combinations(left, k))
        check(covered == sum(comb(x, k)-comb(x-rd[j], k) for j in right),
              "无放回抽样的邻域总大小与逐点公式不符")
        check(5*covered >= 3*y*comb(x, k), "按最小度取样没有覆盖固定比例")
        out["非空二部图"] += 1


def test_transfer(out):
    """枚举顶点子集和左右染色，检查图上两次转移用到的逐项关系。"""
    n, p = 6, Q(2, 3)
    vertices = range(n)
    graphs = [list(combinations(vertices, 2)), [(0, i) for i in range(1, n)],
              list(product(range(3), range(3, n))), [(i, i+1) for i in range(n-1)]]
    for edges in graphs:
        for chosen in subsets(vertices):
            g = len(chosen)
            d = sum((i in chosen)+(j in chosen) for i, j in edges)
            a = sum(i in chosen and j in chosen for i, j in edges)
            value = sum((p+(i in chosen))*(p+(j in chosen)) for i, j in edges)
            check(value == p*p*len(edges)+p*d+a, "图的双权展开错误")
            high = mass = 0
            for lhs in subsets(vertices):
                cut = [(i, j) for u, v in edges for i, j in ((u, v), (v, u))
                       if i in chosen and i in lhs and j not in lhs]
                b = len(cut)
                aprime = sum(j in chosen for _, j in cut)
                mass += b
                if 8*b >= d:
                    high += 1
                    check(8*(p*b-8*aprime) >= p*d-64*a, "左右染色转移的方向错误")
            check(4*mass == d*2**n and 7*high >= 2**n, "左选右任意的边数分布不符")
            z1 = max(Q(0), 2*p*len(edges)-8*d)/n
            z2 = max(Q(0), p*d-64*a)/max(1, g)
            check(value <= 321*a+(1+p*n+g)*(5*z2+z1/2), "图的超额上界不符")
            out["染色"] += 2**n


def section(g, x, y):
    a, b, c = g
    return a*x+b*y+c


def test_spatial(out):
    """用不同倾斜的真平面组成屋面，扫描线可伸入原列两侧的邻格。"""
    rng = Random(707)
    for _ in range(42):
        xs = [-3, 0, 5, 8]
        true = [(rng.randint(-7, 7) if a not in (0, B) else 0, B-2*a, a*a)
                for a in (0, 16, 31, 58, 78, B)]
        for x in xs:
            folds = [event((b, a*x+c), (v, u*x+w))
                     for (a, b, c), (u, v, w) in zip(true, true[1:])]
            check(0 < min(folds) and max(folds) < B and folds == sorted(set(folds)),
                  "生成的真折线在列内交叉")
        planes = []
        for _ in range(45):
            l, r = sorted(rng.sample(range(-9, B+11), 2))
            planes.append((rng.randint(-95, 95), B-l-r, l*r+Q(1, 101)))
        # 横截线用两个蓝端处的横标给出。也试验两截线在列内相交。
        cuts = [((-2, -1), (6, 7)), ((1, 4), (4, 1)), ((6, 7), (7, 6))]
        for i, j in combinations(planes, 2):
            if i[1] == j[1]:
                continue
            m = Q(j[0]-i[0], i[1]-j[1])
            c = Q(j[2]-i[2], i[1]-j[1])

            def between(x):
                y = m*x+c
                z = section(i, x, y)
                return 0 < y < B and 0 < z < min(section(u, x, y) for u in true)

            if not between(0):
                continue
            # 若交线跌到底弦，两个标签都必须碰底图或蓝端延长线。
            for x in xs:
                if section(i, x, m*x+c) <= 0 and 0 <= m*x+c <= B:
                    for g in (i, j):
                        low = min(section(g, u, v) for u, v in product(xs, (0, B)))
                        check(low <= 0, "跌至底图却有标签在所有列角严格为正")
                    out["底图截停"] += 1
            if not between(-3) or not between(8):
                out["非贯穿"] += 1
                continue
            for first, last in cuts:
                relative = []
                for k, (left, right) in enumerate((first, last)):
                    v = Q(right-left, B)
                    y = (m*left+c)/(1-m*v)
                    x = left+v*y
                    check(between(x) and section(i, x, y) == section(j, x, y),
                          "跨列交线未在内截面实际相遇")
                    t = 0 if k == 0 else B
                    relative.append(section(i, left+v*t, t)-section(j, left+v*t, t))
                check(relative[0]*relative[1] < 0, "两起步相对高度次序没有反转")
                out["空间反序"] += 1


def test_wide_band(out):
    for s in range(2, 301):
        path = [(i, 4*s if i%2 == 0 else 8*s) for i in range(s+1)]
        check(min(b-a for a, b in path) >= 3*s, "实际高度过小")
        check(min(b for _, b in path)-max(a for a, _ in path) == 3*s, "贯通带高度不符")
        check(all(2+abs(b-d) >= min(b-a, d-c) for (a, b), (c, d) in zip(path, path[1:])),
              "应当全选的间隙存在小跳")
        out["宽公共带"] += 1


def main():
    out = Counter()
    test_recoveries(out)
    test_bipartite(out)
    test_transfer(out)
    test_spatial(out)
    test_wide_band(out)
    for key in ["双高交对", "混合封口", "双低另付", "底图截停", "空间反序"]:
        check(out[key] > 0, "缺少非空用例"+key)
    print("双向扫描、交图与整墙费用核对通过", dict(out))


if __name__ == "__main__":
    main()
