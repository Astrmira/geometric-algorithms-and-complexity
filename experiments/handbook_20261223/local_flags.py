"""用有限有理实例复算固定询问、行内转接、代数形变和交比。"""
from collections import Counter
from fractions import Fraction as F
from itertools import combinations, permutations, product
from math import prod

from projective_basis import chart, cross, dot


def cut_queries():
    # 同时覆盖无界间隙、相同交点横坐标以及多线共点。
    families = [[(a, a*a) for a in range(-3, 4)],
                [(a, (a % 3 - 1)*2) for a in range(-3, 4)]]
    thinning_count = 0
    tail_count = 0
    for lines in families:
        n = len(lines)
        masks = range(1 << n)
        hit = {(i, j): F(lines[j][1] - lines[i][1], lines[i][0] - lines[j][0])
               for i in range(n) for j in range(n) if i != j}
        for t, y in product([F(-9, 7), F(2, 7), F(12, 7)], range(-6, 7, 2)):
            val = [a*t+b for a, b in lines]
            if y in val:
                continue
            assert t not in hit.values()

            def cell(mask):
                use = [i for i in range(n) if mask >> i & 1]
                down = max((i for i in use if val[i] < y), key=val.__getitem__, default=None)
                up = min((i for i in use if val[i] > y), key=val.__getitem__, default=None)
                ends = [hit[i, j] for i in (down, up) if i is not None
                        for j in use if j != i]
                left = max((z for z in ends if z < t), default=None)
                right = min((z for z in ends if z > t), default=None)
                return down, up, left, right

            def conflicts(box):
                low, high, left, right = box
                count = 0
                # 对当前横区间与各条直线的开不等式做一维消元。
                for i, (a, b) in enumerate(lines):
                    if i in (low, high):
                        continue
                    l, r = left, right
                    for j, sign in ((low, 1), (high, -1)):
                        if j is None:
                            continue
                        z = hit[i, j]
                        if sign*(a-lines[j][0]) > 0:
                            l = z if l is None else max(z, l)
                        else:
                            r = z if r is None else min(z, r)
                    count += l is None or r is None or l < r
                return count

            boxes = [cell(s) for s in masks]
            degrees = [conflicts(box) for box in boxes]
            for mask in masks:
                same = 0
                sub = mask
                while True:
                    same += boxes[sub] == boxes[mask]
                    thinning_count += 1
                    if not sub:
                        break
                    sub = (sub-1) & mask
                assert 16*same >= 1 << mask.bit_count()
            # 首轮入样概率为二分之一，保留一半后补入概率为三分之一。
            for k in range(1, n+1):
                assert sum(d >= k for d in degrees)*3**k <= 16*(1 << n)*2**k
                tail_count += 1
    return thinning_count, tail_count


def route_grid():
    # 横竖母弧分别分组。每行有两个方向，组内平行，组间全部相交。
    cases = 0
    for q, b in [(2, 2), (2, 3), (3, 1)]:
        degree = q*b
        rows = [(i, j) for i in range(q) for j in range(q)]
        x_count = degree**2
        total_act = total_pairs = total_cases = 0
        for hubs in product(range(2*b), repeat=q*q):
            active = {r: [] for r in range(2*degree)}
            for (i, j), hub in zip(rows, hubs, strict=True):
                if hub < b:
                    marks = [(i*b+hub, j*b+v) for v in range(b)]
                else:
                    marks = [(i*b+v, j*b+hub-b) for v in range(b)]
                for x, y in marks:
                    carrier = degree+y if hub < b else x
                    active[carrier].append(((i, j), (x, y), marks[0]))
            total_act += sum(map(len, active.values()))
            graph = []
            for items in active.values():
                items.sort()
                for (i, a, x), (j, d, y) in zip(items, items[1:]):
                    path = set()
                    for v, w in ((x, a), (a, d), (d, y)):
                        assert v[0] == w[0] or v[1] == w[1]
                        path.update(product(*(range(min(k, l), max(k, l)+1)
                                              for k, l in zip(v, w, strict=True))))
                    graph.append(((i, j), path))
            assert max(Counter(edge for edge, _ in graph).values(), default=0) <= b
            total_pairs += sum(int(not set(uv).intersection(zw) and bool(p & s))
                               for (uv, p), (zw, s) in combinations(graph, 2))
            total_cases += 1
        assert total_act == total_cases*q*q*b
        assert total_pairs <= 32*x_count*total_cases
        # 二乘二时，横纵主段的相遇各自都必须经过同一行顶点所在的小块。
        # 三乘三的单线组另有穿过中间块的独立边。
        assert (total_pairs == 0) == (q == 2)
        cases += total_cases
    return cases


