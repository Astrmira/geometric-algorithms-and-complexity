"""用整数齐次坐标及精确分数复算 503–508，测试只涉及几何量和分组计数。"""

from fractions import Fraction as Q
from itertools import combinations
from random import Random


def det(a, b, c):
    """三个行向量的行列式。"""
    x, y, z = a
    u, v, w = b
    i, j, k = c
    return x * (v * k - w * j) - y * (u * k - w * i) + z * (u * j - v * i)


def minus(p, a):
    return tuple(t * a[3] - s * p[3] for t, s in zip(p[:3], a[:3]))


def area(a, b, c):
    return det(*(p[:2] + p[3:] for p in (a, b, c)))


def above(a, b, c, p):
    """前三点投影正向时，返回第四点高出平面的有符号量。"""
    return det(minus(b, a), minus(c, a), minus(p, a))


def six(a, b, c, p):
    return Q(above(a, b, c, p), a[3] ** 3 * b[3] * c[3] * p[3])


def normalized_chords():
    """允许底链水平投影凹凸交替，也让测试点落到整个扇形的背面。"""
    rng = Random(503)
    checked = 0
    for _ in range(110):
        n = rng.randrange(7, 22)
        t = sorted(rng.sample(range(-45, 46), n))
        heights = [-x**2 for x in t]
        if rng.randrange(4) == 0:
            heights = [3 * x + 2 for x in t]
        radii = [rng.randint(1, 50) for _ in t]
        base = [(r, r * x, r * h, 1) for x, r, h in zip(t, radii, heights)]
        origin = (0, 0, 0, 1)
        keep = [0] + [i for i in range(1, n - 1) if rng.randrange(4) == 0] + [n - 1]
        gaps = list(zip(keep, keep[1:]))
        tests = gaps + [(0, 1), (n - 2, n - 1)]
        for x, y in [(1, 0), (-1, 0), (0, -1), (0, 1), (5, 900), (-7, 27)]:
            h = min(Q(heights[i] * (t[j] * x - y) + heights[j] * (y - t[i] * x),
                      t[j] - t[i]) for i, j in tests)
            p = (x * h.denominator, y * h.denominator, h.numerator, h.denominator)
            for c, d in gaps:
                for i, j in combinations(range(c, d + 1), 2):
                    assert above(origin, base[i], base[j], p) <= 0
                    checked += 1
    return checked


def bit_reverse(i, k):
    return int(f"{i:0{k}b}"[::-1], 2)


