"""用整数位集核对区间见证、最大不交支持、前层配对与嵌套区间保证。"""

from fractions import Fraction
from functools import lru_cache
from itertools import combinations, product
from random import Random


def masks(n, s):
    return [sum(1 << i for i in t) for t in combinations(range(n), s)]


def check(n, s, values, depth):
    full = (1 << n)-1
    allowed = sorted(set(values.values()))
    intervals = [(lo, hi) for lo in allowed for hi in allowed if lo <= hi]
    small, large = masks(n, s), masks(n, 2*s)

    def ranges(items):
        for a, b in combinations(items, 2):
            if a & b:
                continue
            colors = [val for (i, j), val in values.items()
                      if ((1 << i) & a and (1 << j) & b)
                      or ((1 << j) & a and (1 << i) & b)]
            assert len(colors) == a.bit_count()*b.bit_count()
            yield a, b, min(colors), max(colors)

    small_products, large_products = list(ranges(small)), list(ranges(large))

    @lru_cache(None)
    def packing(lo, hi):
        support = set(a | b for a, b, x, y in small_products if lo <= x and y <= hi)

        @lru_cache(None)
        def best(remain):
            if not remain:
                return ()
            bit = remain & -remain
            ans = best(remain ^ bit)
            for u in support:
                if (u & bit) and (u & remain) == u:
                    alt = (u,)+best(remain ^ u)
                    if len(alt) > len(ans):
                        ans = alt
            return ans

        p = best(full)
        assert sum(w.bit_count() for w in p) == sum(p).bit_count()
        return len(p), sum(p)

    def threshold(j):
        num = 1
        bound = Fraction(n, s)**(depth-j)
        while num**depth < bound:
            num += 1
        return num

    selected, entered, charged = set(), {}, {}
    verified_gaps = 0
    for level in range(1, depth+1):
        old = selected.copy()
        cut = threshold(level)
        left = 0
        for pos, v in enumerate(allowed):
            if packing(allowed[left], v)[0] >= cut:
                selected.add(v)
                left = pos+1
        for b in selected-old:
            gap = [v for v in allowed if not any(
                min(v, b) <= u <= max(v, b) for u in old)]
            entered[b] = level
            charged[b] = full if level == 1 else packing(gap[0], gap[-1])[1]
            assert charged[b].bit_count() <= 2*s*threshold(level-1)
        for lo, hi in intervals:
            if any(lo <= u <= hi for u in selected):
                continue
            number, union = packing(lo, hi)
            assert number < cut
            for a, b, first, last in large_products:
                if lo <= first and last <= hi:
                    assert max((a & union).bit_count(), (b & union).bit_count()) >= s
            verified_gaps += 1

    previous = 0
    nonconstant = 0
    # 任意相邻嵌套区间首次命中层相同，检查每个最早选值与外层所有可用积。
    for a, b, x, y in large_products:
        nonconstant += int(x != y)
        for lo, hi in intervals:
            if lo > x or hi < y:
                continue
            first = min(entered[v] for v in selected if lo <= v <= hi)
            for v in selected:
                if lo <= v <= hi and entered[v] == first:
                    assert max((charged[v] & a).bit_count(), (charged[v] & b).bit_count()) >= s
                    previous += 1
    return verified_gaps, previous, nonconstant


if __name__ == "__main__":
    rng = Random(1488)
    totals = [0, 0, 0]
    tables = 0

    def run(n, s, values, depth):
        global tables
        result = check(n, s, values, depth)
        for j, q in enumerate(result):
            totals[j] += q
        tables += 1

    for colors in product(range(3), repeat=6):
        run(4, 1, dict(zip(combinations(range(4), 2), colors)), 3)
    for n, s, loops in [(6, 1, 26), (8, 2, 48), (10, 2, 9)]:
        for j in range(loops):
            values = {(a, b): rng.randrange(1+min(n, j+1)) for a, b in combinations(range(n), 2)}
            run(n, s, values, 2+j % 5)
    print("区间取值表、空档、不交支持覆盖的配对、非单色积", tables, *totals)
