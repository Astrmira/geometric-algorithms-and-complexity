"""用精确算术检查笔记 34–36 修订中的末层、点对共度和纤维构造。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import comb


def check_terminal_levels():
    # 65536 的后继正好是 2 的 256 次方，可严格区分末层截断与原塔。
    tower = [8, 64, 256, 65536, 2**256]
    for m in [0, 1, 7, 8, 9, 63, 64, 65, 255, 256, 257, 65535, 65536, 65537, 2**256]:
        if m <= 8:
            assert all(d <= 8 for d in range(m + 1))
            continue
        bands = [(a, min(b, m)) for a, b in zip(tower, tower[1:]) if a < m]
        assert bands[0][0] == 8 and bands[-1][1] == m
        assert all(x[1] == y[0] for x, y in zip(bands, bands[1:]))
        for a, b in bands:
            assert 8 <= a < b <= m and b.bit_length() - 1 <= a
        for d in {0, 7, 8, m, *(x for band in bands for x in band)}:
            assert (d < 8) + sum(a <= d < b or (d == b == m) for a, b in bands) == 1
    assert tower[-1] > 65537**4


def check_codegrees():
    edges = [frozenset(e) for e in combinations(range(5), 3)]
    for mask in range(1 << len(edges)):
        family = [e for i, e in enumerate(edges) if mask >> i & 1]
        degree = max(sum(set(p) <= e for e in family) for p in combinations(range(5), 2))
        loss = 1 + max(0, degree - 1) * comb(3, 2)
        selected = []
        for e in family:
            assert sum(f != e and len(e & f) >= 2 for f in family) < loss
            if all(len(e & f) < 2 for f in selected):
                selected.append(e)
        assert len(family) <= loss * len(selected)
    x = set(range(50))
    family = [x | {50}, x | {51}]
    assert sum({1, 2} <= e for e in family) == 2 and len(family[0] & family[1]) == 50


def third_difference(points, axis):
    pairs = sorted((p[axis], p[1 - axis]) for p in points)
    xs, ys = map(list, zip(*pairs))
    for order in range(1, 4):
        ys = [(ys[i + 1] - ys[i]) / (xs[i + order] - xs[i]) for i in range(4 - order)]
    return ys[0]


def check_fibres(m, layers, weight):
    # 用有理圆参数取真点和间隙点，所有比较均保留严格性。
    digits = []
    gap = Q(1, 10**9)
    for j in range(2 * m - 1):
        u = Q(1, 3) + Q(j + 1, 12 * m)
        scale = 1 + gap if j % 2 else 1
        digits.append((scale * (1-u*u)/(1+u*u), scale * 2*u/(1+u*u)))
    radius = 1 + gap/2
    delta = min(abs(a[k]-b[k]) for a, b in combinations(digits, 2) for k in (0, 1))
    base = int(4/delta) + 2
    assert base * (delta - Q(1, base-1)) > 2
    scales = [(Q(1, base**(i+1)), Q(1, base**(layers-i))) for i in range(layers)]
    words = list(product(range(0, 2*m-1, 2), repeat=layers))

    def locate(word, skip=-1):
        return tuple(sum(scales[i][k] * digits[d][k] for i, d in enumerate(word) if i != skip)
                     for k in (0, 1))

    traces, guards, nets = {}, {}, set()
    for word in words:
        x, y = locate(word)
        step = gap**2 / (weight * base**(layers+1))
        traces[word] = [(x+j*step, y-j*step) for j in range(weight)]
        if sum(word)//2 % m == 0:
            nets.add(traces[word][0])
    for i in range(layers):
        for word in words:
            if word[i] == 0:
                for d in range(1, 2*m-2, 2):
                    code = word[:i] + (d,) + word[i+1:]
                    guards[code] = locate(code)
    all_points = {p for cluster in traces.values() for p in cluster} | set(guards.values())
    n, r = len(all_points), weight*m
    assert n == weight*m**layers + layers*(m-1)*m**(layers-1)
    assert len(nets) == m**(layers-1)
    counts = dict.fromkeys(all_points, 0)
    for i in range(layers):
        for word in words:
            if word[i] != 0:
                continue
            cx, cy = locate(word, i)
            sx, sy = scales[i]
            scores = {p: ((p[0]-cx)/sx)**2 + ((p[1]-cy)/sy)**2 for p in all_points}
            assert radius**2 not in scores.values()
            hit = {p for p, v in scores.items() if v < radius**2}

            def code(d):
                return word[:i] + (d,) + word[i+1:]

            clusters = [traces[code(2*d)] for d in range(m)]
            assert hit == {p for group in clusters for p in group} and len(hit & nets) == 1
            for p in hit:
                counts[p] += 1
            for a, b in combinations(range(m), 2):
                g = guards[code(2*a+1)]
                assert all(min(p[k], q[k]) < g[k] < max(p[k], q[k])
                           for p, q in product(clusters[a], clusters[b]) for k in (0, 1))
            for a, b, c in combinations(range(m), 3):
                g, h = guards[code(2*a+1)], guards[code(2*b+1)]
                for p, q, z in product(clusters[a], clusters[b], clusters[c]):
                    for k in (0, 1):
                        assert third_difference([p, g, q, h], k) < 0
                        assert third_difference([g, q, h, z], k) < 0
    avg = Q(sum(counts.values()), n)
    assert avg == Q(layers*weight*m, weight*m+layers*(m-1))
    assert Q(r*len(nets), n) == avg/layers


def check_growth():
    m, w = 4, 8
    for layers in [2, 3, 4, 20, 10**6]:
        avg = Q(layers*w*m, w*m + layers*(m-1))
        assert avg < Q(w*m, m-1) and 1/avg == Q(1, layers) + Q(m-1, w*m)
        assert Q(layers*layers*m, layers*m + layers*(m-1)) == layers * Q(m, 2*m-1)


if __name__ == "__main__":
    check_terminal_levels()
    check_codegrees()
    check_growth()
    for case in [(4, 2, 1), (4, 2, 8), (4, 3, 3)]:
        check_fibres(*case)
    print("通过末层边界、全部 1024 个三元子族、权重增长及三组有理纤维几何核验。")
