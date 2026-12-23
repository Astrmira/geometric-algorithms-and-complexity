"""核对 1096–1099 的二进尺度、反链、剪切及移动原点。"""
from fractions import Fraction as F
from itertools import combinations, product
from math import ceil
from random import Random


def dyadic(j):
    return F(1 << j) if j >= 0 else F(1, 1 << -j)


def digit(x):
    assert x > 0
    j = x.numerator.bit_length() - x.denominator.bit_length()
    return j - (x < dyadic(j))


def mass(table, center, radius):
    return sum(abs(v - center) <= radius for v in table)


def quotient(table, center, j, b):
    return F(mass(table, center, dyadic(j + 2)),
             mass(table, center, dyadic(j - b - 1)))


def cells(table, z, j, shift):
    d = dyadic(j)
    r = (z - shift) % d
    k = (z - shift) // d
    count = sum((u - shift) // d == k for u in table)
    return count, min(r, d - r)


def flow():
    # 用质量比直接比较，避免计算对数。固定表有重合端点和极端尺度。
    rng = Random(1096)
    count = rounded = boundary = 0
    for _ in range(100):
        m = rng.randrange(2, 14)
        a = [rng.randint(-8, 8) * dyadic(rng.randint(-7, 9)) for _ in range(m)]
        b = [rng.randint(-9, 9) * dyadic(rng.randint(-8, 6)) for _ in range(m)]
        x = rng.choice((F(1), F(31, 16), F(9, 8))) * dyadic(rng.randint(-8, 8))
        y = F(rng.randrange(-9, 10))
        w = [(y - v) / x for v in b]
        k = digit(x)
        assert digit(1 / x) in (-k, -k - 1)
        i = rng.randrange(m)
        shift = F(2 * rng.randrange(2 ** 30) + 1, 2 ** 21)
        for j in range(-10, 11):
            left, d1 = cells(a, a[i], j, shift)
            right, d2 = cells(w, w[i], j, shift)
            t = j - 1 - digit(min(d1, d2))
            assert t >= 1 and dyadic(j - t - 1) <= min(d1, d2) < dyadic(j - t)
            assert F(cells(a, a[i], j+1, shift)[0], left) <= quotient(a, a[i], j, t+1)
            assert F(cells(w, w[i], j+1, shift)[0], right) <= quotient(w, w[i], j, t+1)
            assert quotient(w, w[i], j, t+1) <= quotient(b, b[i], j+k+1, t+2)
            boundary += t >= 5
            count += 1
        for t in range(1, 6):
            # 有限支撑上直接乘回所有质量比，含重复原子。
            total = F(1)
            for j in range(-14, 28):
                total *= quotient(a, a[i], j, t+1)
            assert total == F(m, a.count(a[i])) ** (t+4)
            rounded += 1
    assert boundary
    return count, rounded, boundary


def intervals():
    rng = Random(1097)
    pairs = hits = dropped = shrink = 0
    for _ in range(100):
        widths = [dyadic(-26 * j) for j in range(8)]
        ab = [((1 if rng.randrange(2) else -2) * d, d) for d in widths]
        # 在远端点放入若干重合原子，得到满足质量假设的非空比较。
        mu = [z for z, _ in ab]
        nu = [z + d for z, d in ab]
        for j, (z, d) in reversed(list(enumerate(ab))):
            far, root = (z, mu) if z < 0 else (z + d, nu)
            if rng.randrange(3) == 0:
                root.extend([far] * (len(root) + 1))
        for (z, d), (y, e) in zip(ab, ab[1:]):
            large, small = dyadic(18)*d, dyadic(18)*e
            assert large > small and abs(y) <= 256 * e
            far, root = (z, mu) if z < 0 else (z + d, nu)
            assert abs(far) >= small + dyadic(-14)*d
            outer = mass(root, far, dyadic(20)*d)
            inner = mass(root, far, dyadic(-14)*d)
            if outer < 2*inner:
                assert 2*mass(root, 0, small) <= mass(root, 0, large)
                shrink += 1
        # 检查单点、近接区间及宽跨度删除。
        row = [(F(rng.randrange(-500, 500)), rng.randrange(3)*dyadic(rng.randrange(-14, 4)))
               for _ in range(30)] + ab
        chosen = []
        for z, d in sorted(row, key=lambda r: r[1]):
            if not any(abs(z-a) <= 128*d for a, _ in chosen):
                chosen.append((z, d))
            assert any(abs(z-a) <= 128*d for a, _ in chosen)
        for (u, r), (v, s) in combinations(chosen, 2):
            assert abs(u-v) > 128*max(r, s)
            pairs += 1
        for z, d in row:
            if not d:
                continue
            step = dyadic(digit(16*d))
            if step < 16*d:
                step *= 2
            assert 16*d <= step < 32*d
            for j in range(16):
                a = z - step * F(j, 16)
                if z+d < a+step:
                    hits += 1
                else:
                    dropped += 1
    assert shrink and hits and dropped
    return pairs, hits, dropped, shrink


def cuts(row, limit):
    if len(row) <= limit:
        return [(row, [])]
    mid = len(row)//2
    left, right = row[:mid], row[mid:]
    return [(leaf, [(left[-1][0], right)] + nxt) for leaf, nxt in cuts(left, limit)] + cuts(right, limit)


def sheared():
    checked = positive = tied = 0
    for n in range(4, 11):
        for q in (F(-9, 7), F(2), F(0)):
            row = sorted((F(i//2), (5*i) % 7 + 1, i) for i in range(n))
            for d in range(4, n+1):
                blocks = cuts(row, d//2)
                h = max(len(path) for _, path in blocks)
                rank = ceil(F(d, 2*h))
                samples = {(z, r[1]) for _, path in blocks for z, right in path
                           for r in sorted(right, key=lambda p: p[1])[rank-1::rank]}
                for sub in combinations(row, d):
                    lo, hi = sub[0][0], sub[-1][0]
                    height = max(F(1), hi-lo)
                    assert all(z-height <= lo for z, _, _ in sub)
                    assert any(lo <= z <= hi and any(a >= z and x <= t for a, x, _ in sub)
                               and any(a >= z and x >= t for a, x, _ in sub)
                               for z, t in samples)
                    for z, x, _ in sub:
                        y = z + q*x
                        assert y/x - q == z/x and (y-height)/x == y/x-height/x
                    positive += lo > 0
                    tied += sub[0][0] == sub[1][0]
                    checked += 1
    return checked, positive, tied


def suffix(row, b, h, c):
    if h == 0 or len(row) == 1:
        return [], [u for u in row if u > c]
    levels = [row[j*len(row)//b:(j+1)*len(row)//b] for j in range(b)]
    for j, block in enumerate(levels):
        if block and block[-1] > c:
            main, tail = suffix(block, b, h-1, c)
            return main + [sum(levels[j+1:], [])], tail
    return [], []


def origins():
    rng = Random(1099)
    count = merged = 0
    for n, b, h in product((9, 37, 149), (2, 3, 5, 11), (1, 2, 3, 5)):
        row = sorted(rng.randrange(-2, 3)*dyadic(rng.randrange(-38, 38)) for _ in range(n))
        for c in set(row + [(x+y)/2 for x, y in zip(row, row[1:])] + [row[0]-1, row[-1]+1]):
            whole, tail = suffix(row, b, h, c)
            assert tail + sum(whole, []) == [v for v in row if v > c]
            assert len(tail) <= ceil(F(n, b**h)) and len(whole) <= h
            for block in whole:
                if not block:
                    continue
                s = min(block)
                groups = {}
                for v in block:
                    if v > s:
                        groups.setdefault(digit(v-s), set()).add(digit(v-c))
                assert all(len(g) <= 2 for g in groups.values())
                merged += sum(len(g) == 2 for g in groups.values())
            count += 1
    assert merged
    return count, merged


if __name__ == "__main__":
    print("两端质量、伸缩乘积、近边界层", *flow())
    print("斜率分离、格内、出格、远端质量下降", *intervals())
    print("竖段、正截距、并列", *sheared())
    print("移动原点、新档跨两个旧档", *origins())
    print("通过。有限核对不替代统一上界。")
