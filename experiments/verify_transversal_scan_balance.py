"""笔记 715–719。按原始平面独立复算两次扫描，核对换截线误差及共同标签。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import permutations, product
from random import Random

from verify_local_cuttings import check


def lists(stats):
    """截短前后分别取并。穷举共享标签的三张表、两侧长度以及阈值。"""
    order = list(permutations(range(4)))
    for u, v in product(order, repeat=2):
        rows = [order[0], u, v]
        for a, b, c in product(range(5), repeat=3):
            starts = (a, b, c)
            # 每次截取后两侧都是前缀，允许跨表的截取范围独立选择。
            sides = [side for row, s in zip(rows, starts)
                     for side in (row[:s][::-1], row[s:])]
            full = set().union(*sides)
            for k in range(1, 5):
                truncated = set().union(*(s[:k] for s in sides))
                check((len(truncated) >= k) == (len(full) >= k), "截短改变了并的阈值判据")
                stats["双侧截短"] += 1
        for lengths in product(range(5), repeat=3):
            sides = [row[:s] for row, s in zip(rows, lengths)]
            full = set().union(*sides)
            for k in range(1, 5):
                truncated = set().union(*(s[:k] for s in sides))
                check((len(truncated) >= k) == (len(full) >= k), "单侧截短丢失了标签")
                stats["单侧截短"] += 1


def envelope(planes, chosen, y):
    """按斜率从大到小组成凹下包络。只使用整数，折线横坐标为分子分母对。"""
    seq, folds = [], []
    for j in sorted(chosen, key=lambda i: -planes[i][0]):
        m, b, c = planes[j]
        while seq:
            a, d, e = planes[seq[-1]]
            check(a > m, "两条支撑斜率相同")
            x, den = b-d+(c-e)*y, a-m
            if not folds or folds[-1][0]*den < x*folds[-1][1]:
                folds.append((x, den))
                break
            seq.pop()
            if folds:
                folds.pop()
        seq.append(j)
    return seq, folds


def hits(planes, ghost, seq, folds0, folds1):
    """保存折线两墙横坐标和沿折线的高度差，公分母取正。"""
    m, b, c = planes[ghost]
    values = []
    for p, (x, den), (z, e) in zip(seq, folds0, folds1):
        a, u, v = planes[p]
        check(den == e, "支撑对与折线分母不相容")
        lo = (m-a)*x+(b-u)*den
        hi = (m-a)*z+(b-u+c-v)*den
        values.append((x, z, den, lo, hi))
    return values


def sign_on_line(vals, scan):
    """在 y=(u+v x)/w 上代入。分母和交点位置分别检验，允许两截线在列内相交。"""
    u, v, w = scan
    signs = []
    for x, z, den, lo, hi in vals:
        num, total = u*den+v*x, w*den-v*(z-x)
        check(0 < num < total, "截线跑到墙外")
        signs.append(lo*(total-num)+hi*num)
    return signs


def read_column(planes, known, restored, stats):
    """在两墙支撑序列一致的列上实算失败名单，不预设两方向看到同一批标记。"""
    truth = known | restored
    seq, folds0 = envelope(planes, truth, 0)
    other, folds1 = envelope(planes, truth, 1)
    if seq != other or len(seq) < 4:
        return
    if not {seq[0], seq[1], seq[-2], seq[-1]} <= known:
        return
    ghosts = set(range(len(planes))) - truth
    h = len(seq)-2
    lines = ((1, 0, 5), (4, 0, 5), (100, 2, 500), (400, -2, 500))
    table = {g: hits(planes, g, seq, folds0, folds1) for g in ghosts}
    walls = [{g: [v[j] for v in vals] for g, vals in table.items()} for j in (3, 4)]
    scans = [{g: sign_on_line(vals, line) for g, vals in table.items()} for line in lines]
    if any(0 in row for d in walls+scans for row in d.values()):
        return
    stats["完整真列"] += 1
    traversals = []
    for d in scans:
        downward, upward = {}, {}
        for g, row in d.items():
            for j in range(h):
                if row[j] > 0 > row[j+1]:
                    check(g not in downward, "同一标签向下穿入两次")
                    downward[g] = j
                if row[j] < 0 < row[j+1]:
                    check(g not in upward, "同一标签反向穿入两次")
                    upward[g] = j
        traversals.append((downward, upward))
    for i in range(1, h):
        # 行 j 的支撑是 seq[j+1]。换面时只计以前未问过的成功。
        s1 = set(seq[i+2:h+2]) & restored
        s2 = set(seq[:h][i:]) & restored
        check(max(len(s1-s2), len(s2-s1)) <= 2, "新成功差超过两个端支撑")
        stats["不同成功名单"] += int(s1 != s2)
        blue = [{g for g, vals in table.items() if vals[j][3]*vals[j][4] < 0}
                for j in range(i, h+1)]
        low = {g for g, vals in table.items()
               if max(vals[-1][3:]) < 0 and any(min(t[3:]) > 0 for t in vals[i:])}
        for a, b in ((0, 1), (1, 0), (2, 3), (3, 2), (0, 0)):
            down, up = traversals[a][0], traversals[b][1]
            before = {g for g, j in down.items() if j < i}
            f = down.keys()-before
            back = {g for g, j in up.items() if j >= i}
            fresh_f = blue[0]-before
            fresh_b = set().union(*blue)-back
            check((f-back) <= fresh_b | low, "向后扫描漏掉无法支付的正向失败")
            check(len(back-f) == len(back)-len(f)+len(f-back), "失败数相减有误")
            stats["后向未查误差"] += len((f-back)-low)
            stats["端线负号误差"] += len((f-back)-fresh_b)
            stats["双向比较"] += 1
            for d in walls:
                k = {g for g, row in d.items() if row[i] < 0 < row[-1]}
                check((k-back) <= fresh_b, "反向遗漏没有蓝线接触")
                check((k & f) <= fresh_f, "正向重叠没有未查接触")
                check(len(k) <= len(back)-len(f)+len(low)+2*len(fresh_b)+len(fresh_f),
                      "相减上界不成立")
                stats["正向重叠"] += len(k & f)
                stats["墙上遗漏"] += len(k-back)
                stats["墙上截深"] += len(k)


def geometry(stats):
    """用两类平面生成有理屋面。对每一组候选，遍历恢复集合。"""
    rng = Random(719)
    for case in range(60):
        base = [-20, 0, 30, 60, 90, 120, 140]
        planes = [(-2*t*1000, 1000*t*t, rng.randrange(-6000, 6000)) for t in base]
        known = set(range(len(planes)))
        for j in range(9):
            l = rng.randrange(-18, 101)
            r = rng.randrange(l+9, 150)
            a = -(l+r)*1000-17*j-1
            d = rng.randrange(-50, 151)
            c = rng.randrange(-650, 651)
            planes.append((a, (l*r+d)*1000+13*j+case, c*1000+19*j+1))
        for picks in product((0, 1), repeat=9):
            restored = {len(base)+j for j, flag in enumerate(picks) if flag}
            read_column(planes, known, restored, stats)
        stats["平面组"] += 1


def pivots(stats):
    """对每个可能位置单独给单位权，复核随机分界对两张名单的乘子。"""
    for length in list(range(2, 201)) + [2**k+j for k in range(8, 51) for j in (-1, 0, 1)]:
        for j in (range(length) if length < 201 else (0, 1, length//2, length-2, length-1)):
            for reverse in (False, True):
                prob = Q(1, length-1) if 0 < j+int(not reverse) < length else Q(0)
                check(length*prob <= 2, "分界位置对应行的费用超额")
                stats["分界乘子"] += 1


if __name__ == "__main__":
    counts = Counter()
    lists(counts)
    geometry(counts)
    pivots(counts)
    for item, number in sorted(counts.items()):
        check(number > 0, f"{item} 没有产生有效实例")
        print(f"{item}核对通过，共 {number} 项")
