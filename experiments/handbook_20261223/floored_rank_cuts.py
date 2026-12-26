"""笔记 1671–1674 的有限复算。比较只用整数与分数。"""

from bisect import bisect_left, bisect_right
from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from random import Random


def floored_counts(rng, stats):
    """以二的幂作阈值，枚举树的首个出界节点和相邻分支。"""
    for j in (1, 2, 3):
        r = 16**j
        n = r*7+3
        minimum = 1 << j
        for trial in range(24):
            # 两个坐标共享一棵树，但两组标号可有不同的质量。
            k = 1 << (4+2*j)
            a, b = [0]*k, [0]*k
            for tree in (a, b):
                if trial < 5:
                    for p in range(k):
                        tree[p] = n//k + (p < n % k)
                else:
                    for p in range(n//7):
                        tree[rng.randrange(k)] += 1
                    for _ in range(2*j+1):
                        tree[rng.randrange(k)] += n//(4*j+2)
                    tree[rng.randrange(k)] += n-sum(tree)
                assert sum(tree) == n
            prefix = []
            for tree in (a, b):
                s = [0]
                for x in tree:
                    s.append(s[-1]+x)
                prefix.append(s)

            def ranks(t, l, h):
                return prefix[t][l], prefix[t][h]

            def mass(t, l, h):
                lo, hi = ranks(t, l, h)
                return (hi-lo)*r

            def regular(l, h):
                return min(mass(t, l, h) for t in (0, 1)) >= n*minimum

            part = [(0, k)]
            while part:
                l, h = part.pop()
                if l+1 == h:
                    continue
                mid = (l+h)//2
                for x, y, z, u in ((l, mid, mid, h), (mid, h, l, mid)):
                    if regular(x, y):
                        part.append((x, y))
                        continue
                    for t in (0, 1):
                        if mass(t, x, y) >= n*minimum:
                            continue
                        lo, hi = ranks(t, x, y)
                        blocks = 0 if hi == lo else (hi-1)*r//n-lo*r//n+1
                        assert blocks <= 2+2*minimum
                        stats["首个出界格的秩块计数"] += 1
                        if mass(t, x, y) >= n:
                            continue
                        assert blocks <= 4
                        assert mass(t, l, h) >= n*minimum
                        if not regular(z, u):
                            continue
                        # 另一维下截比至多 2 的严格子情形。
                        child = mass(1-t, x, y)
                        parent = mass(1-t, l, h)
                        if parent < 2*max(n, child):
                            assert child > n and 2*mass(1-t, z, u) < parent
                            stats["稀薄子格迫使兄弟失重"] += 1
                        elif child < n:
                            assert parent >= n*minimum
                            stats["双侧穿过下截阈值"] += 1


def windows(rng, stats):
    """平移树的内外包络，截距坐标允许任意二进尺度。"""
    for _ in range(160):
        r = rng.randrange(2, 32)
        n = rng.randrange(32, 80)
        s = sorted(rng.randrange(-1000, 1001) for _ in range(n))
        b = sorted(rng.randrange(-1000, 1001) for _ in range(n))
        t = rng.randint(-12, 12)
        x = F(2)**t*F(rng.randrange(64, 128), 64)
        y = F(rng.randrange(-100, 101), 7)
        i = rng.randrange(n)
        for j in range(-4, 15):
            length = F(2)**j
            shift = length*F(rng.randrange(1, 1024, 2), 1024)
            z, w = s[i], (y-b[i])/x

            def left(u, width):
                return shift+width*((u-shift)//width)

            dist = min(min(u-left(u, length), left(u, length)+length-u) for u in (z, w))
            if dist == 0:
                continue
            a = 1
            while dist < length/2**(a+1):
                a += 1
            assert length/2**(a+1) <= dist <= length/2**a
            for vals, center, root, exponent, v in (
                (s, z, z, j, a+1), (b, w, b[i], j+t+1, a+2)
            ):
                lo = root-F(2)**(exponent-v-1)
                hi = root+F(2)**(exponent-v-1)
                olo = root-F(2)**(exponent+2)
                ohi = root+F(2)**(exponent+2)

                def count(low, high):
                    return max(n, r*(bisect_right(vals, high)-bisect_left(vals, low)))

                def cell(width):
                    low = left(center, width)
                    high = low+width
                    if vals is b:
                        return y-x*high, y-x*low
                    return low, high

                cl, ch = cell(length)
                pl, ph = cell(2*length)
                assert olo <= pl <= cl <= lo <= root <= hi <= ch <= ph <= ohi
                assert count(pl, ph)*count(lo, hi) <= count(olo, ohi)*count(cl, ch)
                stats["下截质量的双坐标格比较"] += 1


def trees(rng, stats):
    """枚举权重足够的全部选择，检查最高标记覆盖两个不同竖条。"""
    for _ in range(180):
        n = rng.randrange(6, 12)
        colors = [rng.randrange(6) for _ in range(n)]
        leaves = [{i} for i in range(n)]
        kids = [()] * n
        rest = list(range(n))
        while len(rest) > 1:
            a, b = rng.sample(rest, 2)
            rest.remove(a)
            rest.remove(b)
            rest.append(len(kids))
            leaves.append(leaves[a] | leaves[b])
            kids.append((a, b))
        residual, seen, marks = [], [], set()
        primary = 0
        for i, children in enumerate(kids):
            r = sum(residual[t] for t in children) if children else 1
            if r >= 2:
                marks.add(i)
                primary += 1
                r = 0
            if children and all(seen[t] for t in children):
                marks.add(i)
            residual.append(r)
            seen.append(i in marks or any(seen[t] for t in children))
            below = [t for t in marks if leaves[t] <= leaves[i]]
            if len(leaves[i]) < 4:
                continue
            top = max(below, key=lambda t: len(leaves[t]))
            assert all(leaves[t] <= leaves[top] for t in below)
            assert len(leaves[i]-leaves[top]) < 2
            for chosen in combinations(leaves[i], 4):
                if len({colors[p] for p in chosen}) != 4:
                    continue
                assert len(set(chosen) & leaves[top]) >= 2
                stats["最高标记分开所取记录"] += 1
        assert len(marks) <= 2*primary <= n
        stats["原标记和分叉的总成本"] += 1


def costs(stats):
    """分别核对各档费用，独立从两侧规模算出平衡切分的组数。"""
    for j, k in product(range(1, 45), range(1, 24)):
        # B 取二百五十六的幂，使四分之一次幂与八分之一次幂均可精确表示。
        b = 256**j
        q = 2**j
        assert q**8 == b
        r = b**32
        first = F(q**6, b**24)
        assert first*b**6*q**138 == 1
        second = F(q**3, b**12)
        combined = F(q**3, b**9)
        assert combined**4 == q**3*second**3
        assert combined*b**6*q**21 == 1
        strip = F(b**6, b**5*b**2)
        assert strip == F(1, b)
        assert r == (b**4)**8
        stats["横距档成本和递归指数"] += 1
        m = 3**j
        budget = k
        d = budget*m*m
        w = budget**2*m**3
        labels = d*m
        rows = w
        incidence = w*m
        assert w*w == d**3*budget
        assert incidence**3 == (rows*labels)**2
        assert labels//budget == rows//budget**2 == m**3
        assert incidence//budget**2 == m**4
        assert budget*labels*m == incidence
        stats["切分前后两侧与旗数"] += 1


def main():
    stats = Counter()
    rng = Random(16711674)
    floored_counts(rng, stats)
    windows(rng, stats)
    trees(rng, stats)
    costs(stats)
    assert len(stats) == 8 and min(stats.values()) > 0, stats
    for label, count in stats.items():
        print(f"{label}通过 {count} 项")


if __name__ == "__main__":
    main()
