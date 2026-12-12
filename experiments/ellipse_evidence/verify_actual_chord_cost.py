"""精确核验实际护卫弦的重复计数，以及两种顶门下的完整支撑。"""

from fractions import Fraction as F
from math import lcm


def build(j_count, r, capped):
    e = F(1, 10000 * (j_count + 1) ** 2)
    h = r // 128
    groups = {}
    queries = {}
    center = []
    cols = []
    shift, scale = (3, F(5, 2)) if capped else (0, F(1))

    def transform(x):
        return (x + shift) / scale

    for j in range(1, j_count + 1):
        t = j * e
        s = 1 + 2 * t
        b = 1 + t + t * t - e * e / 4
        a = b / s
        bj = b + shift * s
        top = bj / 4 if capped else bj
        queries[j] = (transform(a), bj)
        indices = []
        for i in range(1, r + 1):
            x = F(1, 2) + t + e * (2 * i - r - 1) / (8 * (r + 1))
            indices.append((transform(x), 1 - x - (x - F(1, 2)) ** 2))
        groups[j] = indices
        center.extend(indices)
        xl = (-10 * j_count * e if capped else 0) + e * j / (1000 * (j_count + 1))
        xr = a - e / 8
        for side, x in [('左', xl), ('右', xr)]:
            pts = []
            for i in range(r):
                if i <= h:
                    y = (top - e / 8 + e * (i + 1) / (100 * (h + 2))
                         if side == '左' else e / 1000 + e * (i + 1) / (10000 * (h + 2)))
                else:
                    y = e * (i + 1) / (10000 * (r + 1))
                pts.append((transform(x), y))
            key = j, side
            groups[key] = pts
            cols.append(key)
    points = [p for group in groups.values() for p in group]
    xs = sorted({x for x, _ in points})
    gap = min(b - a for a, b in zip(xs, xs[1:]))
    ymin = min(y for _, y in points)
    high = 20 * (1 + xs[-1]) / gap
    xi = min(gap / 4, xs[0] * ymin / (4 * high))
    for key in cols:
        queries[key] = groups[key][0][0] + xi, high
    return groups, queries, center


def check(j_count, r, capped):
    groups, queries, center = build(j_count, r, capped)
    points = [p for g in groups.values() for p in g]
    assert len(set(points)) == len(points) == 3 * j_count * r
    # 整数化后比较严格斜边、开墙和所选的开顶或闭顶。
    unit = lcm(*(v.denominator for p in points for v in p))
    coords = [(int(x * unit), int(y * unit)) for x, y in points]
    index = {p: i for i, p in enumerate(points)}
    ci = {index[p] for p in center}
    used = set()
    shallow_union = set()
    capsizes = []
    hi = r // 128 + 1
    sx = max(x for x, _ in coords) - min(x for x, _ in coords)
    sy = max(y for _, y in coords) - min(y for _, y in coords)
    # 两个哨兵严格位于所有正交点之外，投影次序用整数键精确比较。
    low_key = [x + (2 + sx) * y for x, y in coords]
    high_key = [(2 + sy) * x + y for x, y in coords]
    for key, (a, b) in queries.items():
        if capped:
            assert 1 <= a < 2 and all(3 * unit < 4 * x < 8 * unit for x, _ in coords)
        aa, bb = a * unit, b * unit
        an, ad, bn, bd = aa.numerator, aa.denominator, bb.numerator, bb.denominator
        xx, yy = bn * ad, an * bd
        ab = an * bn
        pos, neg, bare = set(), [], set()
        for i, (x, y) in enumerate(coords):
            slant = x * xx + y * yy > ab
            if slant:
                bare.add(i)
            if x * ad < an and (4 * y * bd <= bn if capped else y * bd < bn):
                if slant:
                    pos.add(i)
                else:
                    neg.append(i)
        assert pos == {index[p] for p in groups[key]}
        if not isinstance(key, int):
            continue
        # 仅在共同中心底集上，每组中心由自己的斜边精确选出。
        assert bare & ci == pos
        shallow_union.update(pos)
        sides = []
        for side, keys in [('左', low_key), ('右', high_key)]:
            highest = sorted(neg, key=keys.__getitem__, reverse=True)[:hi]
            assert set(highest) == {index[p] for p in groups[key, side][:hi]}
            assert max(keys[i] for i in pos) < min(keys[i] for i in highest)
            sides.append(highest)
        for l in sides[0]:
            for z in sides[1]:
                assert (l, z) not in used
                used.add((l, z))
                xl, yl = coords[l]
                xr, yr = coords[z]
                cap = {i for i, (x, y) in enumerate(coords)
                       if xl < x < xr and yr < y < yl
                       and (y - yl) * (xr - xl) > (yr - yl) * (x - xl)}
                assert ci <= cap
                capsizes.append(len(cap))
    assert shallow_union == ci and len(used) == j_count * hi ** 2
    assert sum(capsizes) >= j_count ** 2 * r * hi ** 2
    print(f"{'闭顶尖角' if capped else '开三角形'}，组数 {j_count}，迹重 {r}，"
          f"点数 {len(points)}，实际弦 {len(used)}，弦上总数 {sum(capsizes)}，"
          f"中心点贡献 {len(used) * len(ci)}")


