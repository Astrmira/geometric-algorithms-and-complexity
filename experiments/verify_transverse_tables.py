"""整数复算笔记 278–280 的截点、连续删除、核向量及降维估计。"""

from collections import Counter
from fractions import Fraction
from functools import lru_cache
from itertools import combinations, product
from random import Random

from verify_planar_slice_arrays import contains, hull, primitive


def det(columns):
    """按列输入，带主元交换的整数消元。"""
    rows = [list(row) for row in columns]
    n = len(rows)
    if not n:
        return 1
    den = sign = 1
    for j in range(n - 1):
        k = next((u for u in range(j, n) if rows[u][j]), None)
        if k is None:
            return 0
        if k != j:
            rows[j], rows[k] = rows[k], rows[j]
            sign = -sign
        pivot = rows[j][j]
        for i in range(j + 1, n):
            for l in range(j + 1, n):
                x = rows[i][l] * pivot - rows[i][j] * rows[j][l]
                rows[i][l], rest = divmod(x, den)
                assert not rest
        den = pivot
    return sign * rows[-1][-1]


def lists(rng, t, p, m):
    """沿原点周围单形的各个顶点轻微扰动，截面坐标独立抽取。"""
    b = 30 * t
    result = []
    for i in range(t):
        center = [(-b if i == t - 1 else b * int(i == j)) for j in range(t - 1)]
        part = []
        for _ in range(m):
            u = tuple(x + rng.randint(-2, 2) for x in center)
            part.append(u + tuple(rng.randint(-59, 59) for _ in range(p)))
        result.append(part)
    return result


def weights(points):
    t = len(points)
    normal = [(1, *p[: t - 1]) for p in points]
    co = [(-1) ** i * det([v[1:] for j, v in enumerate(normal) if j != i]) for i in range(t)]
    assert sum(co) == det(normal)
    if co[0] < 0:
        co = [-c for c in co]
    assert min(co) > 0
    assert all(sum(w * v[j] for w, v in zip(co, normal)) == 0 for j in range(1, t))
    return co


@lru_cache(maxsize=10000)
def section(points):
    co = weights(points)
    a, b = (sum(w * v[j] for w, v in zip(co, points)) for j in (-2, -1))
    return primitive(a, b, sum(co))


def check_slice(parts, totals):
    t = len(parts)
    for i, j in combinations(range(t), 2):
        table = {}
        for a, b in product(range(3), repeat=2):
            ids = [0] * t
            ids[i], ids[j] = a, b
            table[a, b] = section(tuple(part[h] for part, h in zip(parts, ids)))
        mult = Counter(table.values())
        corners = set(hull(table.values()))
        assert len(corners) <= 8
        count = 0
        for indices, point in table.items():
            can_drop = any(
                contains(hull(v for h, v in table.items() if h[l] != indices[l]), point)
                for l in (0, 1)
            )
            assert can_drop == (mult[point] > 1 or point not in corners)
            count += int(can_drop)
        assert count
        totals["变动两位置的表"] += 1
        totals["可删项"] += count