def block_geometry(deaths, steps):
    """用两侧三角形的有向通量独立核验每一步的取锥体积。"""
    p = len(deaths)
    scale = p + 1
    n = 2 * p + 3
    shear = 2**70

    def point(x, y, z, w):
        return x * w * shear + z, y * w, z, w

    centers = [point(0, 2 * scale**2, 2 * (steps + 1 - i), 1) for i in range(steps + 1)]
    base = []
    for i in range(n):
        x = i - scale
        if i % 2 == 0 and 0 < i < n - 1:
            z = -centers[deaths[i // 2 - 1]][2] - 1
            w = 2 * scale**2 + x**2 - 1
        else:
            z, w = 0, 1
        base.append(point(x, x**2, z, w))
    assert all(area(centers[0], a, b) > 0 for a, b in combinations(base, 2))
    origin = (0, 0, 0, 1)
    keep = list(range(n))
    ears = []
    old_fan = [(centers[0], a, b) for a, b in zip(base, base[1:])]
    counts = [0, 0, 0]
    for t in range(steps + 1):
        a = centers[t]
        new_ears = []
        if t:
            for j, d in enumerate(deaths, 1):
                if d == t:
                    keep.remove(2 * j)
                    new_ears.append(tuple(base[2 * j - 1:2 * j + 2]))
        edges = [(base[i], base[j]) for i, j in zip(keep, keep[1:])]
        fan = [(a, c, d) for c, d in edges]
        for face in fan + ears + new_ears:
            assert area(*face) > 0
            for x in base + [a]:
                assert above(*face, x) <= 0
                counts[0] += 1
        if t:
            o = centers[t - 1]
            direct = [six(*face, o) for face in fan + new_ears]
            assert len(direct) == len(old_fan)
            assert min(direct) > 0
            flux = sum(six(origin, *face) for face in old_fan)
            flux -= sum(six(origin, *face) for face in fan + new_ears)
            flux += six(origin, o, a, base[0]) - six(origin, o, a, base[-1])
            assert sum(direct) == flux
            counts[1] += len(direct)
            counts[2] += 1
        old_fan = fan
        ears.extend(new_ears)
    return counts



def nested_examples():
    """按逆序确定高度，正序独立重建每一态的全部支撑和每一步的锥。"""
    rng = Random(509)
    total = layers = cones = 0

    for n in range(7, 28):
        for steps in (1, 4, 7):
            def xy(j):
                return j, j**2

            a = n // 2, n**2 * 2
            events = [[] for _ in range(steps + 1)]
            for j in range(2, n - 2):
                events[rng.randrange(1, steps + 1)].append(j)
            for seq in events:
                rng.shuffle(seq)
            alive = [0, 1, n - 2, n - 1]
            base = {j: (*xy(j), 0, 1) for j in alive}
            ears = [[] for _ in events]
            for i in range(steps, 0, -1):
                for pos, j in enumerate(events[i], 1):
                    left = max(z for z in alive if z < j)
                    right = min(z for z in alive if z > j)
                    time = Q(steps + 1 - i) + Q(pos, len(events[i]) + 1)
                    o = (*a, time, 1)
                    zero = above(o, base[left], base[right], (*xy(j), 0, 1))
                    one = above(o, base[left], base[right], (*xy(j), 1, 1))
                    z = Q(-zero, one - zero)
                    base[j] = (*xy(j), z, 1)
                    ears[i].append((base[left], base[j], base[right]))
                    alive.append(j)
            alive.sort()
            attached = []
            for i in range(steps + 1):
                a_now = (*a, steps + 1 - i, 1)
                if i:
                    alive = [j for j in alive if j not in events[i]]
                fan = [(a_now, base[u], base[v]) for u, v in zip(alive, alive[1:])]
                attached.extend(ears[i])
                for face in fan + attached:
                    assert area(*face) > 0
                    for x in list(base.values()) + [a_now]:
                        assert above(*face, x) <= 0
                        total += 1
                if i:
                    for face in fan + ears[i]:
                        assert above(*face, (*a, steps + 2 - i, 1)) > 0
                        cones += 1
                    layers += 1
    return total, layers, cones


def rising_block():
    """在多层嵌套的同一平面上删去底点，随后上升，逐步核对替代恒等式。"""
    rng = Random(506)
    checked = 0
    for n in range(5, 39):
        base = [(j, j**2, 3 * j + 2 * j**2, 1) for j in range(n)]
        active = list(range(n))
        moved = []
        for i in range(n - 3):
            j = rng.randrange(1, len(active) - 1)
            triple = [base[u] for u in active[j - 1:j + 2]]
            active.pop(j)
            p = (i, 5 * n**2, 3 * i + 10 * n**2, 1)
            moved.append(p)
            assert area(*triple) > 0
            assert all(above(*triple, a) == 0 for a in moved)
            checked += len(moved)
        z = moved[-1]
        final = z[0], z[1], z[2] + 1, z[3]
        for i, j in zip(active, active[1:]):
            c, d = base[i], base[j]
            assert above(final, c, d, z) < 0
            for a, b in zip(moved, moved[1:]):
                assert area(a, c, d) > 0 and six(a, b, c, d) == 0
                checked += 1
    return checked


def exit_windows():
    """枚举时间窗，按位置直接数可持续的相接底边。"""
    checked = 0
    for k in range(1, 8):
        r = 2**k
        ds = [1 + bit_reverse(j, k) for j in range(r)] * 3
        for i, j in combinations(range(r + 1), 2):
            longest = run = 0
            for d in ds:
                if i < d <= j:
                    run = 0
                else:
                    run += 1 if d <= i else 2
                longest = max(longest, run)
            assert (longest + 2) * (j - i) <= 10 * r
            checked += 1
    return checked


if __name__ == "__main__":
    print("弦线支撑核对通过", normalized_chords())
    total = [0, 0, 0]
    rng = Random(508)
    for k in range(1, 5):
        r = 2**k
        for ds in [[1 + bit_reverse(j % r, k) for j in range(r * 2)],
                   [rng.randint(1, r) for _ in range(2 * r)]]:
            total = [x + y for x, y in zip(total, block_geometry(ds, r))]
    print("下降支撑、正体积锥及逐层通量核对通过", total)
    print("递归耳片的全支撑、层数和正体积锥核验通过", nested_examples())
    print("上升块嵌套退化核对通过", rising_block())
    print("位反转退出的全部时间窗核对通过", exit_windows())
