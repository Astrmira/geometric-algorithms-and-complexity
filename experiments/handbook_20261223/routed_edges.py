"""用两种填法核验三维三角片的奇数边界穿过与树边开冲突。"""
from collections import Counter
from fractions import Fraction as F
from itertools import combinations
from random import Random

from moving_prisms import mix
from facet_prices import det2, plane, strict_polygon


TET = [(0, 0, 0), (21, 0, 0), (0, 21, 0), (0, 0, 21)]
KEYS = [lambda p: p[0], lambda p: p[1], lambda p: p[2], lambda p: 21-sum(p)]


class Degenerate(ValueError):
    """不使用穿过支撑节点或原边相切的试验。"""


def edges(vertices):
    return list(zip(vertices, vertices[1:]+vertices[:1]))


def hit(pair, face):
    a, b = pair
    h = plane(*face)
    x, y = h(a), h(b)
    if not x*y:
        raise Degenerate
    if x*y > 0:
        return False
    point = mix(a, b, F(x, x-y))
    for i, j in combinations(range(3), 2):
        pts = [(v[i], v[j]) for v in face+[point]]
        sign = det2(*pts[:3])
        if sign:
            values = [det2(u, v, pts[-1])*sign for u, v in edges(pts[:3])]
            if min(values) == 0:
                raise Degenerate
            return min(values) > 0
    raise Degenerate


def open_hit(face):
    return bool(strict_polygon([[g(p) for p in face] for g in KEYS]))


def in_tet(p):
    return all(g(p) > 0 for g in KEYS)


def rim_enters(face):
    for u, v in edges(face):
        lo, hi = F(0), F(1)
        for g in KEYS:
            x, y = g(u), g(v)
            if max(x, y) <= 0:
                break
            if x < 0:
                lo = max(lo, F(x, x-y))
            if y < 0:
                hi = min(hi, F(x, x-y))
        else:
            if lo < hi:
                return True
    return False


def trial(face, start, hubs, representatives, tree):
    stats = Counter()
    if not all(plane(*face)(p) for p in TET+[start]+representatives):
        raise Degenerate
    active = open_hit(face)
    interior = rim_enters(face)
    center = in_tet(tuple(F(sum(c), 3) for c in zip(*face)))
    all_edges = [hit(pair, face) for pair in combinations(TET, 2)]
    if active and not any(all_edges) and not center:
        assert any(hit(e, list(f)) for e in edges(face) for f in combinations(TET, 3))
        stats["面"] += 1
    if any(all_edges):
        assert active
    ordinary = [hit((start, p), face) for p in representatives]
    jump = [hit((p, v), face) for p, v in zip(representatives, TET)]
    seen = False
    odd = False
    for a, b in tree:
        cut = hit((TET[a], TET[b]), face)
        seen |= cut
        loop = [start, representatives[a], TET[a], TET[b], representatives[b]]
        parity = ordinary[a] ^ jump[a] ^ cut ^ jump[b] ^ ordinary[b]
        assert sum(hit(e, face) for e in edges(loop)) % 2 == parity
        for hub in hubs:
            hits = sum(hit(edge, [x, y, hub]) for x, y in edges(loop) for edge in edges(face))
            assert hits % 2 == parity
            stats["非零偶"] += int(hits > 0 and not parity)
            stats["奇"] += int(parity)
        odd |= parity
    if active and not seen:
        assert interior
        stats["树外"] += 1
    if not odd and not any(jump) and not interior:
        assert active == (len(set(ordinary)) > 1)
        stats["完整"] += 1
    stats["开"] += int(active)
    stats["重心"] += int(center)
    stats["总"] += 1
    return stats


def main():
    rng = Random(987120)
    def point():
        return tuple(rng.randrange(-39, 55) for _ in range(3))
    total = Counter()
    for _ in range(1700):
        face = [point() for _ in range(3)]
        if rng.randrange(7) == 0:
            face = [tuple(rng.randrange(1, 11) for _ in range(3)) for _ in range(3)]
        order = rng.sample(range(4), 4)
        tree = [(rng.choice(order[:j]), order[j]) for j in range(1, 4)]
        try:
            total.update(trial(face, point(), [point(), point()], [point() for _ in TET], tree))
        except Degenerate:
            total["退化"] += 1
    assert total["总"]+total["退化"] == 1700
    assert all(total[k] > 0 for k in ("奇", "非零偶", "面", "重心", "树外", "完整"))
    print(f"非退化三角片 {total['总']} 张，开冲突 {total['开']} 张，重心在内 {total['重心']} 张。")
    print(f"树边遗漏 {total['树外']} 张，须查单形面 {total['面']} 张，完整截面对照 {total['完整']} 张。")
    print(f"两种跨面合计奇穿过 {total['奇']} 次，非零偶穿过 {total['非零偶']} 次，跳过退化 {total['退化']} 组。")


if __name__ == "__main__":
    main()
