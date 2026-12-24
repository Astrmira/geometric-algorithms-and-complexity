"""以有理数复核两岸不对齐时的触边计数、断树权重和二分层数。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from functools import lru_cache
from itertools import combinations
from random import Random


def signs(value):
    return int(value > 0)-int(value < 0)


def clip(poly, plane):
    """按给定的非负半平面裁剪闭凸多边形。"""
    out = []
    a, b, c = plane
    for p, q in zip(poly, poly[1:]+poly[:1]):
        f = a*p[0]+b*p[1]+c
        g = a*q[0]+b*q[1]+c
        if f >= 0:
            out.append(p)
        if f*g < 0:
            out.append(tuple((f*y-g*x)/(f-g) for x, y in zip(p, q)))
    return tuple(out)


def facet_test():
    frames = ((-19, 13, -15, 21), (-12, 18, -20, 14))
    rng = Random(11421143)
    count = Counter()
    for trial in range(4):
        lines = []
        for slope in (-15, -10, -7, -3, 1, 4, 8, 12, 17):
            while True:
                a, b, c = slope, -8, rng.randrange(-90, 90)
                if any(a*x+b*y+c == 0 for l, r, d, u in frames
                       for x in (l, r) for y in (d, u)):
                    continue
                valid = True
                for i, (e, f, g) in enumerate(lines):
                    x = Q(b*g-c*f, a*f-b*e)
                    y = Q(c*e-a*g, a*f-b*e)
                    if any(x in (l, r) or y in (d, u) for l, r, d, u in frames):
                        valid = False
                    if any(v*x+w*y+t == 0 for v, w, t in lines[:i]):
                        valid = False
                if valid:
                    lines.append((a, b, c))
                    break

        @lru_cache(maxsize=None)
        def section(side, word):
            l, r, d, u = map(Q, frames[side])
            poly = ((l, d), (r, d), (r, u), (l, u))
            for s, line in zip(word, lines):
                if s:
                    poly = clip(poly, tuple(s*a for a in line))
            assert len(poly) >= 3
            assert all(isinstance(v, Q) for p in poly for v in p)
            touch = any(x in (l, r) or y in (d, u) for x, y in poly)
            return touch, frozenset(poly)

        n = len(lines)
        charged = defaultdict(set)
        for i, j in combinations(range(n), 2):
            a, b, c = lines[i]
            e, f, g = lines[j]
            x, y = Q(b*g-c*f, a*f-b*e), Q(c*e-a*g, a*f-b*e)
            if not all(l < x < r and d < y < u for l, r, d, u in frames):
                continue
            sgn = tuple(signs(v*x+w*y+t) for v, w, t in lines)
            assert sgn.count(0) == 2
            count["交点"] += 1
            for mask in range(1 << n):
                pair = (1 << i) | (1 << j)
                if mask & pair:
                    continue
                word = tuple(sgn[k] if mask & (1 << k) else 0 for k in range(n))
                both = [section(side, word) for side in (0, 1)]
                touches = sum(flag for flag, _ in both)
                count[touches] += 1
                if touches == 0:
                    assert both[0][1] == both[1][1]
                for side, (old, poly) in enumerate(both):
                    # 加入两条定义直线后，四个入射小面片恰好拼回旧面片。
                    new_touch = False
                    for v in (-1, 1):
                        for w in (-1, 1):
                            z = list(word)
                            z[i], z[j] = v, w
                            meet, verts = section(side, tuple(z))
                            assert (x, y) in verts
                            new_touch |= meet
                    assert new_touch == old
                    if old:
                        key = side, mask | pair
                        assert (i, j) not in charged[key]
                        charged[key].add((i, j))
                        count["强制入样"] += 1
        for (side, mask), pairs in charged.items():
            k = bin(mask).count("1")
            assert len(pairs) <= k*(k-1)//2
            count["最大账单"] = max(count["最大账单"], len(pairs))
        section.cache_clear()
    assert min(count[i] for i in range(3)) > 0
    print("实际共用交点", count["交点"], "两岸均可删、仅一岸触边、两岸触边",
          count[0], count[1], count[2])
    print("强制补入两标号的区域顶点", count["强制入样"],
          "单表最大不同交点数", count["最大账单"])


def trim_test():
    rng = Random(1144)
    total = cuts = biggest = claims = 0
    for size in (2, 7, 23, 96, 256):
        for kind in range(4):
            for _ in range(52):
                pred = [-1]
                for i in range(1, size):
                    if kind == 0:
                        pred.append(0)
                    elif kind == 1:
                        pred.append(i-1)
                    elif kind == 2:
                        pred.append((i-1)//2)
                    else:
                        pred.append(rng.randrange(i))
                threshold = 24
                mass = [rng.randrange(0, 9) for _ in pred]
                balance = mass[:]
                chosen = set()
                for i in reversed(range(size)):
                    if balance[i] > threshold:
                        chosen.add(i)
                    elif pred[i] >= 0:
                        balance[pred[i]] += balance[i]
                assert threshold*len(chosen) <= sum(mass)
                parts = []
                for i, p in enumerate(pred):
                    alone = p < 0 or p in chosen or i in chosen
                    parts.append(i if alone else parts[p])
                    cuts += int(alone and p >= 0)
                sizes = Counter()
                for name, weight in zip(parts, mass):
                    sizes[name] += weight
                assert max(sizes.values()) <= threshold
                biggest = max(biggest, max(Counter(pred).values()))
                for _ in range(9):
                    a, b = rng.sample(range(size), 2)
                    left, right = [], []
                    while a != b:
                        if a > b:
                            left.append(a)
                            a = pred[a]
                        else:
                            right.append(b)
                            b = pred[b]
                    path = left+[a]+right[::-1]
                    lost = sum(parts[x] != parts[y] for x, y in zip(path, path[1:]))
                    assert lost <= 2*sum(v in chosen for v in path)
                    assert lost+1 == len({parts[v] for v in path})
                    claims += 1
                total += 1
    print("断树实例、删去的树边、最大孩子数、单路进出核对", total, cuts, biggest, claims)


def balanced_test():
    total = 0
    for h in [*range(2, 514), 1023, 1024, 1025, 4095, 4096, 4097]:
        intervals = [(0, h)]
        depth = 0
        counts = Counter()
        while any(b-a > 1 for a, b in intervals):
            updated = []
            for a, b in intervals:
                if b-a == 1:
                    updated.append((a, b))
                else:
                    mid = (a+b)//2
                    updated.extend(((a, mid), (mid, b)))
            intervals = updated
            counts.update(b for a, b in intervals[:-1])
            depth += 1
        assert depth == (h-1).bit_length()
        assert len(counts) == h-1
        assert sum(t*t for t in counts.values()) <= 12*h
        total += 1
    print("叶表平分树逐深度复核", total)


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    facet_test()
    trim_test()
    balanced_test()
    print("通过。这里只验证有限的局部等式和计数，不判断手册第七问。")


if __name__ == "__main__":
    main()
