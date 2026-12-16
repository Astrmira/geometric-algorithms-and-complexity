"""笔记 166 的有限核验。用水平分层和斜边检查重复空隙、随机次序与加权收缩。"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from math import factorial


def check(ok, reason):
    if not ok:
        raise ArithmeticError(reason)


def intersection(i, j):
    # 投影支撑为 y=i*x-i²-i³/100，任两条不平行且无三线共点。
    return i+j+F(i*i+i*j+j*j, 100)


def side(i, j, x):
    # 第 i 条投影支撑上的点相对第 j 条支撑的严格侧别。
    v = (i-j)*(x-intersection(i, j))
    check(v != 0, "侧别不应在接触点计算")
    return 1 if v > 0 else -1


def vertical_cells(edges, shift, slope, layers):
    # 单元由水平空隙编号、已切入的有向半平面以及各真实原边的剩余开区间表示。
    cells = []
    for k in range(layers):
        intervals = {e: (shift[e]+slope*F(k, layers), shift[e]+slope*F(k+1, layers))
                     for e in edges}
        for e, (lo, hi) in intervals.items():
            check(all(intersection(e, j) not in (lo, hi) for j in edges if j != e),
                  "交线穿过层端点")
        cells.append((k, (), intervals))
    return cells


def cut(cells, e):
    result = []
    for k, walls, pieces in cells:
        if e not in pieces:
            result.append((k, walls, pieces))
            continue
        children = {1: {}, -1: {}}
        for i, (lo, hi) in pieces.items():
            if i == e:
                continue
            mid = intersection(e, i)
            stops = [lo, hi] if mid <= lo or mid >= hi else [lo, mid, hi]
            for x, y in zip(stops, stops[1:]):
                children[side(i, e, (x+y)/2)][i] = (x, y)
        for sign, child in children.items():
            if child:
                result.append((k, (*walls, (e, sign)), child))
    return result


def far_pairs(cells, fixed, weights, stats):
    entries = {}
    ranks = {}
    maxima = {}
    for k, walls, pieces in cells:
        original = fixed[k][2]
        for e, (lo, hi) in pieces.items():
            lists = defaultdict(list)
            for f in pieces:
                if f == e:
                    continue
                x = intersection(e, f)
                if any(side(e, g, x) != sign for g, sign in walls):
                    continue
                # 删除靠近真实边的空隙。对衰减不等式，保留任何预先指定的远空隙子集都可以。
                if any(original[j][0] <= x <= original[j][1] for j in (e, f)):
                    continue
                key = (e, f, k)
                check(key not in entries, "同一有序空隙被重复计数")
                entries[key] = weights[key]
                check(x < lo or x > hi, "远空隙投影落入真实边")
                direction = -1 if x < lo else 1
                lists[direction].append((x*direction, key))
            for direction, items in lists.items():
                # 水平分层中一条原边每层每侧只有一块无竖直障碍的远梯形。
                slot = (k, e, direction)
                check(slot not in maxima, "同一开带被两格重复使用")
                maxima[slot] = max(entries[key] for _, key in items)
                ordered = sorted(items)
                for j, (_, key) in enumerate(ordered):
                    ranks[key] = tuple(val[1][1] for val in ordered[:j+1])
                stats["有权次序列"] += 1
    return entries, ranks, sum(maxima.values(), F(0))


def certify(n, layers, shift, slope, stats):
    edges = tuple(range(1, n+1))
    fixed = vertical_cells(edges, shift, slope, layers)
    # 可给每个有序候选任意正权，独立检查最大权而非列长的估计。
    weights = {(i, j, k): 2+F(((i+j)**2+k*17) % 31, 3)
               for i in edges for j in edges for k in range(layers) if i != j}
    start = far_pairs(fixed, fixed, weights, stats)
    cap = start[2]
    check(cap > 0, "初始远空隙应非空")
    counts = Counter((e, f) for e, f, _ in start[0])
    check(max(counts.values()) > 1, "缺少同一对边经过多个空隙的情形")
    expected = F(0)
    mass = F(0)

    def walk(cells, rest, state):
        nonlocal expected, mass
        entries, ranks, bound = state
        check(bound <= cap, "最大权和超过固定层的预算")
        check(not (set(i for key in entries for i in key[:2])-set(rest)),
              "已经启动的原边仍被计为候选")
        total = sum(entries.values(), F(0))
        # 每个时钟独立，以概率一半已响，条件于已响集合的全部前缀等可能。
        prob = F(1, (2**n)*factorial(n-len(rest)))
        mass += prob
        expected += total*prob
        stats["已枚举前缀"] += 1
        if not total:
            # 无候选时仍精确累加剩余终态前缀数和概率质量。
            count = 1
            for length in range(1, len(rest)+1):
                count *= len(rest)-length+1
                stats["空后缀"] += count
                mass += F(count, (2**n)*factorial(n-len(rest)+length))
            return
        loss = F(0)
        for g in rest:
            next_cells = cut(cells, g)
            nxt = far_pairs(next_cells, fixed, weights, stats)
            after = nxt[0]
            check(after.keys() <= entries.keys(), "切格后产生新候选")
            for key, earlier in ranks.items():
                if g in earlier:
                    check(key not in after, "靠近原边的切面未消除更远候选")
                    stats["必消失事件"] += 1
            loss += total-sum(after.values(), F(0))
            walk(next_cells, tuple(e for e in rest if e != g), nxt)
        lower = sum(len(ranks[key])*w for key, w in entries.items())
        check(loss >= lower and 2*bound*lower >= total*total, "条件期望的加权衰减式失败")
        stats["衰减不等式"] += 1

    walk(fixed, edges, start)
    check(mass == 1, "次序分布的概率质量不守恒")
    # 半概率对应时刻 ln 2 > 1/2，所以 2B/(ln 2) < 4B。
    check(expected <= 4*cap, "半概率取样期望超界")
    stats["半概率积分"] += 1


def main():
    stats = Counter()
    certify(6, 5, {i: F(i, 123) for i in range(1, 7)}, F(1), stats)
    certify(6, 7, {i: F(-2)+F(i, 157) for i in range(1, 7)}, F(16), stats)
    print("竖直空隙与时钟次序核验通过")
    for name, value in sorted(stats.items()):
        print(name, value)


if __name__ == "__main__":
    main()
