"""核对 946 的三态规则及 947 的一般局部旗数公式。计算只用整数和有理数。"""
from collections import Counter
from itertools import combinations, product
from math import gcd

from section_gluing import grid, enumerate_boxes, square_check


def check_local():
    """三维一个立方体的全部三态，单独对样本支撑遍历。"""
    dots, steps, faces = grid((2, 2, 2))
    bits = [b for _, b in steps.values()]
    axes = {b: j for (_, j), (_, b) in steps.items()}
    stars = [sum(bit for (i, _), (k, bit) in steps.items() if v in (i, k))
             for v in range(len(dots))]
    paid_masks = [sum(b for b in bits if s >> axes[b] & 1) for s in range(8)]
    den, num = 5, 2
    proba = [num**s.bit_count()*(den-num)**(3-s.bit_count()) for s in range(8)]
    legal = checked = 0
    for op in range(1 << len(bits)):
        if not square_check(op, faces):
            checked += 2**op.bit_count()
            continue
        free = op
        while True:
            checked += 1
            ok = all(not (op & (a | b) == (a | b)) or
                     ((free & a) in (0, a) and (free & b) in (0, b))
                     for a, b in faces)
            if ok:
                legal += 1
                cost = sum(num**(s & op).bit_count()*den**(3-(s & op).bit_count())
                           for s in stars if not s & free)
                sampled = 0
                for retained, mass in zip(paid_masks, proba):
                    left = op & (~retained | free)
                    assert square_check(left, faces)
                    sampled += mass*sum(not star & left for star in stars)
                assert cost == sampled
            if not free:
                break
            free = (free-1) & op
    assert checked == 3**len(bits)
    return checked, legal


def check_remote():
    """穷举三乘二乘二的整盒分块，逐个侧面作一次强制付费。"""
    sizes = (3, 2, 2)
    dots, steps, faces = grid(sizes)
    portals = {bit: (i, k, j, dots[i][j]) for (i, j), (k, bit) in steps.items()}
    cases = remote = 0
    for op in enumerate_boxes(sizes, dots, steps):
        comp = list(range(len(dots)))
        for bit, (i, k, _, _) in portals.items():
            if op & bit:
                old, new = comp[i], comp[k]
                comp = [new if j == old else j for j in comp]
        pairs = [p for a, b in faces if op & (a | b) == (a | b) for p in (a, b)]
        for start, (i, _, direction, at) in portals.items():
            if not op & start:
                continue
            cases += 1
            hit = start
            while True:
                old = hit
                for p in pairs:
                    if hit & p:
                        hit |= p
                if hit == old:
                    break
            actual = sum(bit for bit, (j, _, axis, t) in portals.items()
                         if op & bit and comp[i] == comp[j] and axis == direction and t == at)
            assert actual == hit
            remote += (hit ^ start).bit_count()
    return cases, remote


def dot(a, b):
    return sum(s*t for s, t in zip(a, b))


def cross(a, b):
    return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])


