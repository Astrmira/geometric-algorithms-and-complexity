"""手册第二问 1899 至 1901。复算斜率分块、同格压缩、六次矩和四轮传播。"""
from collections import defaultdict, Counter
from fractions import Fraction as Q
from itertools import product
from math import floor
import numpy as np


def points_in_box(d, count, base):
    """实轴或复平面中的均匀有限网格。"""
    return [complex(*v) / base for v in product(range(-count, count+1), repeat=d)]


def arrangement(d):
    """用高斯整数的缩放给出带精确零误差和分离间距的例子。"""
    base = 16 if d == 1 else 8
    grid = points_in_box(d, 5 if d == 1 else 1, base)
    slopes = points_in_box(d, 5 if d == 1 else 2, base)
    # 加入疏些的斜率，让大分块和小分块同时非空。
    slopes = sorted(set(slopes + [complex(j, 0)/base for j in (-base+1, -base+2, base-2, base-1)]),
                    key=lambda v: (v.real, v.imag))
    points = [(x, y/base) for x in grid for y in points_in_box(d, 4 if d == 1 else 1, base)]
    records = defaultdict(list)
    for h, (x, y) in enumerate(points):
        for s in slopes:
            records[s, y-s*x].append(h)
    rows = [line for line, occ in records.items() if len(occ) >= 2]
    a = np.zeros((len(rows), len(points)), dtype=np.int64)
    for i, line in enumerate(rows):
        a[i, records[line]] = 1
    return base, rows, points, a


def cell(z, size, d):
    return tuple(floor(x/size) for x in (z.real, z.imag)[:d])


