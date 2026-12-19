"""笔记 710–714。复核同高拆分、反向分批和在公共折线处裁开的完整降面。"""

from collections import Counter
from fractions import Fraction as Q
from functools import lru_cache
from itertools import pairwise, product
from random import Random

from verify_histogram_cuttings import measure, ordered
from verify_local_cuttings import check
from verify_marked_columns_and_old_sides import (
    LENGTH, area, at, cap, common_part, make_roof, value
)
from verify_two_ended_batches_and_crossing_strings import losses


def windows(length, root):
    """从最大完整二次幂开始。首批只取靠近区间中间的部分。"""
    if length <= 0:
        return []
    lists = []
    for j in reversed(range(1, length.bit_length())):
        a, b = 1 << (j-1), 1 << j
        if root and not lists and length >= 4:
            b = 3*b//4 + 1
        lists.append(range(length-b+1, length-a+1))
    return lists + [range(length, length+1)]


def check_windows(stats):
    """对每一张表枚举可能终点，用最早的前端检验每批最大长度。"""
    for length in list(range(1, 1025)) + [2**k+j for k in range(11, 51) for j in (-1, 0, 1)]:
        for root in (False, True):
            groups = windows(length, root)
            check(len(groups) == length.bit_length(), "分批数量错误")
            last_low = last_high = 0
            for i, group in enumerate(groups):
                check(last_high < group[0] <= group[-1] <= length, "位置表交错")
                check(group[-1]-last_low <= 8*len(group), "分批行数乘子过大")
                if root and not i:
                    check(4*group[0] >= length, "根的首批可能过短")
                last_low, last_high = group[0], group[-1]
                stats["分批位置表"] += 1
            check(last_low == length, "末批没有抵达终点")