def determinant_coefficients(a, b):
    # 方程 t x²=x-a，t y²=y-b。乘以 x+y 后清一个 t，按 1,x,y,xy 降次。
    basis = list(product((0, 1), repeat=2))
    mat = [[Counter() for _ in basis] for _ in basis]
    for i, mon in enumerate(basis):
        mat[i][i][1, 1] = 1
        for j, v in enumerate((a, b)):
            z = list(mon)
            z[j] = 1
            col = basis.index(tuple(z))
            if not mon[j]:
                mat[i][col][1, 0] -= 1
            else:
                mat[i][col][0, 0] -= 1
                z[j] = 0
                mat[i][basis.index(tuple(z))][0, 0] += v
    det = Counter()
    for order in permutations(range(4)):
        sign = (-1)**sum(i > j for i, j in combinations(order, 2))
        terms = [mat[i][j].items() for i, j in enumerate(order)]
        for choice in product(*terms):
            key = tuple(sum(k[j] for k, value in choice) for j in (0, 1))
            det[key] += sign * prod(value for k, value in choice)
    return {k: v for k, v in det.items() if v}


def check_deformation():
    cases = 0
    for a, b in product(range(-5, 6), repeat=2):
        det = determinant_coefficients(a, b)
        assert det[4, 4] == 1
        e = min(t for t, k in det)
        assert e == 1
        low = {k: value for (t, k), value in det.items() if t == e}
        assert sum(c*(a+b)**i for i, c in low.items()) == 0
        assert low == {k: v for k, v in {1: -2, 0: 2*(a+b)}.items() if v}
        cases += 1
    return cases


def projective_ratios():
    def ratio(values):
        a, b, c, d = values
        return F((a-c)*(b-d), (a-d)*(b-c))

    def minors(vectors):
        a, b, c, d = vectors
        for j in range(3):
            u, v, z, w = [cross(p, q)[j] for p, q in ((a, c), (b, d), (a, d), (b, c))]
            if z*w:
                return u*v/(z*w)
        raise AssertionError("未找到可用的齐次分量")

    count = 0
    for a, b in product(range(-2, 3), repeat=2):
        g = [(1, a, b), (0, 1, a), (0, 0, 1)]
        dual = [cross(g[i], g[j]) for i, j in ((1, 2), (2, 0), (0, 1))]
        for orientation in (0, 1):
            mat = g if orientation == 0 else dual
            vectors = {}
            for x in range(-2, 4):
                v = (x, a*x+b, 1) if orientation == 0 else (-x, 1, a*x-b)
                vectors[x] = chart(tuple(dot(r, v) for r in mat))[0]
            for xs in permutations(vectors, 4):
                assert ratio(xs) == minors([vectors[x] for x in xs])
                count += 1
    return count


if __name__ == "__main__":
    thinning, tails = cut_queries()
    print(f"固定询问的二次抽样共核对 {thinning:,} 项，冲突尾界 {tails:,} 项。")
    print(f"行内局部相交的中介选择 {route_grid():,} 组。")
    print(f"正则根形变的最低次系数 {check_deformation():,} 组。")
    print(f"点列与线束的有理交比恒等式 {projective_ratios():,} 项。")
