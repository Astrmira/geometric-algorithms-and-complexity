"""逐段核对真上沿上的出口、选行费用与实际直线穿过子层的重数。"""
from fractions import Fraction as Q
from itertools import combinations
from random import Random


def value(plane, point):
    a, b, c = plane
    x, y, _ = point
    return a*x + b*y + c


def floor_planes(corners):
    """从四个提升点独立枚举向上的支撑平面。"""
    faces = set()
    for p, q, r in combinations(corners, 3):
        if p[0] == r[0]:
            r, q = q, r
        elif p[0] != q[0]:
            p, q, r = q, r, p
        assert p[0] == q[0] and p[0] != r[0]
        b = (p[2]-q[2])/(p[1]-q[1])
        a = (r[2]-p[2]-b*(r[1]-p[1]))/(r[0]-p[0])
        plane = (a, b, p[2]-a*p[0]-b*p[1])
        if all(value(plane, v) >= v[2] for v in corners):
            faces.add(plane)
    assert 1 <= len(faces) <= 2
    return sorted(faces)


def open_cut(vals):
    """在参数区间内解严格线性不等式组，返回开交段是否非空。"""
    lo, hi = Q(0), Q(1)
    for u, v in vals:
        if u <= 0 and v <= 0:
            return False
        if u <= 0:
            lo = max(lo, u/(u-v))
        if v <= 0:
            hi = min(hi, u/(u-v))
    return lo < hi


def example(h, rng):
    slopes = [Q(rng.randrange(-12, 13), 32) for _ in range(h)]
    roof = [(slopes[j], -2*j-1, j*(j+1)) for j in range(h)]
    turn = [Q(0)] + [(v-u)/2 for u, v in zip(slopes, slopes[1:])] + [Q(0)]

    def vertex(i, x):
        y = i+turn[i]*x
        z = min(value(plane, (x, y, 0)) for plane in roof)
        assert all(value(roof[j], (x, y, 0)) == z for j in (i-1, i) if 0 <= j < h)
        return x, y, z

    rows = [[vertex(i, Q(t)) for t in (0, 1)] for i in range(h+1)]
    floors = {(i, j): floor_planes(rows[i]+rows[j]) for i, j in combinations(range(h+1), 2)}
    assert all(floors[i, i+1] == [roof[i]] for i in range(h))
    for (i, j), faces in floors.items():
        assert all(min(value(f, v) for f in faces) < v[2]
                   for t in range(i+1, j) for v in rows[t])

    def scan(seg):
        # 只从直段与外部边界的真交点建立出口表，随后直接裁剪所有子层作对照。
        side = [tuple(v[0] for v in seg), tuple(1-v[0] for v in seg)]
        up = [tuple(value(plane, v)-v[2] for v in seg) for plane in roof]
        blue = [tuple(v[1]-i-turn[i]*v[0] for v in seg) for i in range(h+1)]
        whole = [tuple(v[2]-value(f, v) for v in seg) for f in floors[0, h]]
        constraints = side+up+[blue[0], tuple(-x for x in blue[h])]
        hits = []
        for idx in range(-2, 2+h):
            if idx < 0:
                t = Q(idx+2)
            else:
                u, v = constraints[idx]
                if u*v >= 0:
                    continue
                t = u/(u-v)
            if any(u+t*(v-u) <= 0 for k, (u, v) in enumerate(constraints) if k != idx):
                continue
            if max(u+t*(v-u) for u, v in whole) <= 0:
                continue
            signs = [u+t*(v-u) for u, v in blue]
            assert 0 not in signs
            hits.append((sum(z > 0 for z in signs)-1, idx))
        visit = set()
        for (i, j), faces in floors.items():
            if i+1 == j:
                continue
            cond = side+up+[blue[i], tuple(-x for x in blue[j])]
            if any(open_cut(cond+[tuple(v[2]-value(f, v) for v in seg)]) for f in faces):
                visit.add((i, j))
                assert any(i <= k < j for k, _ in hits)
        assert bool(visit) == bool(hits) == ((0, h) in visit)
        # 枚举所有相邻行的切法等价于这一次最长路递推。
        best = [0]
        for j in range(1, h+1):
            best.append(max(best[i]+int((i, j) in visit) for i in range(j)))
        assert best[-1] <= 2
        return hits, visit, best[-1]

    exits, visits = [], []
    double = 0
    counts = [0, 0, 0]
    for ident in range(160):
        seg = []
        mid = rng.randrange(h)
        for _ in range(2):
            x = Q(rng.randrange(-600, 1600), 1009)
            y = mid+Q(rng.randrange(-2200, 3200), 1013)
            z = -y*y-Q(rng.randrange(-2600, 200*h*h), 1019)
            seg.append((x, y, z))
        hits, visit, multiplicity = scan(seg)
        assert len(hits) <= 6
        double += int(multiplicity == 2)
        visits.append(visit)
        for row, idx in hits:
            counts[0 if idx < 0 else 1 if idx < 2 else 2] += 1
            exits.append((row, ident, rng.randrange(1, 5000)))
    exits.sort()
    for p in (Q(1), Q(4, 7), Q(2, 9), Q(1, 23), Q(3, 125), Q(1, 1000)):
        walls, bucket = {}, []
        for event in exits:
            bucket.append(event)
            if p*len(bucket) >= 1:
                row, _, price = min(bucket, key=lambda item: item[2])
                for v in (row, row+1):
                    if 0 < v < h:
                        walls[v] = min(walls.get(v, price), price)
                bucket = []
        assert len(walls) <= 2*p*len(exits)
        assert sum(walls.values()) <= 2*p*sum(t for _, _, t in exits)
        cuts = [0]+sorted(walls)+[h]
        loads = [p*sum((i, j) in vs for vs in visits) for i, j in zip(cuts, cuts[1:])]
        assert max(loads) <= 4 and sum(loads) <= p*len(exits)
    return counts, double


def main():
    rng = Random(11091110)
    totals, twos = [0]*3, 0
    cases = 0
    for h in (4, 6, 8, 11):
        for _ in range(3):
            c, d = example(h, rng)
            totals = [a+b for a, b in zip(totals, c)]
            twos += d
            cases += 1
    assert min(totals) > 0 and twos > 0
    print(f"核对 {cases} 组有理折面、{cases*160} 条实际直段、{cases*6} 组选行。")
    print(f"端点、侧面、上沿出口分别为 {totals}，能达到两个不同子层的直段有 {twos} 条。")


if __name__ == "__main__":
    main()
