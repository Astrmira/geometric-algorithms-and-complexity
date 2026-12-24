"""在有理坐标上复算删面收费、三维投影原像的公共开点和直线穿越数。"""

from fractions import Fraction as Q
from itertools import combinations, product
from random import Random


def check_seams():
    """盒形分割的一侧有整面，另一侧可任选坐标再作细分。"""
    matched = split = corners = dirty = 0
    for d in range(3, 8):
        whole = set(product((0, 2), repeat=d-1))
        for mask in range(1 << (d-1)):
            parts = []
            for j in range(d-1):
                parts.append(((0, 1), (1, 2)) if mask >> j & 1 else ((0, 2),))
            sets = [set(product(*intervals)) for intervals in product(*parts)]
            # 整面避开自己的原片，外沿在真实墙上，细分处使用虚支撑。
            assert whole <= set().union(*sets)
            if not mask:
                assert sets == [whole]
                matched += 1
                continue
            split += 1
            for s in sets:
                assert s-whole and s & whole
                dirty += len(s)
            for p in whole:
                assert sum(p in s for s in sets) == 1
            corners += len(whole)
    assert matched and split and 0 < corners < dirty
    print("整面匹配、单侧细分、整面顶点、收费子面的顶点重数", matched, split, corners, dirty)


def triangles(a, b):
    """把抛物线凸链与首尾弦之间的区域按中间标号递归划分。"""
    if b-a < 2:
        return
    c = (a+b)//2
    yield (a, c, b)
    yield from triangles(a, c)
    yield from triangles(c, b)


def values(t, point):
    """(x/z,y/z) 落在开三角形中及高度落在开区间中的五个严格不等式。"""
    a, b, c = t
    x, y, z = point
    return (y-(a+b)*x+a*b*z, y-(b+c)*x+b*c*z,
            (a+c)*x-a*c*z-y, z-1, 2-z)


def inside(t, p):
    return min(values(t, p)) > 0


def visits(tris, p, q):
    """以端点处符号直接求整条直线在每个开体中的精确参数区间。"""
    out = []
    for i, t in enumerate(tris):
        low = high = None
        for u, v in zip(values(t, p), values(t, q)):
            if u == v and u <= 0:
                break
            if u != v:
                b = Q(u, u-v)
                if v > u:
                    low = b if low is None else max(low, b)
                else:
                    high = b if high is None else min(high, b)
        else:
            if low is not None and high is not None and low >= high:
                continue
            if p == q:
                assert low is high is None
            else:
                assert low is not None and high is not None
                mid = tuple(Q(x)+(y-x)*(low+high)/2 for x, y in zip(p, q))
                assert inside(t, mid)
            out.append((low, high, i))
    out.sort()
    assert all(x[1] <= y[0] for x, y in zip(out, out[1:]))
    return out


def inverse(pt):
    """各组共享高度，其他坐标按相邻组剪切。"""
    return tuple(x+(pt[i-2] if i >= 2 else 0) for i, x in enumerate(pt[:-1]))+(pt[-1],)


def project(pt, i):
    y = []
    for j, x in enumerate(pt[:2*i+2]):
        y.append(x-(y[j-2] if j >= 2 else 0))
    return (y[-2], y[-1], pt[-1])


def witness(t):
    a, b, c = t
    return (Q(a+b+c, 2), Q(a*a+b*b+c*c, 2), Q(3, 2))


def check_grouped(rng):
    tuples = lines = const = all_hits = 0
    for n in (4, 8, 16, 32):
        tris = list(triangles(0, n))
        assert len(tris) == n-1
        points = [witness(t) for t in tris]
        for i, p in enumerate(points):
            assert [j for j, t in enumerate(tris) if inside(t, p)] == [i]
        for groups in range(1, 4):
            # 在公共高度 3/2 上逐一构造所有满维交块的严格内点。
            for choice in product(range(len(tris)), repeat=groups):
                raw = tuple(x for i in choice for x in points[i][:2])+(Q(3, 2),)
                pt = inverse(raw)
                for i, j in enumerate(choice):
                    assert project(pt, i) == points[j]
                tuples += 1
            for case in range(130):
                ps = [rng.choice(points) for _ in range(groups)]
                qs = [rng.choice(points) for _ in range(groups)]
                p = inverse(tuple(x for u in ps for x in u[:2])+(Q(3, 2),))
                if case % 3 == 0:
                    qs[0] = ps[0]
                z = Q(5, 3) if case % 3 == 1 else Q(3, 2)
                q = inverse(tuple(x*z/u[-1] for u in qs for x in u[:2])+(z,))
                records = []
                for i in range(groups):
                    start, end = project(p, i), project(q, i)
                    hits = visits(tris, start, end)
                    const += start == end
                    assert 1 <= len(hits) <= 2*(n.bit_length()-1)
                    records.append(hits)
                # 按端点区间算联合穿越，再逐元组求严格公共区间，比较两次结果。
                bounds = sorted({t for a in records for lo, hi, _ in a
                                 for t in (lo, hi) if t is not None})
                seen = set()
                for u, v in zip(bounds, bounds[1:]):
                    w = (u+v)/2
                    items = [tuple(j for lo, hi, j in a if lo is None or lo < w < hi)
                             for a in records]
                    if all(items):
                        seen.add(tuple(t[0] for t in items))
                exact = set()
                for family in product(*records):
                    finite = [(lo, hi) for lo, hi, _ in family if lo is not None]
                    if not finite or max(t[0] for t in finite) < min(t[1] for t in finite):
                        exact.add(tuple(t[2] for t in family))
                if bounds:
                    assert exact == seen
                else:
                    assert p == q and len(exact) == 1
                assert 1 <= len(exact) <= sum(map(len, records))
                lines += p != q
                all_hits += len(exact)
    assert lines and const and tuples > 30000
    print("三至七维投影交块、非退化直线、点投影、联合开命中", tuples, lines, const, all_hits)


def rank(rows):
    """用分数消元检查限制到旧平面后的秩。"""
    a = [list(map(Q, row)) for row in rows]
    k = 0
    for j in range(len(a[0])):
        idx = next((i for i in range(k, len(a)) if a[i][j]), None)
        if idx is None:
            continue
        a[k], a[idx] = a[idx], a[k]
        for i in range(k+1, len(a)):
            if a[i][j]:
                ratio = a[i][j]/a[k][j]
                a[i] = [x-ratio*y for x, y in zip(a[i], a[k])]
        k += 1
    return k


def check_shifts():
    """取有方向依赖和重复方向的五维方程，分别检查横截与无解。"""
    normals = [(1, i, i*i, 0, 0) for i in (0, 1, 2, 3, 3)]
    normals += [(0, 0, 1, i, i*i) for i in (0, 1, 2, 3)]
    offsets = [100003**i for i in range(len(normals))]
    regular = empty = 0
    for k in range(1, 6):
        for count in range(1, 7):
            for indices in combinations(range(len(normals)), count):
                rows = [normals[i][:k] for i in indices]
                r = rank(rows)
                if r == count:
                    regular += 1
                else:
                    assert rank([normals[i][:k]+(offsets[i],) for i in indices]) == r+1
                    empty += 1
    assert regular and empty
    print("固定支撑方向后横截的方程组、秩不足而无解的方程组", regular, empty)


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    check_seams()
    check_grouped(Random(11741182))
    check_shifts()
    print("通过。有限核对不替代一般证明。")
