"""精确核对换参、二阶导数消元、整数读数及内外弦上的记录。"""
from fractions import Fraction as F
from itertools import combinations, product
from math import comb


def add(x, y):
    return tuple(a + b for a, b in zip(x, y))


def times(t, x):
    return tuple(t * a for a in x)


def det(x, y):
    return x[0] * y[1] - x[1] * y[0]


def linear(x):
    a, b, c = x
    return 2 * a - b + c, 3 * a + c


def quadratic(x):
    a, b, c = x
    return a * a + 3 * b * c, a * b - c * c


def graph_second(v, a):
    return F(det(v, a), v[0] ** 3)


def check_parameter():
    """加进沿切向的任意项，测试正、负和相差很大的换参速度。"""
    n = reversed_count = flat = 0
    for w in product(range(-2, 3), repeat=3):
        vx = linear(w)
        if vx[0] == 0:
            continue
        for u in [(1, 3, -2), (0, 0, 0), (-1, 1, 5)]:
            ux = add(linear(u), quadratic(w))
            value = graph_second(vx, ux)
            flat += int(value == 0)
            for speed, extra in product([F(-2, 7), 2 ** 90, F(1, 2 ** 120)], [0, -17, 23]):
                v = times(speed, w)
                a = add(times(speed * speed, u), times(extra, w))
                assert graph_second(linear(v), add(linear(a), quadratic(v))) == value
                reversed_count += int(speed < 0)
                n += 1
    assert flat and reversed_count
    return n, reversed_count, flat


def rank(rows):
    """只在有理数上消元。"""
    basis = {}
    for row in rows:
        line = list(map(F, row))
        for k in sorted(basis):
            if line[k]:
                line = [x - line[k] * y for x, y in zip(line, basis[k])]
        pivot = next((i for i, x in enumerate(line) if x), None)
        if pivot is not None:
            basis[pivot] = [x / line[pivot] for x in line]
    return len(basis)


def test_rank():
    """三维曲面上的第三个加速度，必须先模掉速度二次型。"""
    items = [(i, j, 0) for i, j in product(range(-2, 3), repeat=2) if i or j]
    accelerations = [(i + j, i - j, 2 * i * j) for i, j, _ in items]
    keys = [[x[k] for x in items] + [x[k] for x in accelerations] for k in range(3)]
    quad = [[0] * len(items) + [x[i] * x[j] for x in items]
            for i in range(3) for j in range(i, 3)]
    assert rank(keys) == 3
    assert rank(keys + quad) - rank(quad) == 2
    assert rank(keys[:2] + quad) == rank(keys + quad)
    bad = [x[:] for x in keys]
    bad[-1][-1] += 1
    assert rank(bad + quad) - rank(quad) == 3

    # 高维星形点列的中心需等到叶端取出后再处理。
    t, dimension, length = 12, 48, 19
    n = 1 + dimension * (length - 1)
    r = next(i for i in range(1, n) if comb(t + i, i) > n)
    assert dimension > r and length > t
    active = {i: {0} | {1 + (length - 1) * i + j for j in range(length - 1)}
              for i in range(dimension)}
    kept = {i: 0 for i in active}
    losses = {}
    while active:
        users = {}
        for i, points in active.items():
            for p in points:
                users.setdefault(p, []).append(i)
        # 每条射线沿不同基向量，当前局部秩恰为经过它的活跃行数。
        chosen = next(p for p in sorted(users) if len(users[p]) < r)
        for i in users[chosen]:
            active[i].remove(chosen)
            kept[i] += 1
            if len(active[i]) <= t:
                losses[i] = len(active.pop(i))
    assert all(kept[i] + losses[i] == length and losses[i] <= t for i in kept)
    assert sum(losses.values()) == dimension * t
    return len(items), r


def bins_at(values, radix):
    """提取增长比严格超过给定底数的绝对值。"""
    chosen = []
    for value in sorted(set(abs(x) for x in values if x)):
        if not chosen or value > chosen[-1] * radix:
            chosen.append(value)
    return chosen


def check_intervals():
    base = 2 ** 20
    vectors = list(product(range(-2, 3), repeat=3))
    values = [a + b * base ** 2 + c * base ** 5 for a, b, c in vectors]
    start = bins_at(values, 5)
    assert len(start) == 3
    sums = {sum(x * y for x, y in zip(z, start)) for z in product(range(5), repeat=len(start))}
    assert len(sums) == 5 ** len(start)
    for x in map(abs, values):
        if x:
            assert any(a <= x <= 5 * a for a in start)
    return len(values), len(sums)


def check_chords():
    """三次图像的二阶导数在两倍内，极不均匀横距也保留内外弦夹逼。"""
    n = near_end = 0
    for sign, magnitude in product([-1, 1], [F(1, 2 ** 101), F(1), F(2 ** 87)]):
        def graph(x):
            return 3 * x - 5 + sign * magnitude * (x * x / 2 + x ** 3 / 6)

        def chord(a, b, x):
            if a == b:
                return graph(a)
            return ((b - x) * graph(a) + (x - a) * graph(b)) / (b - a)

        for offset in [F(0), F(1, 3), F(1023, 1024)]:
            xs = [offset + x / 1024 for x in [F(0), F(1, 2 ** 180), F(1, 10),
                                             F(1, 2), F(4, 7), 1 - F(1, 2 ** 200), F(1)]]
            for i, j in combinations(range(len(xs)), 2):
                u, v = xs[i], xs[j]
                for a, b in combinations(xs[i:j + 1], 2):
                    for x in xs[i:j + 1]:
                        if not a <= x <= b:
                            continue
                        unit = magnitude * (2 if x == 1 else 1)
                        y = graph(x) + sign * 4 * unit * (x - u) * (v - x)
                        assert sign * (y - chord(a, b, x)) >= 0
                        assert sign * (chord(F(0), F(1), x) - y) >= 0
                        near_end += int(0 < min(x, 1 - x) < F(1, 2 ** 170))
                        n += 1
    assert near_end > 0
    return n, near_end


if __name__ == "__main__":
    total, backward, zero = check_parameter()
    print("精确换参", total, "组，反向", backward, "组，零行列式基例", zero, "组")
    branches, threshold = test_rank()
    print("速度二次型消元", branches, "个方向，高维星形的投影维数", threshold)
    values, digits = check_intervals()
    print("整数读数", values, "项，分段数字和互异", digits, "项")
    total, close = check_chords()
    print("内外弦夹逼", total, "组，其中极小端距", close, "组通过")
