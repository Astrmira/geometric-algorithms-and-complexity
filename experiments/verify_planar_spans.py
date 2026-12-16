"""用有理直线排列验证跨越、邻面的极值收费及两标签放回的概率。"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations
from random import Random

from verify_face_skeletons import walks
from verify_local_cuttings import check


def sample_lines(rng, n):
    # 把所有直线截在最后一次横穿以外。无穷面保留自由端点。
    while True:
        a = rng.sample(range(-1001, 1002), n)
        b = rng.sample(range(-6001, 6002), n)
        xs = {(i, j): F(b[j]-b[i], a[i]-a[j]) for i, j in combinations(range(n), 2)}
        if len(set(xs.values())) == len(xs):
            return a, b, xs


def arrangement(a, xs):
    bound = max(abs(x) for x in xs.values()) + 1
    loops, ends, _ = walks([-s for s in a], {i: (-bound, bound) for i in range(len(a))}, xs)
    extreme, tips, by_edge = {}, set(), {}
    for f, loop in enumerate(loops):
        corners = set()
        for i, d in enumerate(loop):
            by_edge[d] = f
            if ends[d][1] < 0:
                tips.add(f)
            elif d[2] != loop[(i+1) % len(loop)][2]:
                corners.add(ends[d])
        extreme[f] = corners
    check(len(tips) == 1, "未得到唯一带端点的外面")
    check(all(len(es) == 2 for f, es in extreme.items() if f not in tips), "有界面缺少左右极值")
    return by_edge, ends, extreme, tips


def span_list(a, b, xs, rows, i, removed):
    other = [j for j in range(len(a)) if j not in removed]
    nodes = [(k, x, pair) for k, (x, pair) in enumerate(rows[i]) if set(pair) & set(other)]
    for (k, x, v), (h, y, w) in zip(nodes, nodes[1:]):
        j, = set(v) - {i}
        t, = set(w) - {i}
        # 左端以右及右端以左，所在侧相反才是从上界到下界的跨越。
        if (a[i]-a[j]) * (a[i]-a[t]) < 0:
            continue
        z = (x+y)/2
        signs = tuple((a[i]-a[l])*z + b[i]-b[l] > 0 for l in other)
        yield signs, (v, w), list(range(k+1, h+1))


def audit(rng, n, counts):
    a, b, xs = sample_lines(rng, n)
    by_edge, ends, extreme, tips = arrangement(a, xs)
    rows = [sorted((x, pair) for pair, x in xs.items() if i in pair) for i in range(n)]
    paid = Counter()

    def check_mark(f, mark, removed):
        check(mark in extreme[f], "记录的交点没有给出横向极值")
        if f in tips:
            counts["外面直接计数"] += 1
            paid[f, mark] += 1
        else:
            other, = extreme[f] - {mark}
            check(not set(other) & set(removed), "另一极值使用了需要删除的标签")
            paid[f, other] += 1
            counts["另一极值"] += 1

    for i in range(n):
        for _, endpoints, edges in span_list(a, b, xs, rows, i, (i,)):
            k, = edges
            for way in (-1, 1):
                f = by_edge[i, k, way]
                # 非凸外面可能同时见到两个端点，此时由有向边区分局部角。
                if f not in tips:
                    mark, = extreme[f] & set(endpoints)
                    check_mark(f, mark, (i,))
            counts["单条"] += 1

    for i, j in combinations(range(n), 2):
        v = i, j
        first = {w: (e, ks) for w, e, ks in span_list(a, b, xs, rows, i, v)}
        second = {w: (e, ks) for w, e, ks in span_list(a, b, xs, rows, j, v)}
        for signs in first.keys() & second.keys():
            ei, ki = first[signs]
            ej, kj = second[signs]
            if len(ki) == 2:
                check(len(kj) == 2, "只有一条跨越遇到交点")
                # 沿入边看下一条出边，方向改变给出该扇区中的一个严格极值。
                multiplicities = []
                for h, ks in ((i, ki), (j, kj)):
                    for k, way in ((ks[0], 1), (ks[1], -1)):
                        f = by_edge[h, k, way]
                        check(ends[h, k, way] == v, "入边终点错误")
                        other = j if h == i else i
                        turns_left = (a[other]-a[h])*way > 0
                        # 从入边进入左面的局部扇区，出边位于入向量的左侧。
                        out = 1 if turns_left else -1
                        k2 = (kj if h == i else ki)[int(out > 0)]
                        check(by_edge[other, k2, out] == f, "交点扇区不对应")
                        e1 = ends[h, k, -way]
                        e2 = ends[other, k2, out]
                        markers = [v] if way != out else []
                        for edge, x, direction, is_start in ((h, e1, way, True), (other, e2, out, False)):
                            cross, = set(x) - {edge}
                            left_of_edge = a[cross] > a[edge]
                            # 面沿有向边的左侧行进。从交点出发时比较右侧斜率，终止时取反。
                            if left_of_edge == is_start:
                                markers.append(x)
                        multiplicities.append(len(markers))
                        if len(markers) == 1:
                            check_mark(f, markers[0], v)
                            counts["交点直接定位" if markers[0] == v else "沿边定位"] += 1
                check(sorted(multiplicities) == [1, 1, 2, 2], "相对扇区的六个极值分配有误")
                counts["相交对"] += 1
            else:
                k, = ki
                t, = kj
                fi = {by_edge[i, k, d] for d in (-1, 1)}
                fj = {by_edge[j, t, d] for d in (-1, 1)}
                middle, = (fi & fj) - tips
                check(len(extreme[middle] & set(ei)) == len(extreme[middle] & set(ej)) == 1,
                      "中间面的两个极值没有各用一条跨越")
                for fs, ep in ((fi, ei), (fj, ej)):
                    f, = fs - {middle}
                    mark, = set(ep) - extreme[middle]
                    check_mark(f, mark, v)
                counts["不交对"] += 1
    counts["排列"] += 1
    counts["同角最高次数"] = max(counts["同角最高次数"], max(paid.values(), default=0))


def sample_identity(counts):
    for p in (F(1, 9), F(1, 3), F(3, 5), F(1)):
        for q in (p, p/2):
            for n in range(2, 16):
                for k in (1, 2):
                    for j in range(k, n+1):
                        old = p**(j-k)*(1-p)**(n-j+k)*q**k
                        new = p**j*(1-p)**(n-j)
                        check(old == new*((1-p)*q/p)**k <= new, "放回抽样权重有误")
                        counts["放回概率"] += 1


def main():
    rng = Random(195)
    counts = Counter()
    for n in (5, 7, 9, 12, 15):
        for _ in range(28):
            audit(rng, n, counts)
    sample_identity(counts)
    for key in ("单条", "相交对", "不交对", "交点直接定位", "沿边定位"):
        check(counts[key] > 0, "未覆盖"+key)
    print("跨越和成对跨越的极值核验通过")
    print("，".join(f"{key} {n}" for key, n in sorted(counts.items())))


if __name__ == "__main__":
    main()