def tree(path, f, up):
    """把下树翻转成向上生长，返回区间、进入线、旧反端、两极值、中位和反端位置。"""
    intervals = path if up else [(-b, -a) for a, b in path]
    stack = [(0, len(path), f if up else -f, None)]
    while stack:
        l, r, d, prior = stack.pop()
        s = max(a for a, b in intervals[l:r])
        t = min(b for a, b in intervals[l:r])
        hits = [i for i in range(l, r) if intervals[i][1] == t]
        i = hits[len(hits)//2]
        j = next(k for k in range(l, r) if intervals[k][0] == s)
        yield l, r, d, prior, s, t, i, j, hits
        if i > l:
            stack.append((l, i, t, s))
        if i+1 < r:
            stack.append((i+1, r, t, s))


def runs(path):
    """逐横行扫描，直接列出全部最大连续段。"""
    for y in range(min(a for a, b in path), max(b for a, b in path)):
        start = None
        for i, (a, b) in enumerate(list(path)+[(0, 0)]):
            if a <= y < b:
                if start is None:
                    start = i
            elif start is not None:
                yield start, i, y
                start = None


def check_trees(path, stats):
    f = (max(a for a, b in path)+min(b for a, b in path))//2
    check(all(a < f < b for a, b in path), "共同内线未在所有块内")
    rows = Counter()
    for up in (False, True):
        intervals = path if up else [(-b, -a) for a, b in path]
        level, removed = set(), Counter()
        for l, r, d, prior, s, t, i, j, hits in tree(path, f, up):
            removed[i] += 1
            check(t >= d and s < d, "进入位置不合法")
            check(intervals[j][0] == s and intervals[j][1] >= t, "反端见证不完整")
            around = [intervals[k][1] for k in (l-1, r) if 0 <= k < len(path)]
            if prior is not None:
                check(prior >= s and max(around) == d, "未找到父节点的端线")
                stats["反端严格变化"] += int(prior != s)
            for k in hits:
                key = k, len(hits).bit_length()
                check(key not in level, "同档节点重复认领同一个停止块")
                level.add(key)
            for y in range(d, t):
                check(all(h <= y for h in around), "新行端点没有外露")
                rows[l, r, y if up else -1-y] += 1
            stats["同高空批节点"] += int(t == d)
            stats["树节点"] += 1
        check(removed == Counter(range(len(path))), "没有逐块恰好停止一次")
    check(rows == Counter(runs(path)), "两向取出的行不等于极大行清单")
    stats["极大行"] += len(rows)
    stats["路径"] += 1


def check_geometry(path, rng, stats):
    """用两种横向变化的整树，在有理屋面上验证降面、裁剪和剖分体积。"""
    slopes, supports = make_roof(rng)
    size = len(path)
    grid = [Q(i, size) for i in range(size+1)]
    f = (max(a for a, b in path)+min(b for a, b in path))//2

    @lru_cache(None)
    def full(l, r, a, b):
        return cap(a, b, grid[l], grid[r], slopes, supports)

    @lru_cache(None)
    def part(l, r, start, end, up):
        """先取完整四角上壳，再裁剪到所用半区。"""
        a, b = (start, end) if up else (-end, -start)
        graph = full(l, r, a, b)
        p, q = (max(a, f), b) if up else (a, min(f, b))
        check(p < q, "裁剪区域没有宽度")
        border = tuple(at(k, grid[i], slopes) for k, i in ((p, l), (q, l), (q, r), (p, r)))
        pieces = []
        for h, poly in graph[1]:
            v = common_part(poly, border)
            if len(v) >= 3 and area(v):
                pieces.append((h, v))
        check(sum(area(v) for h, v in pieces) == area(border), "裁剪后没有覆盖原半区")
        return None, pieces

    def lower(high, low):
        ordered(high, low, stats)
        stats["比较图"] += 1

    def turn(l, r, s, t, up):
        return part(l, r, s, t, up)

    def mass(l, r, s, t, up):
        return measure(turn(l, r, s, t, up))

    expected = sum(measure(full(i, i+1, y, y+1)) for i, (a, b) in enumerate(path)
                   for y in range(a, b))
    expected -= sum(measure(full(i, i+1, a, b)) for i, (a, b) in enumerate(path))
    removed = Q(0)
    for up in (False, True):
        for l, r, d, prior, s, t, i, j, hits in tree(path, f, up):
            if prior is not None:
                lower(turn(l, r, prior, d, up), turn(l, r, s, d, up))
                removed += mass(l, r, prior, d, up)-mass(l, r, s, d, up)
            v = d
            for table in windows(t-d, prior is None):
                w = d+rng.choice(table)
                old = Q(0)
                if prior is not None or v != d:
                    lower(turn(l, r, s, v, up), turn(l, r, s, w, up))
                    old += mass(l, r, s, v, up)
                    # 在分界另一侧，完整比较仍然保留上下次序。
                    outer = lambda k: full(l, r, s, k) if up else full(l, r, -k, -s)
                    lower(outer(v), outer(w))
                for y in range(v, w):
                    roof = full(l, r, y, y+1) if up else full(l, r, -y-1, -y)
                    lower(roof, turn(l, r, s, w, up))
                    old += measure(roof)
                delta = old-mass(l, r, s, w, up)
                check(delta >= 0, "批次体积为负")
                removed += delta
                v = w
            check(v == t, "分批未走到本节点终点")
            split = mass(l, r, s, t, up)
            for a, b in pairwise(sorted({l, i, i+1, r})):
                lower(turn(l, r, s, t, up), turn(a, b, s, t, up))
                split -= mass(a, b, s, t, up)
            check(split >= 0, "拆分取出负体积")
            removed += split
            final = path[i][0] if up else -path[i][1]
            lower(turn(i, i+1, s, t, up), turn(i, i+1, final, t, up))
            removed += mass(i, i+1, s, t, up)-mass(i, i+1, final, t, up)
    check(removed == expected > 0, "两树的体积之和与整层积分不同")
    stats["有理屋面"] += 1


def main():
    stats = Counter()
    rng = Random(714)
    check_windows(stats)
    variants = [(0, 7), (2, 6), (0, 6), (1, 5), (1, 8), (2, 5)]
    for count in range(1, 7):
        for path in product(variants, repeat=count):
            if all(x != y for x, y in pairwise(path)):
                check_trees(path, stats)
    for s in range(2, 61):
        path = [(0, 4*s), (-2*s, 5*s), (-3*s, 7*s), (-s, 6*s), (0, 4*s)]
        check(all(losses(path, 2, f) == (3*s, 3*s) for f in range(1, 4*s)), "五块退回量有误")
        translated = [(i, 4*s+i) for i in range(s+1)]
        names = [z[7] for z in tree(translated, 2*s, True)]
        check(names == [s]*(s+1), "平移例的见证复用量有误")
        stats["两类例子"] += 1
    for i in range(20):
        path = [(rng.randint(0, 5), rng.randint(8, LENGTH)) for j in range(4+i%4)]
        check_geometry(path, rng, stats)
    for label, count in sorted(stats.items()):
        print(f"{label}核对通过，共 {count} 项")


if __name__ == "__main__":
    main()
