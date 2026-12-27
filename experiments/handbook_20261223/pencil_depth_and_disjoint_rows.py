"""按整数齐次坐标核验共点、局部弦高、相交三角形及按深度分块指派。"""
from itertools import combinations, product

from depth_packing_and_ordered_sampling import contains, cross, depth, vector


def sides(triangle, z):
    """三角形相对于查询点的三个有向面积，略去同一正因子。"""
    a, b, c = [vector(p, z) for p in triangle]
    return cross(a, b), cross(b, c), cross(c, a)


def in_open(triangle, z):
    area = sides(triangle, z)
    return min(area) > 0 or max(area) < 0


def shift(triangles, z):
    """选不平行于任何边的方向，再用非零整数行列式给出有限步长。"""
    edges = [(a[0] - b[0], a[1] - b[1])
             for t in triangles for a, b in combinations(t, 2)]
    slope = next(k for k in range(len(edges) + 1)
                 if all(cross(e, (1, k)) for e in edges))
    scale = 1 + max(abs(cross(e, (1, slope))) for e in edges)
    x, y, w = z
    probes = [(x * scale + d, y * scale + d * slope, w * scale) for d in [-1, 1]]
    assert all(any(in_open(t, v) for v in probes) for t in triangles)
    return max(sum(in_open(t, v) for t in triangles) for v in probes)


def triangle_check():
    """各行只在原点共用输入。查询包括共用点、边界点与非格点。"""
    base = 32 * 32 ** 110
    rows = [[(x * base, j * x * (base // 8) - x * x)
             for x in range(-4, 5)] for j in range(-2, 3)]
    n = edges = multi = 0
    for d, w in product(range(40), [1, 2, 3]):
        z = (0, -d, w)
        total = sum(depth(row, z) for row in rows)
        triangles = []
        for row in rows:
            rest = [p for p in row if p != (0, 0)]
            start = depth(rest, z)
            count = 0
            while len(rest) >= 3 and contains(rest, z):
                tri = next(t for t in combinations(rest, 3) if contains(t, z))
                triangles.append(tri)
                edges += int(0 in sides(tri, z))
                count += 1
                rest = [p for p in rest if p not in tri]
            assert start <= 5 * count
            multi += int(count > 1)
        assert len({p for t in triangles for p in t}) == 3 * len(triangles)
        open_count = shift(triangles, z) if triangles else 0
        assert 2 * open_count >= len(triangles)
        assert total <= len(rows) + 10 * open_count
        n += 1
    assert edges > 0 and multi > 0
    return n, edges, multi


def chord_check():
    """端点横距变化。以弦斜率作平移，半宽等于最大弓高的一半。"""
    tested = deep = 0
    xs = [i * i + i for i in range(23)]
    m = 1024
    for a in [1, 3, 31]:
        row = [(x, -a * x * x - x ** 3) for x in xs]
        for k in range(2, len(row) - 2):
            x, y = row[k]
            for distance in [1, 1000, 200000, 700000, 2000000, 8000000, 40000000]:
                z = x, y - distance, 1
                value = depth(row, z)
                for q in [1, 2, 4]:
                    tested += 1
                    if value < 4 * q + 1:
                        continue
                    assert q <= k < len(row) - q
                    u, v = row[k - q], row[k + q]
                    span = v[0] - u[0]
                    heights = [(p[1] - u[1]) * span - (p[0] - u[0]) * (v[1] - u[1])
                               for p in row[k - q:k + q + 1]]
                    assert 0 <= min(heights) <= heights[q] < distance * span
                    assert max(heights) <= m * heights[q]
                    first = k // q * q
                    assert k - q <= first <= k < first + q <= k + q + 1
                    deep += 1
    assert deep > 0
    return tested, deep


def history_check():
    """改变每行自身的过滤门槛，逐一核对末次保留项所能看到的前用。"""
    checks = removed = 0
    heights = [1, 2, 2, 4, 16, 100, 257]
    for widths in product([0, 1, 5], repeat=len(heights)):
        for b in [1, 2, 3, 5]:
            kept = [i for i, width in enumerate(widths)
                    if sum(h >= 16 * width for h in heights[:i]) < b]
            removed += len(heights) - len(kept)
            for c in [1, 2, 15, 16, 63, 80, 100]:
                active = [i for i in kept if heights[i] > c >= 16 * widths[i]]
                assert len(active) <= b
                checks += 1
    assert removed > 0
    return checks


def assignment_check():
    """块已扣除未用费用，再贪心取能一次服务至少一个门槛的查询。"""
    counts = losses = 0
    for raw in product([0, 1, 2], repeat=9):
        if any(sum(raw[i:i + 3]) < 2 for i in [0, 3, 6]):
            continue
        old = [raw[i:i + 3] for i in [0, 3, 6]]
        values = [[v if i != j else 0 for j, v in enumerate(row)]
                  for i, row in enumerate(old)]
        cost = sum(old[i][i] for i in range(3))
        for limit in [1, 2, 3, 4]:
            unused = set(range(3))
            assigned = {}
            for j in range(3):
                group = {i for i in unused if values[i][j] > 0}
                if sum(values[i][j] for i in group) >= limit:
                    assert 2 * len(group) >= limit
                    assigned[j] = group
                    unused -= group
            assert len(unused) + sum(map(len, assigned.values())) == 3
            assert 2 * len(unused) <= sum(sum(old[i]) for i in unused) <= cost + 3 * (limit - 1)
            counts += 1
            losses += int(bool(assigned and unused))
    assert losses > 0
    return counts


if __name__ == "__main__":
    cases, edge_hits, multiple = triangle_check()
    print("共点查询", cases, "组，边上命中", edge_hits, "次，同行多三角形", multiple, "次")
    cases, large = chord_check()
    print("弦高检验", cases, "组，达到深度条件", large, "组")
    print("末次前用计数", history_check(), "组，带损失的分块指派", assignment_check(), "组通过")
