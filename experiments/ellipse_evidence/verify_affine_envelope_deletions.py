"""38gv 的精确有限核验。使用 Python 3 运行，须保留断言。"""

from bisect import bisect_right
from collections import Counter
from fractions import Fraction as F
from itertools import combinations


def affine(col, z):
    return col[1]*z + col[2]


def value(col, x, p):
    return affine(col, x*x) - col[0]*x - col[0]**2*x**(p+1)


def make_case(p, count, share):
    # 每个旧列在新列一个独立空隙内获胜，随后按相反顺序在远处重新获胜。
    centers = [F(1, 2**(10 + 12*i)) for i in reversed(range(count))]
    cols = [(F(1), F(0), F(0))]
    starts = [0] * count
    power = 0
    for i in reversed(range(count)):
        power = (2*power + centers[i].denominator.bit_length() + 12 + p - 2)//(p - 1)
        starts[i] = F(2**power)
        power = (power + 6) * p
    for x, far in zip(centers, starts):
        cols.append(((64*far)**(-p), -1/(2*x), -x/128))

    targets = {centers[0]/65536: {0}, centers[0]/32768: {0}, 8*centers[-1]: {0}}
    for i, (x, far) in enumerate(zip(centers, starts), 1):
        targets[x/320] = {0, i} if share == '左' else {0}
        targets[4*x] = {0}
        for t in (x/32, x/16, x, far, 2*far, 3*far):
            targets[t] = {i}
        if share == '右' and i == count:
            targets[5*x] = {0, i}

    points = []
    for x, wanted in sorted(targets.items()):
        heights = [value(col, x, p) for col in cols]
        ceiling = min(heights[i] for i in wanted)
        floor = max((y for i, y in enumerate(heights) if i not in wanted), default=ceiling - 1)
        assert floor < ceiling, (p, share, wanted, x, heights.index(max(heights)))
        points.append((x, (floor + ceiling) / 2))
    return cols, points


def breakpoints(lines):
    # 枚举正半轴的真折点。重合直线没有独立折点，多线共点只计一次。
    points = set()
    for a, b in combinations(lines, 2):
        if a[1] == b[1]:
            continue
        z = (a[2] - b[2]) / (b[1] - a[1])
        if z > 0 and all(affine(c, z) <= affine(a, z) for c in lines):
            points.add(z)
    return points


def band(s):
    j = s.numerator.bit_length() - s.denominator.bit_length()
    if s < F(2)**j:
        j -= 1
    assert F(2)**j <= s < F(2)**(j+1)
    return j