def ordered_blocks(rows, d, step):
    """每对行只放在父格相邻而子格分开的第一层。"""
    p = defaultdict(list)
    for i, (s, b) in enumerate(rows):
        p[cell(s, step, d)].append(i)
    for f, left in p.items():
        for g, right in p.items():
            far = max(abs(u-v) for u, v in zip(f, g)) > 1
            near_parent = max(abs(u//2-v//2) for u, v in zip(f, g)) <= 1
            if far and near_parent:
                yield left, right


def grid_split(t, left, right, boxes, weight, threshold):
    """只在共同点格内分解，再按行号压回原矩阵。"""
    shape = len(left), len(right)
    low = np.zeros(shape, dtype=complex)
    high = np.zeros(shape, dtype=complex)
    overlap = np.zeros(shape, dtype=np.int64)
    energy = 0.0
    for ids in boxes.values():
        b = t[np.ix_(left, ids)]
        c = t[np.ix_(right, ids)]
        il = np.nonzero(np.any(b, axis=1))[0]
        jr = np.nonzero(np.any(c, axis=1))[0]
        if not len(il) or not len(jr):
            continue
        slot = np.ix_(il, jr)
        overlap[slot] += 1
        block = b[il] @ c[jr].conj().T / weight
        u, s, vh = np.linalg.svd(block, full_matrices=False)
        clipped = np.minimum(s, threshold)
        low[slot] += weight * ((u*clipped) @ vh)
        high[slot] += weight * ((u*(s-clipped)) @ vh)
        energy += np.sum((s-clipped)**2)
    original = t[left] @ t[right].conj().T
    assert np.allclose(low+high, original, atol=1e-12, rtol=1e-10)
    assert np.sum(abs(high)**2) <= weight**2 * np.max(overlap)*energy + 1e-12
    return low, high, int(overlap.max())


def sixth_power(d):
    base, rows, points, a = arrangement(d)
    m = base**d
    powers = a.T @ a
    assert np.max(powers - np.diag(np.diag(powers))) <= 1
    three = a @ powers
    total = int(np.sum(three**2))
    assert total == int(np.trace(powers @ powers @ powers))
    assert total == int(np.trace(np.linalg.matrix_power(a @ a.T, 3)))
    assert abs(np.sum(np.linalg.svd(a, compute_uv=False)**6) - total) < 1e-5
    i, j = np.indices(a.shape)
    t = a * np.exp(1j*(i+1)*(j+2)/7) / m
    ops, blocks, max_overlap = 0, 0, 0
    # 在复权实例上量化四个或三个门槛，所有参数都是二进有理数的幂。
    for level in range(1, base.bit_length()):
        threshold = 2**(-d*level)
        used = np.zeros((len(rows), len(rows)), dtype=np.int8)
        whole = t @ t.conj().T
        u, v = np.zeros_like(whole), np.zeros_like(whole)
        high_norm_sq = 0
        for k in range(1, level+1):
            delta = 2**(-k)
            theta = delta**d
            weight = theta / (m*threshold)
            assert abs(weight**2/theta/(m**3*weight)-1/(m**4*threshold)) < 1e-15
            side = delta * 2**level / base
            boxes = defaultdict(list)
            for pos, (x, y) in enumerate(points):
                boxes[cell(x, side, d) + cell(y, side, d)].append(pos)
            for left, right in ordered_blocks(rows, d, delta):
                ix = np.ix_(left, right)
                used[ix] += 1
                low, high, count = grid_split(t, left, right, boxes, weight, threshold/4)
                assert count*theta <= 64
                u[ix], v[ix] = low, high
                high_norm_sq += np.sum(abs(high)**2)
                max_overlap = max(max_overlap, count)
                blocks += 1
        assert np.max(used) <= 1
        end = [cell(s, 2**(-level), d) for s, _ in rows]
        for r, q in product(range(len(rows)), repeat=2):
            near = max(abs(x-y) for x, y in zip(end[r], end[q])) <= 1
            assert used[r, q] == int(not near)
        u[used == 0] = whole[used == 0]
        assert np.allclose(u+v, whole)
        assert abs(np.sum(abs(v)**2)-high_norm_sq) < 1e-10
        ops += 1
    assert blocks > 0 and max_overlap > 0
    return len(points), len(rows), int(a.sum()), total, ops, blocks, max_overlap


def propagation():
    """枚举首次失败位置，以三步路的起点核对二次均值。"""
    base, rows, points, a = arrangement(1)
    n = 0
    for mat in (a, a.T):
        adj = [[set(np.flatnonzero(row)) for row in t] for t in (mat, mat.T)]
        for shift, k in product(range(5), (2, 3)):
            known = [{i for i in range(len(mat)) if (i+shift) % 5 <= 1}, set()]
            start = set(known[0])
            history = [start]
            for j in range(1, 5):
                side = j % 2
                known[side] |= {i for i, nei in enumerate(adj[side]) if len(nei & history[-1]) >= k}
                history.append(set(known[side]))
            losses = Counter()
            routes = mat @ mat.T @ mat
            for v in start:
                counts = Counter()
                for i in adj[0][v]:
                    for j in adj[1][i]:
                        for z in adj[0][j]:
                            fail = next((h for h, u in enumerate((i, j, z), 1) if u not in history[h]), 0)
                            if fail:
                                losses[fail] += 1
                            else:
                                counts[z] += 1
                assert sum(counts.values())**2 <= len(counts)*int(np.sum(routes[v]**2))
            deg = max(max(map(len, seq)) for seq in adj)
            assert max(losses.values(), default=0) <= max(mat.shape)*k*deg**2
            assert int(mat[np.ix_(sorted(history[4]), sorted(history[3]))].sum()) >= sum(
                len(adj[1][z]) for z in history[3])-k*len(mat)
            n += 1
    return n


def budgets():
    """在对数坐标上复算固定树深度所需的门槛余量。"""
    count = 0
    for depth, exponent in product((4, 7, 19, 73), (2, 10, 888, 2000)):
        gap = (depth+2)*(exponent+1)
        levels = [Q((depth+2-i)*gap, depth+2) for i in range(depth+3)]
        assert min(x-y for x, y in zip(levels, levels[1:])) > exponent
        assert 2**4 == 16 and levels[-1] == 0
        count += 1
    return count


if __name__ == "__main__":
    for d in (1, 2):
        print("实维", d, "点、行、旗、闭游走、门槛、块对、最大共格数", sixth_power(d))
    print("首次失败与四轮传播", propagation(), "组，精度门槛", budgets(), "组。")
