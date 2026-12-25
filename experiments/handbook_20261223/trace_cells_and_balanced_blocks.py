"""用整数与分数复核 1521–1525 的有限恒等式，不代替一般证明。"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement, product
from math import comb


def check_edges():
    """枚举三位向量上从零到二的全部非零重数表。"""
    total = 0
    for counts in product(range(3), repeat=8):
        n = sum(counts)
        if not n:
            continue
        v = max(mask.bit_count() for mask in range(8)
                if len({x & mask for x, k in enumerate(counts) if k}) == 2 ** mask.bit_count())
        edges = sum(min(counts[x], counts[y]) for x, y in combinations(range(8), 2)
                    if (x ^ y).bit_count() == 1)
        assert edges <= v * n
        loss = F()
        for j in range(3):
            cells = defaultdict(list)
            for i, k in enumerate(counts):
                cells[i & ~(1 << j)].extend([i] * k)
            for cell in cells.values():
                if cell:
                    loss += F(sum(x != y for x in cell for y in cell), len(cell))
        assert loss <= 2 * edges
        total += 1
    return total


def check_groups():
    """逐组提权，用双重计数核对块内误差和代表表尾部质量。"""
    pts = list(product(range(5), range(4))) + [(0, 0), (4, 3), (1, 1), (3, 3)]
    tests = [tuple(int(a*x + b*y <= h) for x, y in pts)
             for a, b, h in ((1, 0, 1), (1, 0, 3), (0, 1, 0), (0, 1, 2),
                             (1, 1, 3), (-1, 1, 0), (1, -2, 1), (2, 1, 6))]
    a = 3
    weights = [1] * len(tests)
    remain = set(range(len(pts)))
    blocks = []
    while remain:
        def costs(group):
            ones = [sum(h[i] for i in group) for h in tests]
            return [2 * k * (a - k) for k in ones]

        def score(group):
            return sum(x * y for x, y in zip(weights, costs(group)))

        block = min(combinations(sorted(remain), a), key=score)
        before = sum(weights) * a*a + score(block)
        weights = [x * (a*a + y) for x, y in zip(weights, costs(block))]
        assert sum(weights) == before
        blocks.append(block)
        remain.difference_update(block)
    k = len(blocks)
    selected = list(product(*blocks))
    assert len(selected) == a**k
    for h in tests:
        total = sum(sum((h[i] != h[x]) for i in b) for ss in selected for x, b in zip(ss, blocks))
        direct = sum(h[i] != h[j] for b in blocks for i in b for j in b)
        assert total == a**(k-1) * direct
    count = 0
    for t in range(1, 5):
        for tup in combinations(tests, t):
            sig = [tuple(h[i] for h in tup) for i in range(len(pts))]
            hist = Counter(sig)
            top = dict(hist.most_common(t))
            outside = set(hist) - set(top)
            u = sum(hist[c] for c in outside)
            poly = [1]
            for b in blocks:
                h = sum(sig[i] in outside for i in b)
                poly = [(a - h) * x + h * y for x, y in zip(poly + [0], [0] + poly)]
            assert sum(poly) == a**k
            assert sum(j * x for j, x in enumerate(poly)) == a**(k-1) * u
            for j in range(1, k + 1):
                moment = sum(comb(i, j) * x for i, x in enumerate(poly))
                assert moment * a**j <= a**k * u**j
            count += 1
    return len(selected), count


def check_paths():
    """在所有零一权重下逐段望远镜求和，计入第一层整块搬移。"""
    pts = list(product(range(4), range(3)))
    groups = ((0, 4, 8), (1, 5, 9), (2, 6, 10), (3, 7, 11))
    reps = (4, 9, 2, 7)
    paths = [(i, reps[j], reps[j // 2 * 2], reps[2])
             for j, group in enumerate(groups) for i in group]
    traces = {tuple(int(a*x + b*y <= h) for x, y in pts)
              for a, b, h in product(range(-1, 2), range(-1, 2), range(-5, 6))}
    total = 0
    for h in traces:
        masks = []
        for j in range(3):
            gain = sum(1 << i for i, p in enumerate(paths) if h[p[j]] < h[p[j+1]])
            loss = sum(1 << i for i, p in enumerate(paths) if h[p[j]] > h[p[j+1]])
            masks.append((gain, loss))
        leaves = sum(1 << i for i, p in enumerate(paths) if h[p[0]])
        first_cost = sum(u.bit_count() for u in masks[0])
        for w in range(1 << len(pts)):
            delta = w.bit_count() * h[reps[2]] - (w & leaves).bit_count()
            assert delta == sum((w & g).bit_count() - (w & l).bit_count() for g, l in masks)
            assert abs(delta) <= first_cost + sum((w & (g | l)).bit_count() for g, l in masks[1:])
            total += 1
    return total


def check_sphere():
    """核对定向缩放、球面方程及平方误差的仿射读数。"""
    total = 0
    for s in range(1, 4):
        for tup in product(range(-2, 3), repeat=s + 1):
            x, y = tup[:-1], tup[-1]
            xx = [a * b for a, b in combinations_with_replacement(x, 2)]
            xy = [a * y for a in x]
            z = list(x) + [y] + xx[1:] + xy
            degrees = [1]*s + [2]*len(xx) + [3]*s
            assert len(z) + 1 == comb(s + 3, 2) - 2
            for k in (8, 32):
                u = [F(a, 2*k**j) for a, j in zip(z, degrees)]
                sq = sum(a*a for a in u)
                out = [2*a/(1+sq) for a in u] + [(1-sq)/(1+sq)]
                assert sum(a*a for a in out) == 1
                got = [a*k**j for a, j in zip(out, degrees)]
                assert got == [a/(1+sq) for a in z]
                v = 2*(1-out[-1])*k*k
                assert v*(1+sq) == sum(F(a*a, k**(2*j-2)) for a, j in zip(z, degrees))
                total += 1
            a = list(range(1, s + 1))
            for b in (-1, 0, 2):
                ax = sum(i*j for i, j in zip(x, a))
                weights = [a[i]*a[j]*(1+(i != j))
                           for i, j in combinations_with_replacement(range(s), 2)]
                linear = 2 * sum(i*j for i, j in zip(a, xy)) + 2*b*y
                linear -= sum(i*j for i, j in zip(weights, xx)) + 2*b*ax + b*b
                assert y*y - linear == (y - ax - b)**2
    return total


def check_restriction():
    """取 e=3/2、b=7/4、β=2，在极限子表大小上核对同一根门槛。"""
    cases = 0
    for j, l in product(range(1, 13), range(10)):
        r = 4**j
        s = 16**l
        k = 8**j
        for t in {1, 2, r//2, r-1, r}:
            tail = F(t, r*s)**2 * 128**l
            assert tail**2 * k**2 <= t**3
            cases += 1
    return cases


if __name__ == "__main__":
    reps, tuples = check_groups()
    print(f"单位距离带权图 {check_edges()} 组，等大块代表选择 {reps} 种，覆盖元组 {tuples} 组。")
    print(f"逐层深度变动 {check_paths()} 组，球面与缩放 {check_sphere()} 组。")
    print(f"母表门槛传递 {check_restriction()} 组。")
