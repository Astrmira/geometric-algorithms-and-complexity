"""以整数和有理数复核 568 的横截段、两侧收费及切开面积。"""

from collections import Counter
from fractions import Fraction as F
from functools import lru_cache
from itertools import product


def turn(a, b, c):
    return (b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0])


def point(a, b, t):
    return tuple(x+t*(y-x) for x, y in zip(a, b))


def area(chain):
    return sum(turn(chain[0], a, b) for a, b in zip(chain, chain[1:]))


@lru_cache(None)
def triangulations(lo, hi):
    """枚举严格凸多边形的全部三角剖分。"""
    if hi == lo+1:
        return ((),)
    return tuple(left+right+((lo, i, hi),)
                 for i in range(lo+1, hi)
                 for left in triangulations(lo, i)
                 for right in triangulations(i, hi))


def hits(a, side, p, q):
    """在开辐条上记录交点参数和是否为蓝边内点。"""
    r, s = turn(a, side, p), turn(a, side, q)
    x, y = turn(p, q, a), turn(p, q, side)
    if x*y >= 0 or r*s > 0:
        return None
    return F(x, x-y), r*s < 0


def inspect(a, chain, edges, data, charged):
    # 外链和两条辐条围出凸扇，蓝边允许在辐条内点终止。
    u, v = chain[0], chain[-1]
    assert turn(a, u, v) > 0
    bars = []
    incoming = []
    for p, q in edges:
        x, y = hits(a, u, p, q), hits(a, v, p, q)
        if x and y:
            bars.append((x[0], y[0]))
        for i, (w, hit, direction) in enumerate(((u, x, 1), (v, y, -1))):
            if hit and hit[1]:
                start, end = (p, q) if turn(a, w, q)*direction > 0 else (q, p)
                incoming.append((i, hit[0], start, end))
        if (x and not x[1]) or (y and not y[1]):
            data["蓝端点落在开侧边"] += 1
        if any(turn(a, w, p) == turn(a, w, q) == 0 for w in (u, v)):
            data["共线"] += 1
    bars.sort()
    assert all(y <= z for (_, y), (_, z) in zip(bars, bars[1:]))
    cut = bars[-1] if bars else (0, 0)
    if bars:
        c, d = point(a, u, cut[0]), point(a, v, cut[1])
        assert turn(a, c, d) > 0
        assert area((c, *chain, d)) + turn(a, c, d) == area((a, *chain))
        data["有截段"] += 1
    data["最多嵌套"] = max(data["最多嵌套"], len(bars))
    data["扇数"] += 1
    for i, t, start, end in incoming:
        if t <= cut[i]:
            continue
        # 倒推到有向蓝端点。必须落在同一外片，不得跨扇重复收费。
        assert turn(a, u, end) >= 0 and turn(a, v, end) <= 0
        if bars:
            assert turn(c, d, end) <= 0
        assert (end, start) not in charged
        charged.add((end, start))
        data["独占入射"] += 1
    return cut


def disks(data):
    for n in range(5, 10):
        pts = tuple((6*n*i, 6*n*i*i) for i in range(n))
        centre = tuple(sum(x)//n for x in zip(*pts))
        offcentre = tuple((p+q)//2 for p, q in zip(pts[0], pts[n//2]))
        for triangles in triangulations(0, n-1):
            base = {tuple(sorted((pts[i], pts[j]))) for t in triangles
                    for i, j in zip(t, t[1:]+t[:1])}
            # 再给每只蓝三角形加一个内点，以产生许多终止在扇内的蓝边。
            extra = set()
            for triangle in triangles:
                t = [pts[i] for i in triangle]
                g = tuple(sum(x)//3 for x in zip(*t))
                extra.update(tuple(sorted((p, g))) for p in t)
            for edges in (base, base | extra):
                for a in (centre, offcentre):
                    for start, limit in ((0, n), (n//2, n), (0, 1), (1, 2)):
                        ring = pts[start:]+pts[:start]+(pts[start],)
                        i, cuts, charged = 0, [], set()
                        while i < n:
                            j = i+1
                            while j < min(n, i+limit) and turn(a, ring[i], ring[j+1]) > 0:
                                j += 1
                            cuts.append(inspect(a, ring[i:j+1], edges, data, charged))
                            i = j
                        assert len(cuts) <= (4 if limit == n else n)
                        for x, y in zip(cuts, cuts[1:]+cuts[:1]):
                            if x[1] and y[0] and x[1] != y[0]:
                                data["相邻截点不同"] += 1
                        assert len(charged) <= 2*len(edges)
                        data["盘数"] += 1


def notches(data):
    """凹扇的横向蓝线在外链缺口处必须断开，逐条分开计端点。"""
    a = (0, 0)
    for r in product((3, 7, 11), repeat=6):
        chain = tuple(((i-3)*z, z) for i, z in enumerate(r))
        chain = chain[::-1]
        assert all(turn(a, p, q) > 0 for p, q in zip(chain, chain[1:]))
        # 每条水平线与扇形相交的区间由直边截距明确给出。
        last, hit = 0, []
        for h in range(2, 11, 2):
            xs = sorted(F(p[0])+F(h-p[1], q[1]-p[1])*(q[0]-p[0])
                        for p, q in zip((a, *chain), (*chain, a))
                        if (p[1]-h)*(q[1]-h) < 0)
            assert len(xs) % 2 == 0
            for x, y in zip(xs[::2], xs[1::2]):
                right = turn(a, chain[0], (y, h)) == 0
                left = turn(a, chain[-1], (x, h)) == 0
                if right and left:
                    last = h
                elif right or left:
                    hit.append((h, x if right else y))
                data["横截分段"] += 1
        assert last == min(r)-1
        for h, x in hit:
            assert h > last
            assert any(turn(p, q, (x, h)) == 0 and (p[1]-h)*(q[1]-h) < 0
                       for p, q in zip(chain, chain[1:]))
        data["起伏外链"] += 1


if __name__ == "__main__":
    counts = Counter()
    disks(counts)
    notches(counts)
    assert all(counts[s] > 0 for s in ("独占入射", "蓝端点落在开侧边", "相邻截点不同", "共线"))
    assert counts["最多嵌套"] >= 2
    print("截扇形精确核验通过", dict(counts))
