"""在有限多色图上检查严格有向导航归约。所有覆盖比较与代价均使用整数。"""
from functools import lru_cache
from itertools import combinations
from math import isqrt


def sign_words(k):
    length = 8 * k.bit_length()
    limit = 1 << length
    words = []
    # 奇数乘子给出全排列，使小输入不必等到高位逐个变化。
    step = ((isqrt(5 * limit * limit) - limit) // 2) | 1
    for index in range(limit):
        word = (step * index) % limit
        if all((word ^ old).bit_count() > length // 4 for old in words):
            words.append(word)
            if len(words) == k + 1:
                return [tuple(1 if w >> j & 1 else -1 for j in range(length))
                        for w in words]
    raise AssertionError("码字数量不足")


def squared_pair(a, b):
    # (t-a)^2(t-b)^2 的升幂系数。
    return a*a*b*b, -2*a*b*(a+b), a*a+4*a*b+b*b, -2*(a+b), 1


def make_core(colors, missing):
    n, k = len(colors), max(colors)
    words = sign_words(k)
    coords = [(1, c, c**2, c**3, c**4, u, u**2, u**3, u**4)
              for u, c in enumerate(colors, 1)]
    big = 2 + 2 * max(map(sum, coords))
    candidates = [(big,) + x + (0,)*len(words[0]) for x in coords]
    tests = [(1-i*i, 2*i, -1, 0, 0, 0, 0, 0, 0) for i in range(1, k+1)]
    for x, y in missing:
        f = squared_pair(x+1, y+1)
        g = tuple(-(n**4+1)*a for a in squared_pair(colors[x], colors[y]))
        tests.append((f[0]+g[0],) + g[1:] + f[1:])
    scale = 1 + max(sum(t*t for t in p) for p in candidates)
    big2 = scale * max(sum(map(abs, b)) for b in tests)
    targets = [(0,) + tuple(scale*t for t in b) + tuple(big2*t for t in word)
               for word in words for b in tests]
    core = candidates + targets
    assert len(set(core)) == len(core)
    return core


@lru_cache(None)
def four_squares(value):
    if value == 0:
        return 0, 0, 0, 0
    if value % 4 == 0:
        return tuple(2*x for x in four_squares(value//4))
    for a in range(isqrt(value), -1, -1):
        r = value - a*a
        for b in range(isqrt(r), -1, -1):
            s = r - b*b
            for c in range(isqrt(s), -1, -1):
                d = isqrt(s-c*c)
                if d*d == s-c*c:
                    return a, b, c, d
    raise AssertionError("四平方分解失败")


def make_full(core):
    count = len(core)**2 + 1
    size = 3 * count**2
    scale = size**2 + 1
    points = [tuple(t*scale for t in p)+(0,)*6 for p in core]
    for j in range(1, count+1):
        fill = four_squares(count**4 - j**4)
        tail = (size**2-2*j*j, 2*size*j) + tuple(2*x for x in fill)
        assert sum(t*t for t in tail) == size**4 + 4*count**4 < scale**2
        points.append((0,)*len(core[0]) + tail)
    return points


def distances(points):
    # 直接计算距离，不使用证明中的分类或符号判据。
    rows = [[0]*len(points) for _ in points]
    for i, x in enumerate(points):
        for j in range(i):
            rows[i][j] = rows[j][i] = sum((a-b)**2 for a, b in zip(x, points[j]))
            assert rows[i][j] > 0
    return rows


def min_out(matrix, s):
    # 在全部其他点里精确选出邻居，保留所有能带来覆盖的候选。
    base = matrix[s]
    masks = {sum(1 << j for j, d in enumerate(row) if d < base[j])
             for i, row in enumerate(matrix) if i != s}
    maximal = []
    for m in sorted(masks, key=int.bit_count, reverse=True):
        if not any(m & v == m for v in maximal):
            maximal.append(m)
    choices = [tuple(m for m in maximal if m >> j & 1)
               for j in range(len(base))]

    @lru_cache(None)
    def visit(left):
        if not left:
            return 0
        bits = left
        best = None
        while bits:
            bit = bits & -bits
            row = choices[bit.bit_length()-1]
            if best is None or len(row) < len(best):
                best = row
                if len(row) == 1:
                    break
            bits ^= bit
        return 1 + min(visit(left & ~m) for m in best)

    return visit(((1 << len(matrix))-1) ^ (1 << s))


def check(colors, full):
    k = max(colors)
    edges = [(i, j) for i, j in combinations(range(len(colors)), 2)
             if colors[i] != colors[j]]
    choices = [sel for sel in combinations(range(len(colors)), k)
               if len({colors[x] for x in sel}) == k]
    yes = no = 0
    for bits in range(1 << len(edges)):
        missing = [e for i, e in enumerate(edges) if bits >> i & 1]
        clique = any(all(x not in sel or y not in sel for x, y in missing)
                     for sel in choices)
        yes += int(clique)
        no += int(not clique)
        core = make_core(colors, missing)
        matrix = distances([(0,)*len(core[0])] + core)
        cost = min_out(matrix, 0)
        assert (cost <= k) == clique
        if full:
            points = make_full(core)
            matrix = distances(points)
            m = len(core)
            count = len(points) - m
            costs = [min_out(matrix, i) for i in range(len(points))]
            assert costs[m:] == [cost+1] + [cost+2]*(count-2) + [cost+1]
            assert sum(costs[:m]) <= m*m
            budget = count*k+2*(count-1)+m*m
            assert (sum(costs) <= budget) == clique
    print("颜色序列", colors, "有团", yes, "无团", no, "含全图核验" if full else "单源核验")


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("精确核验需要启用断言，请移除优化参数。")
    for k in (2, 3, 4, 7, 16, 32, 64, 127, 256):
        words = sign_words(k)
        assert all(2*sum(x*y for x, y in zip(u, v)) <= len(u)-4
                   for u, v in combinations(words, 2))
    print("九组码字分离检查通过")
    for colors in ((1, 2), (1, 2, 2), (1, 2, 3)):
        check(colors, True)
    for colors in ((1, 1, 2, 2), (1, 1, 2, 2, 3, 3), (1, 2, 3, 4)):
        check(colors, False)
