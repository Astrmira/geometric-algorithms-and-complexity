"""笔记 263。用整数消元对全部平面刺点检验三凸包条件，无须离散化刺点。"""
from itertools import combinations, product
from math import comb


def region(points):
    """取两个端点间的上弦和全部下弦。各直线用 (a x+b)/c 表示，c 为正。"""
    if not points:
        return None
    if len(points) == 1:
        x, y = points[0]
        return x, x, [(0, y, 1)], (0, y, 1)

    def chord(p, q):
        x, y = p
        u, v = q
        assert x < u
        return v - y, u*y - x*v, u - x

    edges = [chord(p, q) for p, q in zip(points, points[1:])]
    assert all(a*f < d*c for (a, _, c), (d, _, f) in zip(edges, edges[1:]))
    return points[0][0], points[-1][0], edges, chord(points[0], points[-1])


def meet(*polygons):
    """先消纵坐标，要求每条下弦延长线均不高于每条上弦，再解横坐标闭区间。"""
    if any(p is None for p in polygons):
        return False
    lo, ld = max(p[0] for p in polygons), 1
    hi, hd = min(p[1] for p in polygons), 1
    if lo > hi:
        return False
    for i, (_, _, edges, _) in enumerate(polygons):
        for j, (_, _, _, (d, e, f)) in enumerate(polygons):
            if i == j:
                continue
            for a, b, c in edges:
                u, v = a*f - d*c, e*c - b*f
                if u > 0 and v*hd < hi*u:
                    hi, hd = v, u
                if u < 0 and -v*ld > -lo*u:
                    lo, ld = -v, -u
                if (u == 0 and v < 0) or lo*hd > hi*ld:
                    return False
    return True


def verify(h, q, reverse=False):
    """构造真实整数坐标并逐个检查会合与删除最弯方向的公共点。"""
    dirs = list(combinations(range(h), 2))
    if reverse:
        dirs.reverse()
    grid = list(product(range(q), repeat=h))
    w = [(64*h*q)**((1 << i)-1) for i in range(h)]
    base = (64*h*q*w[-1])**3
    scale = base**len(dirs)
    curvatures = [base**j for j in reversed(range(len(dirs)))]
    pts = {
        p: (sum(p), scale*sum(x*y for x, y in zip(p, w))
            + sum(c*p[i]*p[j] for c, (i, j) in zip(curvatures, dirs)))
        for p in grid
    }
    assert len(set(pts.values())) == q**h
    lines = []
    groups = []
    for d, (i, j) in enumerate(dirs):
        for p in grid:
            if min(p[i], p[j]) != 0 or max(p[i], p[j]) > q//2:
                continue
            line = [tuple(x + t*(k in (i, j)) for k, x in enumerate(p))
                    for t in range(q - max(p[i], p[j]))]
            assert len(line) >= 2
            lines.append(line)
            groups.append(d)
    assert len(lines) == comb(h, 2)*(q+1)*q**(h-2)
    hulls = [region([pts[p] for p in line]) for line in lines]
    later = [set() for _ in lines]
    for i, j in combinations(range(len(lines)), 2):
        if meet(hulls[i], hulls[j]):
            assert groups[i] != groups[j]
            later[i].add(j)
    tested = incident = 0
    for i, targets in enumerate(later):
        for j in targets:
            for k in targets & later[j]:
                tested += 1
                common = set(lines[i]).intersection(lines[j], lines[k])
                if not common:
                    assert not meet(hulls[i], hulls[j], hulls[k])
                    continue
                assert len(common) == 1 and groups[i] < groups[j] < groups[k]
                assert meet(hulls[i], hulls[j], hulls[k])
                incident += 1
                reduced = region([pts[p] for p in lines[i] if p not in common])
                assert not meet(reduced, hulls[j], hulls[k])
    direct = sum(comb(sum(abs(p[i]-p[j]) <= q//2 for i, j in dirs), 3) for p in grid)
    assert incident == direct > 0
    return len(lines), tested, incident


if __name__ == "__main__":
    for h, q in [(3, 6), (4, 4)]:
        for reverse in (False, True):
            lines, tested, incident = verify(h, q, reverse)
            print(f"网格维数 {h}，边长 {q}，方向逆序 {reverse}，共 {lines} 条线，"
                  f"检查 {tested} 组三对相交的凸包，{incident} 组共点，删除验证通过。")