def check_updates(rng, totals):
    """依次删除第一、第二位置，单独计算离散部分与实变量部分。"""
    parts = lists(rng, 3, 2, 4)
    refs = [part[:2] for part in parts]
    target = hull(section(x) for x in product(*refs))
    probes = []
    for part in parts[:2]:
        a, b = part[:2]
        probes.append(part + [tuple((x + y) // 2 for x, y in zip(a, b))])
    raw = {}
    lift = {}
    for b, c in product(probes[1], parts[2]):
        rem = [section((u, v, c)) for u, v in product(refs[0], refs[1] + [b])]
        if b in parts[1]:
            raw[b, c] = all(contains(target, p) for p in rem)
        for a in probes[0]:
            p = section((a, b, c))
            lift[a, b, c] = contains(hull(rem), p)
            if b in parts[1] and raw[b, c] and lift[a, b, c]:
                assert contains(target, p)
    for c in parts[2]:
        remaining = list(product(refs[1], refs[2] + [c]))
        valid = all(raw[q] for q in remaining)
        for a in probes[0]:
            left_ok = all(lift[a, b0, c0] for b0, c0 in remaining)
            poly = hull(section((a, b0, c0)) for b0, c0 in remaining)
            for b in probes[1]:
                totals["二轮检验"] += 1
                p = section((a, b, c))
                if left_ok and valid and contains(poly, p):
                    assert contains(target, p)
                    totals["二轮保留"] += 1
                    totals["含原表外坐标"] += int(a not in parts[0] or b not in parts[1])
                elif left_ok and not valid:
                    totals["离散条件排除"] += 1


def median_obstruction(parts, totals):
    """三元组各置零一个坐标，以余子式枚举共同中位数为零的依赖。"""
    p = len(parts)
    old = [(1, *v) for group in parts for v in group]
    extra = tuple(map(sum, zip(*old)))
    for omitted in product(range(3), repeat=p):
        kept = [j for j in range(3 * p) if j % 3 != omitted[j // 3]]
        vectors = [old[j] for j in kept] + [extra]
        coeff = [(-1) ** i * det(vectors[:i] + vectors[i + 1 :]) for i in range(len(vectors))]
        if not any(coeff):
            continue
        if any(coeff[j] * coeff[j + 1] > 0 for j in range(0, 2 * p, 2)):
            continue
        if coeff[-1] > 0:
            coeff = [-v for v in coeff]
        h = [coeff[-1]] * len(old)
        for j, v in zip(kept, coeff[:-1], strict=True):
            h[j] += v
        assert any(h)
        assert all(sum(a * b for a, b in zip(h, col)) == 0 for col in zip(*old))
        selected = []
        for i in range(p):
            pos = [j for j in range(3) if h[3 * i + j] > 0]
            assert len(pos) <= 1
            selected.append(3 * i + (pos[0] if pos else 0))
        w = weights([old[j][1:] for j in selected])
        # 沿核向量移动至支撑第一次触到边界，直接复算两份凸组合。
        u = min((i for i, j in enumerate(selected) if h[j] > 0), key=lambda i: Fraction(w[i], h[selected[i]]))
        before = [0] * len(h)
        for i, j in enumerate(selected):
            before[j] = w[i] * h[selected[u]]
        after = [a - b * w[u] for a, b in zip(before, h)]
        assert min(after) >= 0 and after[selected[u]] == 0 and before != after
        for col in zip(*old):
            assert sum(x * y for x, y in zip(col, before)) == sum(x * y for x, y in zip(col, after))
        totals[f"{p}维中位数见证"] += 1
        return
    raise AssertionError("一般位置抽样中未找到可验证的中位数依赖")


def check_thresholds(totals):
    for a in range(1, 10):
        for sp in (1, 3):
            scale = 16 * (a + 1) * sp
            h = 2 * scale**a
            b = (scale * h) ** a
            load = 4 * (a + 1) * sp * (scale * h) ** (a - 1)
            assert 4 * load * h == b and 2 * b <= h ** (a + 1)
            totals["递归参数"] += 1
    for q in range(1, 5):
        for x in product(range(1, 6), repeat=q):
            for j in range(q):
                # 参数放大两倍，半整数处的切平面与任何整数点至少相差一。
                v = [2 * z + int(i == j) for i, z in enumerate(x)]
                for z in product(range(1, 5), repeat=q):
                    diff = sum(4 * u * u - 4 * u * w + w * w for u, w in zip(z, v))
                    assert diff >= 1
                    totals["抛物面间隙"] += 1


def main():
    rng = Random(278)
    totals = Counter()
    for t in (2, 3, 4, 5):
        for _ in range(36):
            parts = lists(rng, t, 2, 3)
            check_slice(parts, totals)
            parts[0][2] = parts[0][1]
            check_slice(parts, totals)
    for _ in range(128):
        check_updates(rng, totals)
    assert totals["含原表外坐标"] and totals["离散条件排除"]
    for p in range(2, 6):
        for _ in range(16):
            median_obstruction(lists(rng, p, p, 3), totals)
    check_thresholds(totals)
    print("凸截面及降维核验通过", dict(totals))


if __name__ == "__main__":
    main()
