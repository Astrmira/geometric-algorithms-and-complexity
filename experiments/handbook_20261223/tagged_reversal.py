"""第 1468–1469 篇的混合进制矩形与反向分割耦合核验。"""
from itertools import product
from math import prod
from random import Random


def reverse_bits(x, n):
    return int(f"{x:0{n}b}"[::-1], 2)


def number(digits, radices):
    result = 0
    for x, r in zip(digits, radices):
        assert 0 <= x < r
        result = result*r+x
    return result


def word_tables(bits, g):
    sizes = [g << b for b in bits]
    n = prod(sizes)
    # 第一轴正向，第二轴逐组倒序、字内倒序，且组内尾号取补。
    for xt in product(*(range(r) for r in sizes)):
        yt = [g*reverse_bits(v//g, b)+g-1-v % g for b, v in zip(bits, xt)]
        z = number(xt, sizes), number(yt[::-1], sizes[::-1])
        yield xt, yt, z


def sources(bits, g, xt, yt):
    # 每个置位给出一条边。该组尾号和随后所有坐标一律取最大值。
    sizes = [g << b for b in bits]
    for j, b in enumerate(bits):
        for h in range(b-1, -1, -1):
            w = xt[j]//g
            if not w & (1 << h):
                continue
            w ^= 1 << h
            a = list(xt[:j])+[g*w+g-1]+[r-1 for r in sizes[j+1:]]
            c = list(yt[j+1:][::-1])+[g*reverse_bits(w, b)+g-1]+[r-1 for r in sizes[:j][::-1]]
            yield j, h, (number(a, sizes), number(c, sizes[::-1]))


def verify_tables():
    # 用二维前缀和逐个复算闭矩形的整数边界及所有中间格。
    import numpy as np
    cells = targets = edges = 0
    for bits, g in [((1, 1), 2), ((2, 4), 2), ((1, 1, 1), 3), ((2, 1, 2), 3),
                    ((1, 1, 1, 1), 3), ((1, 1, 1), 4)]:
        sizes = [g << b for b in bits]
        n = prod(sizes)
        tag = [np.zeros((n+1, n+1), dtype=np.int32) for _ in bits]
        seen = set()
        counts = [0]*len(bits)
        for xt, yt, z in word_tables(bits, g):
            assert z not in seen
            seen.add(z)
            prev = (-1, n)
            for j, h, p in sources(bits, g, xt, yt):
                assert prev[0] < p[0] < z[0] and z[1] > p[1] and prev[1] > p[1]
                prev = p
                m = tag[j]
                x, y = p
                a, b = z
                m[x, y] += 1
                m[x, b+1] -= 1
                m[a+1, y] -= 1
                m[a+1, b+1] += 1
                counts[j] += 1
                edges += 1
            targets += 1
        assert counts == [n*b//2 for b in bits]
        closed = [u.cumsum(axis=0, dtype=np.int32).cumsum(axis=1, dtype=np.int32)[:-1, :-1]
                  for u in tag]
        probe = (number([r-g for r in sizes], sizes),
                 number([r-g for r in sizes[::-1]], sizes[::-1]))
        assert probe not in seen
        # 统一分母为二的组数次幂，保存并复核曾经推翻逐组估计的格点。
        total = np.zeros((n, n), dtype=np.int64)
        for j, b in enumerate(bits):
            assert closed[j].min() >= 0 and int(closed[j].max()) == g*b
            assert int(closed[j][probe]) == g*b
            total += closed[j].astype(np.int64)*(2**(len(bits)-j-1))
        assert total.max() == sum(g*b*(2**(len(bits)-j-1)) for j, b in enumerate(bits))
        if bits == (1, 1, 1) and g == 3:
            assert probe == (129, 129)
            assert all([int(table[test]) for table in closed] == [3, 3, 3]
                       for test in (probe, (128, 128)))
        cells += n*n
    print("完整矩形表的目标、边、闭格点", targets, edges, cells)


def verify_joint_law():
    # 用等权副本实现有缺项、有重数的非均匀分布。
    rng = Random(1469)
    tests = cells = draws = 0
    for _ in range(450):
        n = rng.randint(5, 55)
        d = rng.randrange(1, 7)
        points = [(rng.randrange(16), rng.randrange(16)) for _ in range(n)]
        xdepth = sorted(rng.randrange(5) for _ in range(d))+[4]
        ydepth = [4]+sorted((rng.randrange(5) for _ in range(d)), reverse=True)
        trans = list(range(n))
        constraints = []
        for j in range(d):
            groups = {}
            for i, (x, y) in enumerate(points):
                key = (x >> (4-xdepth[j]), y >> (4-ydepth[j+1]))
                groups.setdefault(key, []).append(i)
            step = [None]*n
            for key, group in groups.items():
                sx = rng.choice([1, -1])
                sy = rng.choice([1, -1])
                xsh, ysh = 4-xdepth[j+1], 4-ydepth[j]
                incoming = sorted(group, key=lambda i: sy*(points[i][1] >> ysh))
                outgoing = sorted(group, key=lambda i: sx*(points[i][0] >> xsh))
                for i, k in zip(incoming, outgoing):
                    step[i] = k
                constraints.append((j, key, sx, sy, group))
            trans = [step[i] for i in trans]
            assert sorted(trans) == list(range(n))
        q = [(points[trans[i]][0], points[i][1]) for i in range(n)]
        for j, key, sx, sy, group in constraints:
            sample = [(x, y) for x, y in q
                      if (x >> (4-xdepth[j]), y >> (4-ydepth[j+1])) == key]
            assert len(sample) == len(group)
            xsh, ysh = 4-xdepth[j+1], 4-ydepth[j]
            a = [sx*(points[i][0] >> xsh) for i in group]
            b = [sy*(points[i][1] >> ysh) for i in group]
            for u, v in product(set(a), set(b)):
                both = sum(sx*(x >> xsh) <= u and sy*(y >> ysh) <= v for x, y in sample)
                assert both == min(sum(x <= u for x in a), sum(y <= v for y in b))
                tests += 1
            cells += 1
        draws += n
    print("耦合副本、逐层分格、两轴前缀等式", draws, cells, tests)


if __name__ == "__main__":
    verify_tables()
    verify_joint_law()