def check_case(p, cols, points):
    stats = Counter()
    m, n = len(cols), len(points)
    xs = [x for x, y in points]
    assert all(0 < x < y for x, y in zip(xs, xs[1:]))
    traces = [{j for j, (x, y) in enumerate(points) if y < value(col, x, p)} for col in cols]
    assert all(len(a & b) <= 1 for a, b in combinations(traces, 2))
    bands = [band(c[0]) for c in cols]
    inner = [sorted(t for t in tr if (8*xs[t])**p * cols[i][0] < 1) for i, tr in enumerate(traces)]
    paths = [[t for t in tr[:-1] if xs[t] > 8*xs[tr[1]]] if len(tr) >= 3 else [] for tr in inner]
    assert sum(map(len, inner)) - sum(map(len, paths)) <= 2*n + 5*m
    edges = sorted((a, c, i) for i, path in enumerate(paths) for a, c in zip(path, path[1:]))
    witnesses = {}
    for (a, c, i), (b, d, j) in combinations(edges, 2):
        if not a < b < c < d:
            continue
        assert b not in traces[i] and c not in traces[j]
        assert bands[j] <= bands[i] - 2
        ai, dj = inner[i].index(a), inner[j].index(d)
        aa = inner[i][ai-1] if a in traces[j] else a
        dd = inner[j][dj+1] if d in traces[i] else d
        assert aa not in traces[j] and dd not in traces[i]
        assert xs[dd]**p * cols[i][0] > 1
        q = next(t for t in inner[j][:2] if t not in traces[i])
        assert xs[inner[i][ai-1]] <= xs[aa] < xs[q] < xs[b]/8
        witnesses.setdefault((i, a), b)
        stats['交叉'] += 1
        stats['左替换'] += aa != a
        stats['右替换'] += dd != d

    for j in sorted(set(bands)):
        batch = [i for i in range(m) if bands[i] == j]
        old = [col for col in cols if col[0] < F(2)**(j-1)]
        later = [col for col in cols if col[0] < F(2)**(j+1)]
        v = breakpoints(old)
        vv = breakpoints(later)
        cuts = set()
        for i in batch:
            if not paths[i]:
                continue
            lo, hi = xs[paths[i][0]]**2, xs[paths[i][-1]]**2
            for z in (lo, hi):
                assert all(affine(cols[i], z) > affine(col, z) for col in old)
            cuts.update(z for z in v if lo <= z <= hi)
        assert len(vv) <= len(v) - len(cuts) + 2*(len(later) - len(old))
        stats['删除'] += len(cuts)
        cuts = sorted(cuts)
        count = 0
        projected = []
        for i in batch:
            groups = {}
            for t in paths[i]:
                groups.setdefault(bisect_right(cuts, xs[t]**2), []).append(t)
            count += len(groups)
            ids = list(groups)
            projected.extend(list(zip(ids, ids[1:]))[1:-1])
            for group in groups.values():
                bad = [witnesses[i, a] for a in group[:-1] if (i, a) in witnesses]
                assert len(bad) <= 5
                if not bad:
                    continue
                stats['同单元见证'] += len(bad)
                z1, z2 = xs[group[0]]**2, xs[group[-1]]**2
                line = max(old, key=lambda col: affine(col, (z1 + z2)/2))
                def gap(x):
                    return affine(cols[i], x*x) - affine(line, x*x)
                s = cols[i][0]
                assert all(gap(xs[b]) < F(65, 64)*s*xs[b] for b in bad)
                assert sum(gap(xs[t]) <= s*xs[t]/2 for t in group) <= 1
        assert len(projected) == len(set(projected)) <= 2*len(cuts)
        assert count <= 2*len(cuts) + 3*len(batch)
        stats['压缩内部边'] += len(projected)
        stats['单元'] += count
    assert stats['删除'] <= 4*m and stats['单元'] <= 11*m
    assert sum(map(len, paths)) <= 2*n + 6*stats['单元']
    assert sum(map(len, inner)) <= 4*n + 71*m
    assert sum(map(len, traces)) <= 22*n + 98*m
    return stats


def check_contraction():
    # 穷举两条路径共至多一个点、无严格交叉的所有八行情形与所有切分。
    paths = [list(path) for k in range(4, 9) for path in combinations(range(8), k)]
    checks = 0
    for a, b in combinations(paths, 2):
        if len(set(a) & set(b)) > 1:
            continue
        if any(u < v < w < z or v < u < z < w
               for u, w in zip(a, a[1:]) for v, z in zip(b, b[1:])):
            continue
        for mask in range(128):
            cells = [(mask & ((1 << i) - 1)).bit_count() for i in range(8)]
            used = set()
            for path in (a, b):
                ids = sorted({cells[t] for t in path})
                for edge in list(zip(ids, ids[1:]))[1:-1]:
                    assert edge not in used
                    used.add(edge)
            checks += 1
    assert checks > 0
    print(f"八行双路径及有序切分共检验 {checks} 组。")


def main():
    if not __debug__:
        raise RuntimeError("请启用断言。")
    check_contraction()
    # 同一断点坐标在新高度重现，验证按旧值删除而非横坐标集合差计数。
    old = [(F(1), F(k), F(-k)) for k in range(3)]
    new = [(F(2), b, d+1) for _, b, d in old]
    assert breakpoints(old) == breakpoints(old + new) == {1}
    assert max(affine(c, 1) for c in old) < max(affine(c, 1) for c in new)
    for p in (2, 3):
        totals = Counter()
        for count in range(1, 6):
            for share in ('无', '左', '右'):
                cols, points = make_case(p, count, share)
                result = check_case(p, cols, points)
                assert result['交叉'] >= count
                assert result['删除'] >= count - 1
                totals.update(result)
        for name in ('交叉', '左替换', '右替换', '删除', '同单元见证', '压缩内部边'):
            assert totals[name] > 0, name
        print(f"{p+1} 次核 15 组有理实例通过，{dict(totals)}。")


if __name__ == '__main__':
    main()