def solve(data):
    """三平面交点，返回公分母为正的齐次整数向量。"""
    (a, x), (b, y), (c, z) = data
    u, v, w = cross(b, c), cross(c, a), cross(a, b)
    t = dot(a, u)
    if not t:
        return None
    pt = tuple(x*i+y*j+z*k for i, j, k in zip(u, v, w))+(t,)
    g = gcd(*pt)*(1 if t > 0 else -1)
    return tuple(i//g for i in pt)


def sign(h, point):
    return dot(h[0], point)-h[1]*point[-1]


def independent(planes):
    if len(planes) < 2:
        return True
    if len(planes) == 2:
        return any(cross(*[h[0] for h in planes]))
    return solve(planes) is not None


def global_flag(ineq, eq):
    """枚举真实截面顶点，以实际面上的顶点数计算完整旗数。"""
    verts = {v for extra in combinations(ineq, 3-len(eq))
             if (v := solve(eq+extra)) and all(sign(h, v) <= 0 for h in ineq)}
    if not verts or any(all(sign(h, v) == 0 for v in verts) for h in ineq):
        return 0
    if eq:
        return (2 if len(eq) == 1 else 1)*len(verts)
    # 本组各外壁均为不可约的侧面，每个顶点在对应多边形中有两面旗。
    return 2*sum(sign(h, v) == 0 for v in verts for h in ineq)


def local_flag(active, eq):
    """只看角锥。在截面内解全部活动法向点积至多为负一的可行性问题。"""
    k = 3-len(eq)
    if not k:
        return int(not active)
    if not active:
        return 0
    zero = tuple((h[0], 0) for h in eq)
    system = tuple((h[0], -1) for h in active)
    # 若限制锥含直线或不进内部，找不到可行的满秩顶点。
    if not any((v := solve(zero+extra)) and all(sign(h, v) <= 0 for h in system)
               for extra in combinations(system, k)):
        return 0
    if k < 3:
        return k
    rays = set()
    for a, b in combinations(active, 2):
        ray = cross(a[0], b[0])
        if not any(ray):
            continue
        for side in (1, -1):
            dr = tuple(side*j//gcd(*ray) for j in ray)
            if all(dot(h[0], dr) <= 0 for h in active):
                rays.add(dr)
    return 2*len(rays)


def box(x0, x1, y0, y1):
    return (((1, 0, 0), x1), ((-1, 0, 0), -x0),
            ((0, 1, 0), y1), ((0, -1, 0), -y0),
            ((0, 0, 1), 3), ((0, 0, -1), 3))


def check_flags():
    boxes = (box(-3, 0, -3, 3), box(0, 3, -3, 0), box(0, 3, 0, 3))
    # 两个真正非简单的顶点例子，分别取方锥和八面体。
    pyramid = (((0, 0, -1), 2),)+tuple((v, 2) for v in
                                      [(1, 0, 1), (-1, 0, 1), (0, 1, 1), (0, -1, 1)])
    octa = tuple((v, 4) for v in product((-1, 1), repeat=3))
    extra = (((1, 0, 0), 1), ((1, 0, 0), 1), ((0, 1, 0), 1),
             ((0, 0, 1), 0), ((1, 1, 0), 2), ((1, 0, 1), 1),
             ((1, 2, 3), 6), ((0, 1, 2), 2), ((1, -1, 0), 0))
    count = high = 0
    dist = Counter()
    for walls in boxes+(pyramid, octa):
        pts = {p for t in combinations(walls+extra, 3) if (p := solve(t))
               and all(sign(f, p) <= 0 for f in walls)}
        block = [p for p in pts if any(all(sign(h, p) == 0 for h in g) and independent(g)
                                      for g in combinations(walls, 3))]
        labels = tuple(h for h in extra if min(sign(h, p) for p in block) < 0
                       and max(sign(h, p) for p in block) > 0)
        for s in range(4):
            for eq in combinations(labels, s):
                if not independent(eq):
                    continue
                cost = sum(local_flag(tuple(h for h in walls if not sign(h, v)), eq)
                           for v in pts if all(not sign(h, v) for h in eq))
                assert cost == global_flag(walls, eq), (walls, eq)
                count += 1
                dist[s] += cost
        high += sum(sum(not sign(h, v) for h in walls) > 3 for v in pts)
    assert high >= 7 and all(dist[i] for i in range(4))
    return count, high, dict(dist)


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    all_cases, legal = check_local()
    print("三维局部三态总数", all_cases, "合法数", legal, "乘积与逐样本角数期望一致。")
    cases, remote = check_remote()
    print("单位置真实付费", cases, "次，正确传到其他侧面", remote, "次。")
    count, high, dist = check_flags()
    print("独立约束组", count, "非简单角", high, "按截面余维累计完整旗", dist, "与逐顶点计算相同。")


if __name__ == "__main__":
    main()
