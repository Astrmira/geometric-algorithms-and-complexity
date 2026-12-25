"""复算第 1637 至 1642 篇的离散构造。

数位表用半单位整数计，树用整份标记。有限核验不证明渐近量词。
"""
from collections import Counter, defaultdict
from itertools import permutations, product
from math import prod
from random import Random


def check_budget(y, marks, limit):
    load = Counter(j for j, t in marks)
    assert all(0 <= j <= t < len(y) for j, t in marks)
    assert max(load.values(), default=0) <= limit
    assert sorted(y) == list(range(len(y)))


def rectangle(y, marks):
    n = len(y)
    sums = [[0]*(n+1) for _ in range(n+1)]
    for j, t in marks:
        sums[t+1][y[j]+1] += 1
    for i, row in enumerate(sums[1:], 1):
        for h in range(1, n+1):
            row[h] += sums[i-1][h] + row[h-1] - sums[i-1][h-1]

    def count(i, t, a, b):
        return sums[t+1][b+1] - sums[t+1][a] - sums[i][b+1] + sums[i][a]

    return count


def digit_table(bases, rng):
    n = prod(bases)
    digits = {}
    demands = {}
    y = [0]*n
    for r, b in enumerate(bases):
        p = prod(bases[:r])
        u = n//(p*b)
        for h, low in product(range(u), range(p)):
            perm = rng.sample(range(b), b)
            digits[r, h, low] = perm
            q = Counter()
            for j, v in enumerate(rng.sample(range(b), b)):
                if rng.randrange(4):
                    q[min(perm[j], perm[v]), max(j, v)] += 1
            assert all(perm.index(f) <= z for f, z in q)
            assert all(sum(q[i, j] for j in range(b)) <= 2 and
                       sum(q[j, i] for j in range(b)) <= 2 for i in range(b))
            demands[r, h, low] = q
        for j in range(n):
            h, d = divmod(j//p, b)
            low = y[j]//(b*u)
            y[j] += digits[r, h, low][d]*u
    for s in range(len(bases)+1):
        p = prod(bases[:s])
        assert len({(j//p, v//(n//p)) for j, v in enumerate(y)}) == n
    return y, digits, demands


def route(bases, y, digits, demands):
    n = len(y)
    marks = []

    def supply(s, src, dst):
        width = prod(bases[:s])
        assert src+width <= dst
        incoming = [(j, dst) for j in range(src, src+width) for _ in range(2)]
        for r in reversed(range(s)):
            p = prod(bases[:r])
            b = bases[r]
            u = n//(p*b)
            pool = defaultdict(list)
            for j, t in incoming:
                pool[t//(p*b), y[j]//(b*u), y[j]//u % b].append(j)
            incoming = []
            assert len(pool) == width
            for h, low in sorted({(h, low) for h, low, f in pool}):
                free = [2]*b
                for (f, z), value in demands[r, h, low].items():
                    for _ in range(value):
                        j = pool[h, low, f].pop()
                        incoming.append((j, (h*b+z)*p))
                        free[z] -= 1
                # 缺额任意配对即可，逐个补足以免引入浮点误差。
                idle = [j for f in range(b) for j in pool[h, low, f]]
                need = [z for z, count in enumerate(free) for _ in range(count)]
                assert len(idle) == len(need) and min(free) >= 0
                incoming.extend((j, (h*b+z)*p) for j, z in zip(idle, need))
        marks.extend(incoming)

    for (r, h, low), perm in digits.items():
        b = bases[r]
        p = prod(bases[:r])
        u = n//(p*b)
        if h in (0, 1):
            for (f, z), value in demands[r, h, low].items():
                d = perm.index(f)
                if h == d == 0:
                    continue
                j, = [i for i in range((h*b+d)*p, (h*b+d+1)*p)
                      if y[i]//u == low*b+f]
                marks.extend([(j, (h*b+z+1)*p-1)]*value)
    for s, b in enumerate(bases):
        p = prod(bases[:s])
        for c in range(2, b):
            supply(s, (c-1)*p, c*p)
        if s:
            width = p//bases[s-1]
            for e in range(bases[s-1]):
                supply(s-1, max(1, e)*width, p+e*width)
    check_budget(y, marks, 10)
    count = rectangle(y, marks)
    for (r, h, low), q in demands.items():
        b = bases[r]
        p = prod(bases[:r])
        u = n//(p*b)
        for (f, z), value in q.items():
            if h or f != digits[r, h, low][0]:
                t, a = (h*b+z)*p, (low*b+f)*u
                assert count(t, t+p-1, a, a+u-1) >= value
    return marks + [(i, i) for i in range(n) for _ in range(2)]


def exceptions(bases, y, digits, demands, marks, rng):
    n = len(y)
    count = rectangle(y, marks)
    cases = Counter()
    data = [(prod(bases[:r]), b, n//prod(bases[:r+1]))
            for r, b in enumerate(bases)]
    for k in (1, 2, 4, 7):
        queries = product(range(n), repeat=2) if n <= 28 else (
            (rng.randrange(n), rng.randrange(n)) for _ in range(400))
        for t, a in queries:
            bands, switches = Counter(), defaultdict(set)
            for i in range(t+1):
                if y[i] < a or count(i, t, a, y[i]) >= 2*k:
                    continue
                w, v = t-i+1, y[i]-a+1
                if w < 2*k:
                    cases["近端"] += 1
                    continue
                r, = [r for r, (p, b, u) in enumerate(data) if 2*k*p <= w < 2*k*p*b]
                p, b, u = data[r]
                if w >= 2*p*b:
                    band = 1 << ((w//(2*p*b)).bit_length()-1)
                    assert band < k and 2*b*band > k
                    assert v < ((k+band-1)//band+1)*u
                    bands[r, band] += 1
                    assert bands[r, band] <= 20*k
                    cases["长段"] += 1
                    continue
                assert b > k and v < 2*b*u
                h, low = i//(p*b), y[i]//(b*u)
                switches[r].add((h, low))
                assert len(switches[r]) <= 9
                g, f = i//p % b, y[i]//u % b
                tau = min(b-1, (t+1)//p-h*b-1)
                alpha = max(0, (a+u-1)//u-low*b)
                assert digits[r, h, low][g] == f
                if g <= tau and f >= alpha:
                    local = sum(c for (x, z), c in demands[r, h, low].items()
                                if alpha <= x <= f and g <= z <= tau)
                    assert local < 2*(k+3)
                    cases["整位"] += 1
                else:
                    cases["切位"] += 1
    return cases


def lookback(rng):
    cases = 0
    for m in (2, 3):
        b = 16*m
        n = b**m
        rev = [sum((i//(b**r) % b)*b**(m-r-1) for r in range(m)) for i in range(n)]
        d = b//16
        for r in range(m):
            p, u = b**r, b**(m-r-1)
            central = [i for i in range(n) if b//4 <= i//p % b < b//2]
            assert len(central)*4 == n
            for i in rng.sample(central, 32):
                for dt, dv in product((b*p//8, b*p//4-1), (b*u//16, b*u//8-1)):
                    t, a = i+dt, rev[i]-dv
                    actual = [j for j in range(i-d*p, t+1) if a <= rev[j] <= rev[i]]
                    assert actual == list(range(i-d*p, i+1, p))
                    assert all(p <= i-j <= t-j < b*p//2 for j in actual[:-1])
                    cases += 1
    return cases


def intervals(y, k):
    order = sorted(range(len(y)), key=y.__getitem__)
    result = []
    for s in range(0, len(y), k):
        release = max(order[s:s+2*k])
        result.extend((j, release) for j in order[s:s+k])
    check_budget(y, result, 1)
    return result


def runs():
    tests = 0
    for n in range(1, 7):
        for y in permutations(range(n)):
            order = sorted(range(n), key=y.__getitem__)
            for k in range(1, n+1):
                mass = rectangle(y, intervals(y, k))
                for t in range(n):
                    for a in range(n):
                        bad = 0
                        for j in order[a:]:
                            if j > t:
                                break
                            bad += int(mass(j, t, a, y[j]) < k)
                            assert bad <= 3*k
                            tests += 1
    return tests


def tree(n, mode, rng):
    # 用时间区间作键。高度按各个儿子的完整区间分配。
    y = [None]*n
    children = {}

    def visit(start, size, low):
        block = frozenset(range(start, start+size))
        if size == 1:
            y[start] = low
            return block
        if mode == 0:
            cuts = [0, rng.choice([1, size-1]), size]
        elif mode == 1:
            cuts = [0, size//2, size]
        else:
            last = rng.randint(1, min(8, size-1))
            cuts = [0]+sorted(rng.sample(range(1, size), last))+[size]
        widths = [r-l for l, r in zip(cuts, cuts[1:])]
        offsets = [0]*len(widths)
        for pos in rng.sample(range(len(widths)), len(widths)):
            offsets[pos] = low
            low += widths[pos]
        children[block] = [visit(start+v, w, l) for v, w, l in zip(cuts, widths, offsets)]
        return block

    root = visit(0, n, 0)
    return y, children, root


def schedules(y, children, root, k):
    n = len(y)
    first, second, paths = [], [], []
    h = lambda block: min(y[j] for j in block)

    def ordered(layers):
        for row in layers:
            assert all(max(x) < min(z) for x, z in zip(row, row[1:]))
            intervals_y = [(h(x), max(y[j] for j in x)) for x in row]
            assert any(all(x[1] < z[0] for x, z in zip(line, line[1:]))
                       for line in (intervals_y, intervals_y[::-1]))

    def decompose(blocks):
        rest = sorted(blocks, key=min)
        while rest:
            # 交替方向，从剩余块中贪心取单调子列。
            take = [rest[0]]
            up = len(first) % 2 == 0
            for block in rest[1:]:
                if (h(take[-1]) < h(block)) == up:
                    take.append(block)
            first.append(take)
            rest = [block for block in rest if block not in take]

    def visit(node):
        groups = defaultdict(list)
        lights = []
        while node in children and len(node) >= k:
            heavy = max(children[node], key=len)
            quadrant = defaultdict(list)
            for block in children[node]:
                if block != heavy:
                    key = min(block) < min(heavy), h(block) < h(heavy)
                    quadrant[key].append(block)
                    lights.append(block)
            for key, siblings in quadrant.items():
                decompose(siblings)
                groups[key].append(frozenset.union(*siblings))
            node = heavy
        paths.append((lights, node))
        second.extend(sorted(row, key=min) for row in groups.values())
        for block in lights:
            if len(block) >= k:
                visit(block)

    visit(root)
    ordered(first)
    ordered(second)
    marks = intervals(y, k)+[(i, i) for i in range(n)]

    def allocate(layers, bound):
        blocks = [b for row in layers for b in row]
        assert len(set(blocks)) == len(blocks)
        big = sorted((b for b in blocks if len(b) >= k), key=len)
        small = [b for b in blocks if len(b) < k]
        assert sum(map(len, small)) == len(set().union(*small))
        for i, block in enumerate(big):
            assert all(block.isdisjoint(z) or block < z for z in big[i+1:])
        level = {block: sum(block < z for z in big) % bound for block in big}
        free = [[2]*n for _ in range(bound)]
        saved = {}
        for i, block in enumerate(big):
            row = free[level[block]]
            assert all(2*len(block) <= len(z) for z in big[i+1:]
                       if block < z and level[block] == level[z])
            slots = [j for j in sorted(block) for _ in range(row[j])]
            assert len(slots) >= k
            saved[block] = slots[:k]
            for j in saved[block]:
                row[j] -= 1
        for row in layers:
            cur, bundles = [], []
            for block in row:
                cur.append(block)
                if sum(map(len, cur)) >= k:
                    bundles.append(cur)
                    cur = []
            if cur:
                bundles.append(cur)
            if h(row[0]) < h(row[-1]):
                for current, later in zip(bundles, bundles[1:]):
                    chosen = saved.get(current[-1])
                    if chosen is None:
                        chosen = sorted(set().union(*current))[:k]
                    assert len(chosen) == k
                    marks.extend((j, max(later[-1])) for j in chosen)
        return len(big), len(small)

    b1, s1 = allocate(first, 1)
    b2, s2 = allocate(second, 2)
    check_budget(y, marks, 10)
    mass = rectangle(y, marks)
    # 直接核对每个有序列表中具有两侧整组的内部块。
    inside = 0
    for row in first+second:
        cur, closed = [], []
        for block in row:
            cur.extend(sorted(block))
            if len(cur) >= k:
                closed.append(cur)
                cur = []
        for lft, mid, rgt in zip(closed, closed[1:], closed[2:]):
            t = max(rgt)
            a = min(y[j] for j in lft+mid+rgt)
            for i in mid:
                assert mass(i, t, a, y[i]) >= k
                inside += 1
    return len(paths), b1+b2, s1+s2, inside


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    rng = Random(16371642)
    totals = Counter()
    for bases in [(2, 2, 2, 2), (3, 2, 4), (4, 5, 3), (2, 17, 3), (23,), (2, 3, 2, 2, 3)]:
        for _ in range(4):
            y, digits, demands = digit_table(bases, rng)
            marks = route(bases, y, digits, demands)
            totals.update(exceptions(bases, y, digits, demands, marks, rng))
    assert all(totals[s] > 0 for s in ("近端", "长段", "整位", "切位"))
    print("混合进制表中的例外分类", sorted(totals.items()))
    print("回看限制的端点与间隔、六阶以内全部连续合格段", lookback(rng), runs())
    trees = []
    for mode, n in product(range(3), (37, 93, 180)):
        for _ in range(5):
            y, children, root = tree(n, mode, rng)
            for k in (1, 3, 7, 23):
                trees.append(schedules(y, children, root, k))
    stats = tuple(map(sum, zip(*trees)))
    assert min(stats) > 0
    print("替换树与尺度组合、累计路径数、大块和大组、小块和小组、内部收标标签", len(trees), *stats)
    print("数位运输、查询分段、整段标记、嵌套分配与延迟预算通过。")


if __name__ == "__main__":
    main()
