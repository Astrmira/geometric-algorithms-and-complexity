"""用有理数核验可变高度棱柱、删样后的极点和两类标记的联合抽薄。"""
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations


def dot(a, b):
    return sum(x*y for x, y in zip(a, b))


def sub(a, b):
    return tuple(x-y for x, y in zip(a, b))


def cross(a, b):
    return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])


def mix(a, b, t):
    return tuple(x+(y-x)*t for x, y in zip(a, b))


def clip(poly, field):
    if not poly:
        return []
    out = []
    for a, b in zip(poly, poly[1:]+poly[:1]):
        fa, fb = field(a), field(b)
        if fa >= 0:
            out.append(a)
        if fa*fb < 0:
            out.append(mix(a, b, F(fa, fa-fb)))
    return out


def area(poly):
    return abs(sum(x[0]*y[1]-x[1]*y[0] for x, y in zip(poly, poly[1:]+poly[:1])))


def bary(t):
    return (6-t[0]-t[1], t[0], t[1])


def height(t):
    return 8+t[0]-t[1]


# 坐标第三项给真片与上盖的有向高度差，包含整片共面、投影擦边与局部越盖。
DATA = (
    ((-2, 2, -2), (3, -2, -1), (4, 4, -5)),
    ((1, 1, -3), (1, 2, -1), (3, 1, -2)),
    ((-1, 4, -2), (1, 7, -4), (5, 0, -1)),
    ((0, 3, 0), (-2, 0, -3), (0, 1, -6)),
    ((0, 0, 0), (6, 0, 0), (0, 6, 0)),
    ((6, -1, 1), (3, 2, -2), (4, 1, -4)),
    ((2, 2, -2), (0, 4, 0), (1, 4, -1)),
)
UP = (8, 14, 2)
BOX = tuple((tuple(1 if i == j else 0 for j in range(3)), -4, -1) for i in range(3))
BOX += tuple((tuple(-1 if i == j else 0 for j in range(3)), -h, -1) for i, h in enumerate(UP))


def inequalities(idx, face):
    poly = list(face)
    for j in range(3):
        poly = clip(poly, lambda t: bary(t)[j])
    poly = clip(poly, lambda t: -t[2])
    if not area(poly) or min(x[2] for x in poly) >= 0:
        return ()
    return tuple((bary(x), 6*(height(x)+x[2]), idx) for x in set(poly))


CUT = tuple(inequalities(i, tri) for i, tri in enumerate(DATA))


def hit(z, tri):
    # 单独切出上下界之间的三角形片，用正面积和严格内点判定开冲突。
    region = list(tri)
    tests = [lambda t: t[0], lambda t: t[1], lambda t: 6-t[0]-t[1],
             lambda t: -t[2], lambda t: 6*(height(t)+t[2])-dot(bary(t), z)]
    for f in tests:
        region = clip(region, f)
    return bool(area(region)) and all(max(f(t) for t in region) > 0 for f in tests)


@lru_cache(maxsize=None)
def mask_bad(z):
    a = sum(1 << i for i, group in enumerate(CUT) if any(dot(v, z) < c for v, c, _ in group))
    b = sum(1 << i for i, tri in enumerate(DATA) if hit(z, tri))
    assert a == b
    return a


@lru_cache(maxsize=None)
def solve(t):
    (a, x, _), (b, y, _), (c, z, _) = t
    rows = cross(b, c), cross(c, a), cross(a, b)
    det = dot(a, rows[0])
    if det == 0:
        return None
    h = tuple(F(dot((x, y, z), col), det) for col in zip(*rows))
    if any(q < -4 or q > limit for q, limit in zip(h, UP)):
        return None
    return h


def vertices(rows):
    found = {}
    for tri in combinations(rows, 3):
        z = solve(tri)
        if z is None or z in found:
            continue
        if all(dot(v, z) >= c for v, c, _ in rows):
            found[z] = sum(1 << i for i in {a[2] for a in tri} if i >= 0)
    return found


def compress(rows, fixed):
    bound, rest = {}, []
    for v, c, idx in rows:
        free = [j for j in range(3) if j not in fixed and v[j] != 0]
        if idx < 0 or len(free) > 1:
            rest.append((v, c, idx))
            continue
        c0 = c-sum(v[j]*UP[j] for j in fixed)
        if not free:
            assert c0 <= 0
            continue
        key = free[0]
        q = F(c0, v[key])
        if key not in bound or q > bound[key][0]:
            bound[key] = (q, (v, c, idx))
    return tuple(rest)+tuple(value[1] for value in bound.values())


def prisms():
    assert not CUT[3] and not CUT[4]
    active = sum(1 << i for i, group in enumerate(CUT) if group)
    masks = [m for m in range(1 << len(DATA)) if not (m & ~active)]
    extrema = retained = mixtures = 0
    dims = set()
    for bits in range(8):
        fixed = [j for j in range(3) if bits >> j & 1]
        pin = tuple((BOX[j][0], UP[j], -1) for j in fixed)
        family = {}
        for m in masks:
            rows = BOX+pin+tuple(row for i, group in enumerate(CUT) if m >> i & 1 for row in group)
            fam = family[m] = vertices(rows)
            assert UP in fam and (len(fixed) < 2 or len(fam) <= 2)
            assert set(fam) == set(vertices(compress(rows, fixed)))
            dims.add(sum(any(z[i] != UP[i] for z in fam) for i in range(3)))
            extrema += len(fam)
            for z, support in fam.items():
                assert support.bit_count() <= 3-len(fixed)
                assert not (mask_bad(z) & m)
                for small in masks:
                    if small & ~m == 0 and support & ~small == 0:
                        assert z in family[small]
                        retained += 1
            for a, b in combinations(fam, 2):
                for t in (F(1, 2), F(3, 4)):
                    middle = mix(a, b, t)
                    assert mask_bad(middle) & ~(mask_bad(a) | mask_bad(b)) == 0
                    mixtures += 1
            if len(fam) >= 4:
                points = tuple(fam)[:4]
                center = tuple(F(sum(x), 4) for x in zip(*points))
                union = 0
                for z in points:
                    union |= mask_bad(z)
                assert mask_bad(center) & ~union == 0
                mixtures += 1
    assert dims == {0, 1, 2, 3}
    return 8*len(masks), extrema, retained, mixtures, mask_bad.cache_info().currsize


def thinning():
    states = 0
    for i in range(1, 21):
        p = F(i, 20)
        pairs = (("真", "真", p/4), ("真", "纯", p/8), ("真", "空", p/8),
                 ("纯", "纯", p/4), ("纯", "空", p/4), ("空", "空", 1-p))
        joint = {}
        for x, y, t in pairs:
            joint[y, x] = t
        assert sum(joint.values()) == 1
        for y in ("真", "纯", "空"):
            mass = sum(joint.get((y, x), 0) for x in ("真", "纯", "空"))
            w = joint.get((y, "真"), 0) / mass
            assert w == {"真": 1, "纯": F(1, 3), "空": p/(8-5*p)}[y]
            # 用 1/(1-t) 对正指数作有理上界。
            value = sum(q/(1-(p+int(x == "纯"))/32)
                        for x, z, q in pairs if z == y and x != "真")
            assert value <= mass
            states += 1
    return states


if __name__ == "__main__":
    count, verts, kept, mixed, comparisons = prisms()
    print(f"变高棱柱　{count} 组样本与固定坐标，{verts} 个极点，{kept} 次极点保留，"
          f"{mixed} 次凸组合，{comparisons} 组独立开冲突比较，{thinning()} 组抽薄因子。")