def check_shared(j_count, r, capped):
    d = (r - 1) // 128
    k, h = (r + 31) // 32, r // 128
    assert 0 < d < k
    a = F(3, 2)
    slopes = [100 ** j for j in range(1, j_count + 1)]
    common = {(a - F(1, 2 * slopes[-1]), 1 + F(i, 10 * (d + 1))) for i in range(d)}
    groups = {}
    guards = {}
    all_points = set(common)
    for j, s in enumerate(slopes):
        private = set()
        for i in range(r - d):
            x = F(135, 100) + F(i + 1, 100 * (r - d + 1))
            private.add((x, s * (a - x + F(1, 1000))))
        groups[j] = common | private
        all_points.update(private)
        for side, start in [('左', F(5, 4)), ('右', F(29, 20))]:
            x = start + F(j + 1, 100 * (j_count + 1))
            high = {(x, s * (a - x) - F(s * i, 10000 * (h + 1))) for i in range(h + 1)}
            low = {(x, F(i + 1, 10000 * r)) for i in range(r - h - 1)}
            guards[j, side] = high
            groups[j, side] = high | low
            all_points.update(high | low)
    assert len(all_points) == d + j_count * (3 * r - d)
    xs = sorted({x for x, _ in all_points})
    delta = min(u - v for u, v in zip(xs[1:], xs))
    ymax = max(y for _, y in all_points)
    ymin = min(y for _, y in all_points)
    big = 20 * (1 + xs[-1]) * (1 + ymax) / delta
    xi = min(delta / 4, xs[0] * ymin / (4 * big))
    def trace(wall, b):
        return {(x, y) for x, y in all_points if x < wall and
                (4*y <= b if capped else y < b) and wall*y + b*x > wall*b}
    for j, s in enumerate(slopes):
        assert trace(a, a*s) == groups[j]
        for side, t in [('左', F(3*s, 4)), ('右', F(5*s, 4))]:
            private = groups[j] - common
            assert min(y + t*x for x, y in guards[j, side]) > max(y + t*x for x, y in private)
            x = next(iter(guards[j, side]))[0]
            assert (x < min(z[0] for z in private) if side == '左' else
                    x > max(z[0] for z in private))
            assert trace(x + xi, big) == groups[j, side]
    print(f"{'闭顶尖角' if capped else '开三角形'}，共享点 {d}，每点不交窗口至少 {j_count}，"
          f"点数 {len(all_points)}，迹重 {r}")


if __name__ == "__main__":
    for model in [False, True]:
        for j, r in [(2, 16), (4, 128), (12, 128), (8, 256)]:
            check(j, r, model)
        check_shared(6, 384, model)
