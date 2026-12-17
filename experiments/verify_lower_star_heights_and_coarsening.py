"""以有理数枚举非凸星的重剖、接缝高度极点和两图交叠。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, product


def sub(a, b):
    return tuple(x - y for x, y in zip(a, b))


def cross(p, q):
    return p[0] * q[1] - p[1] * q[0]


def area(p, q, r):
    return cross(sub(q, p), sub(r, p))


def triangles(vertices, pts):
    """按根边枚举所有正向直边三角剖分。"""
    if len(vertices) == 2:
        yield ()
        return
    for j in range(1, len(vertices) - 1):
        a, b, c = vertices[0], vertices[j], vertices[-1]
        if area(pts[a], pts[b], pts[c]) <= 0:
            continue
        for left, right in product(triangles(vertices[:j + 1], pts), triangles(vertices[j:], pts)):
            yield ((a, b, c),) + left + right


def weights(p, t, pts):
    a, b, c = (pts[i] for i in t)
    d = area(a, b, c)
    assert d > 0
    return tuple(Q(w, d) for w in (area(p, b, c), area(a, p, c), area(a, b, p)))


def value(p, mesh, heights, pts):
    vals = set()
    for t in mesh:
        w = weights(p, t, pts)
        if min(w) >= 0:
            vals.add(sum(heights[i] * u for i, u in zip(t, w)))
    assert len(vals) == 1
    return vals.pop()


def proper_cross(a, b, c, d):
    v, w, offset = sub(b, a), sub(d, c), sub(c, a)
    det = cross(v, w)
    if det:
        t, s = Q(cross(offset, w), det), Q(cross(offset, v), det)
        if 0 < t < 1 and 0 < s < 1:
            return tuple(x + t * u for x, u in zip(a, v))
    return None


def edges(mesh):
    return {tuple(sorted(e)) for t in mesh for e in combinations(t, 2)}


def determinant(rows):
    a, b, c = rows
    return (a[0] * (b[1] * c[2] - b[2] * c[1])
            - a[1] * (b[0] * c[2] - b[2] * c[0])
            + a[2] * (b[0] * c[1] - b[1] * c[0]))


def vertices(ineq):
    """枚举三个变量的有界闭多面体的全部顶点，末项取常数，线性式非负。"""
    seen = set()
    for rows in combinations(ineq, 3):
        d = determinant(rows)
        if not d:
            continue
        x = tuple(Q(determinant([r[:i] + (-r[3],) + r[i + 1:3] for r in rows]), d)
                  for i in range(3))
        if x in seen:
            continue
        seen.add(x)
        if all(sum(a * b for a, b in zip(x + (1,), row)) >= 0 for row in ineq):
            yield x


def check_notch(d, offsets, stats):
    pts = [(d, 0), (1, 1), (0, d), (-1, 0), (-d, -d), (0, -1), (0, 0)]
    old = tuple((i, (i + 1) % 6, 6) for i in range(6))
    before = [0, -offsets[0], 0, -offsets[1], 0, -offsets[2], 0]
    # 外三角形的帐篷上界在第一个凹角处取唯一最高点。
    top = ((0, 2, 1), (2, 4, 1), (4, 0, 1))
    bound = [value(p, top, [0, 1, 0, 0, 0, 0], pts) for p in pts]
    assert bound[1] == 1 and max(bound[2:]) < 1
    solutions = []
    meshes = list(triangles(tuple(range(6)), pts))
    assert len(meshes) == 4
    for mesh in meshes:
        assert all(any(i in t for i in (1, 3, 5)) for t in mesh)
        # 凹性化为每条内部对角线一侧的平面支撑另一侧的对顶点。
        ineq = []
        for j, i in enumerate((1, 3, 5)):
            unit = tuple(int(k == j) for k in range(3))
            ineq.append(unit + (-before[i],))
            ineq.append(tuple(-v for v in unit) + (bound[i],))
        for t, u in combinations(mesh, 2):
            if len(set(t) & set(u)) == 2:
                v, = set(u) - set(t)
                l = dict(zip(t, weights(pts[v], t, pts)))
                ineq.append(tuple(l.get(i, 0) - int(v == i) for i in (1, 3, 5)) + (0,))
        assert len(ineq) == 9
        targets = set(pts)
        for (a, b), (c, e) in product(edges(old), edges(mesh)):
            p = proper_cross(pts[a], pts[b], pts[c], pts[e])
            if p is not None:
                targets.add(p)
        for x in vertices(ineq):
            after = (0, x[0], 0, x[1], 0, x[2])
            for p in targets:
                lower = value(p, old, before, pts)
                middle = value(p, mesh, after, pts)
                upper = value(p, top, [0, 1, 0, 0, 0, 0], pts)
                assert lower <= middle <= upper
                stats["交叠点高度"] += 1
            solutions.append(x)
            stats["接缝多面体极点"] += 1
        stats["星形重剖"] += 1
    assert tuple(bound[1:6:2]) in solutions
    assert min(sum(x) for x in solutions) == 0
    assert all(not any(x) for x in solutions if sum(x) == 0)
    assert not any(max(x) < 0 for x in solutions)
    stats["极小高度"] += 1


def meet(t, u, pts):
    """开三角形严格分离检验，允许共边或只碰到顶点。"""
    for p, q in ((t, u), (u, t)):
        for i in range(3):
            a, b = pts[p[i]], pts[p[(i + 1) % 3]]
            if max(area(a, b, pts[j]) for j in q) <= 0:
                return False
    return True


def check_pairs(stats):
    # 在凸六边形上放两只不共三角形的星，接着分别改红蓝两图。
    pts = [(i, i * i) for i in range(6)]
    full = list(triangles(tuple(range(6)), pts))
    assert len(full) == 14
    for d in (2, 3, 4):
        sides = (tuple(range(d + 1)), tuple(range(d, 6)) + (0,))
        for a, b in ((1, 1), (1, 5), (4, 3)):
            cur = pts.copy()
            old = []
            for side, wt in zip(sides, (a, b)):
                center = len(cur)
                cur.append(tuple(Q(sum(pts[i][k] for i in side) + wt * pts[side[0]][k],
                                   len(side) + wt) for k in (0, 1)))
                old.append(tuple((v, side[(j + 1) % len(side)], center)
                                 for j, v in enumerate(side)))
            new = list(product(*(triangles(side, cur) for side in sides)))
            for other in full:
                for pair in new:
                    for prev, nxt in zip(old, pair):
                        for t in other:
                            c0 = sum(meet(t, u, cur) for u in prev)
                            c1 = sum(meet(t, u, cur) for u in nxt)
                            assert (c0 > 0) == (c1 > 0)
                            assert c1 <= len(nxt) * c0
                            stats["三角形与星"] += 1
                            stats["交叠对数增加"] += int(c1 > c0)


def main():
    stats = Counter()
    for d in range(3, 16):
        for v in ((1, 1, 1), (1, 2, 3), (5, 1, 3), (2, 5, 11)):
            check_notch(d, v, stats)
    check_pairs(stats)
    print("非凸星与交叠计数核验通过")
    for key, count in stats.items():
        print(key, count)


if __name__ == "__main__":
    main()
