"""有限检查近点对、加厚标号对的重复数和不同精度下的全部近关联。"""

from bisect import bisect_left, bisect_right
from collections import defaultdict
from fractions import Fraction as Q


def interval_count(values, center, radius):
    return bisect_right(values, center+radius) - bisect_left(values, center-radius)


def close_counts(labels, m):
    # 第一个坐标单位为 1/m，第二个为 1/m²。
    columns = defaultdict(list)
    for i, j in labels:
        columns[i].append(j)
    for ys in columns.values():
        ys.sort()
    maxima = {p: Q(1) for p in labels}
    for d in range(1, m+1):
        total = 0
        for i, j in labels:
            near = range(i-1, i+2) if d == m else (i,)
            local = sum(interval_count(columns.get(a, ()), j, d) for a in near)
            total += local
            maxima[i, j] = max(maxima[i, j], Q(local, d))
        assert len(labels)**2*d <= total*2*m**3
        assert total <= 9*len(labels)*d
    assert sum(maxima.values()) <= 9*len(labels)


def verify_grid(m):
    # 每条直线上恰好 m 项。先剥除低度端点至两侧均达到门槛。
    assert m % 4 == 0
    points = defaultdict(set)
    lines = defaultdict(set)
    for k in range(m//4):
        for h in range(m*m, 3*m*m//2):
            for i in range(m):
                p = i, h+k*i
                points[p].add((k, h))
                lines[k, h].add(p)
    cutoff = max(1, m//16)
    while True:
        changed = False
        for left, right in ((points, lines), (lines, points)):
            for x in list(left):
                if len(left[x]) < cutoff:
                    changed = True
                    for y in left.pop(x):
                        right[y].remove(x)
        if not changed:
            break
    flags = sum(map(len, points.values()))
    assert flags == sum(map(len, lines.values())) and flags >= m**4//20
    close_counts(points, m)
    close_counts(lines, m)

    intercepts = defaultdict(list)
    for k, h in lines:
        intercepts[k].append(h)
    for bs in intercepts.values():
        bs.sort()
    near_counts = {}
    for d in (0, 1, 2, m//2, m, 2*m, m*m):
        all_pairs = sum(interval_count(bs, j-k*i, d)
                        for i, j in points for k, bs in intercepts.items())
        near_counts[d] = all_pairs
        assert flags <= all_pairs <= max(1, d)*m**4
        if d:
            assert all_pairs * 200 >= m**4*d
    assert near_counts[0] == flags
    assert near_counts[m*m] == len(points)*len(lines)

    # 用每个横坐标列的有序纵坐标逐行加厚，直接查验同一对的来源。
    cols = defaultdict(list)
    for i, j in points:
        cols[i].append(j)
    for js in cols.values():
        js.sort()
    worst = 0
    for d in (1, m//2, m):
        distinct = sources = 0
        for (k, h), row in lines.items():
            covered = defaultdict(int)
            for i, j in row:
                for a in (range(i-1, i+2) if d == m else (i,)):
                    js = cols.get(a, ())
                    for b in js[bisect_left(js, j-d):bisect_right(js, j+d)]:
                        assert abs(b-k*a-h) <= 2*d
                        covered[a, b] += 1
                        sources += 1
            worst = max(worst, max(covered.values()))
            distinct += len(covered)
        assert worst <= 3 and sources <= 3*distinct
        if 2*d in near_counts:
            assert distinct <= near_counts[2*d]
    print("格点参数", m, "指定旗数", flags, "逆平方尺度全部近关联",
          near_counts[1], "逆一次尺度全部近关联", near_counts[m], "最大来源数", worst)


if __name__ == "__main__":
    for size in (8, 12, 16, 24):
        verify_grid(size)
