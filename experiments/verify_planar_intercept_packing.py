"""独立复算笔记 276 的楔、三角形覆盖、分割和二进求和。"""
from collections import defaultdict
from fractions import Fraction as F
from itertools import combinations
from random import Random


def cross(p, q, r):
    return (q[0]-p[0])*(r[1]-p[1]) - (q[1]-p[1])*(r[0]-p[0])


def slope(p, q):
    return F(q[1]-p[1], q[0]-p[0])


def height(p, q, x):
    return p[1] + slope(p, q)*(x-p[0])


def inside(triangle, p):
    signs = [cross(triangle[i-1], triangle[i], p) for i in range(3)]
    return min(signs) >= 0 or max(signs) <= 0


def in_hull(points, p):
    return any(inside(t, p) for t in combinations(points, 3))


def check_windows():
    """直接枚举跨条弦、同条坏点对、截线上的位置和角序。"""
    rng = Random(276)
    hits = [0]*6
    for mode in range(3):
        for _ in range(75):
            p, q = (0, 0), (29, 0)
            pts = []
            for x in range(1, 29):
                while True:
                    y = ([0, 10000*x*(29-x), 1000*(x-15)**2+100000][mode]
                         + rng.randrange(-25000, 100000))
                    if all(cross(a, b, (x, y)) != 0
                           for a, b in combinations([p, q, *pts], 2)):
                        break
                pts.append((x, y))
            chosen = [u for u in pts if u[1] > 0 and rng.randrange(4)]
            for width in (2, 5, 10):
                block = {u: (u[0]-1)//width for u in pts}
                good, angle, wedge = [], {}, {}
                prior = {}
                for u in chosen:
                    early = [p]+[a for a in chosen if block[a] < block[u]]
                    late = [q]+[b for b in chosen if block[b] > block[u]]
                    a, b = max(((a, b) for a in early for b in late),
                               key=lambda pair: height(*pair, u[0]))
                    if cross(a, b, u) < 0:
                        assert in_hull((p, a, b, q), u)
                        hits[0] += 1
                        continue
                    good.append(u)
                    prior[u] = early
                    angle[u] = min(slope(a, u) for a in early)
                    order = sorted([v for v in pts if v[0] > u[0]],
                                   key=lambda v: slope(u, v))
                    wedge[u] = {v for v in order if slope(u, q) <= slope(u, v) <= angle[u]}
                    indices = [i for i, v in enumerate(order) if v in wedge[u]]
                    assert not indices or indices[-1]-indices[0]+1 == len(indices)
                    hits[1] += 1

                for u, v in combinations(good, 2):
                    if block[u] == block[v]:
                        if v in wedge[u]:
                            hits[2] += 1
                        elif slope(u, v) < slope(u, q):
                            assert inside((p, u, q), v)
                            hits[3] += 1
                        else:
                            high = min(prior[v], key=lambda a: slope(a, v))
                            assert in_hull((p, high, v, q), u)
                            hits[4] += 1
                    else:
                        assert v in wedge[u] and wedge[v].issubset(wedge[u])
                        cut = F(2*width*(block[u]+1)+1, 2)
                        low, high = height(u, q, cut), height(u, v, cut)
                        for w in wedge[v]:
                            assert low <= height(u, w, cut) <= high
                            hits[5] += 1
    assert min(hits) > 0
    return hits


def evaluate(line, x):
    return line[0]*x+line[1]


def vertical_span(polygon, x):
    values = [height(a, b, x) for a, b in combinations(polygon, 2)
              if min(a[0], b[0]) < x < max(a[0], b[0])]
    return min(values), max(values)


def check_walls():
    """枚举每个样本与墙的相位。交点、格子符号和凸集剖面各自直接计算。"""
    rng = Random(2761)
    lines = [(m, 100*i) for i, m in enumerate((20, -19, 12, -5, 17, -18, 1, 6))]
    polygons = []
    for line in lines:
        xx = rng.randrange(-8, -2)
        top = (xx, evaluate(line, xx)+rng.randrange(70, 130))
        polygons.append(((-16, evaluate(line, -16)), (13, evaluate(line, 13)), top))
    vertical = [F(-16, 3), F(-7, 3)]
    cuts = [F(0)]
    slices = [vertical_span(t, cuts[0]) for t in polygons]
    assert all(a[1] < b[0] for a, b in zip(slices, slices[1:]))
    pts = []
    for i in range(112):
        x = F(-8*112+i*8+3, 112)
        line = lines[i % len(lines)]
        y = evaluate(line, x) + rng.randrange(1, 29)
        if x in vertical or any(y == evaluate(g, x) for g in lines):
            continue
        pts.append((x, y))

    counts = [0]*5
    full = len(lines)
    for r in (2, 3, 4):
        stride = (len(pts)+r*r-1)//(r*r)
        samples = list(combinations(lines, r))
        burden = defaultdict(int)
        for sample in samples:
            groups = defaultdict(list)
            for u in pts:
                signature = (sum(u[0] > z for z in vertical),
                             tuple(u[1] > evaluate(g, u[0]) for g in sample))
                groups[signature].append(u)
            for poly in polygons:
                vertices = []
                for a, b in combinations(sample, 2):
                    x = F(b[1]-a[1], a[0]-b[0])
                    vertices.append((x, evaluate(a, x)))
                vertices.extend((x, evaluate(g, x)) for x in vertical for g in sample)
                seen = sum(any(inside(poly, p) for p in cell) for cell in groups.values())
                assert seen <= 1+r+len(vertical)+sum(inside(poly, v) for v in vertices)
                counts[0] += 1

            for cell in groups.values():
                for phase in range(stride):
                    splits = cell[phase::stride]
                    assert all(b-a <= stride for a, b in zip(
                        [-1]+[cell.index(p) for p in splits],
                        [cell.index(p) for p in splits]+[len(cell)-1]))
                for u in cell:
                    x, y = u
                    moved = x+F(1, 1000000)
                    assert all((y > evaluate(g, x)) == (y > evaluate(g, moved))
                               for g in lines)
                    levels = [evaluate(g, moved) for g in sample]
                    floor = max([m for m in levels if m < y]+[-10000])
                    roof = min([m for m in levels if m > y]+[10000])
                    assert floor < y < roof
                    burden[u] += sum(floor <= evaluate(g, moved) <= roof for g in lines)
                    counts[1] += 1
                    for line, poly in zip(lines, polygons):
                        lo, hi = vertical_span(poly, moved)
                        if max(floor, lo) > min(roof, hi):
                            continue
                        if floor <= evaluate(line, moved) <= roof:
                            counts[2] += 1
                        elif lo <= floor <= hi:
                            counts[3] += 1
                        else:
                            assert lo <= roof <= hi
                            counts[3] += 1
        for val in burden.values():
            assert val*(r+1) <= len(samples)*(2*full+2*(r+1))
            counts[4] += 1
    assert min(counts) > 0
    return counts


def check_scales():
    """将八次根和平方根向下取为二次幂，复算小尺度和与端点界。"""
    count = 0
    for k in range(1, 101):
        t = 1 << k
        s = 16*t**3
        wall = F(0)
        angular = F(0)
        for i in range(s.bit_length()):
            w = F(1, 1 << i)
            freq = w if i <= k else F(1, t*(1 << ((i-k+7)//8)))
            r = F(1, 1 << max(0, (i-k+1)//2))
            assert r/freq <= 2*t
            wall += r/w
            angular += t*w/(r*freq*freq)
            count += 1
        assert wall <= 20*t*t and angular <= 50*t*t
    return count


if __name__ == "__main__":
    a, b, c, d, e, f = check_windows()
    print(f"跨条盖住 {a}，连续角序 {b}，合格同条对 {c}，低线 {d}，高线 {e}，截段包含 {f}，均通过。")
    a, b, c, d, e = check_walls()
    print(f"排列访问 {a}，候选墙 {b}，遇基边 {c}，经端点 {d}，平均穿越 {e}，均通过。")
    print(f"二进尺度 {check_scales()} 项，均通过。")
