"""核对笔记 1226–1232 的面偶、标记、重新合并与两种放大。仅作有限精确核验。"""
from collections import defaultdict
from fractions import Fraction
from functools import lru_cache
from itertools import combinations
from math import prod


def subsets(items):
    items = sorted(items)
    for k in range(len(items) + 1):
        for part in combinations(items, k):
            yield frozenset(part)


def arrangement(d, n):
    # 用首一多项式的取值作超平面方程。紧墙直接给出全部根，故符号为整数乘积。
    frame = tuple(range(0, 2*n*(d+1), 2*n))
    labels = tuple(2*i+1+2*n*(i % d) for i in range(n))
    walls = frozenset(frame)
    signs = {i: prod(i-j for j in frame if i != j) for i in frame}
    table = {}
    for roots in combinations(frame + labels, d):
        values = {i: prod(i-j for j in roots) for i in frame + labels}
        if all(signs[i]*values[i] >= 0 for i in frame):
            table[frozenset(roots)] = values

    @lru_cache(None)
    def cells(sample):
        out = defaultdict(set)
        for v, values in table.items():
            if not v <= walls | sample:
                continue
            high = frozenset(i for i in sample if values[i] > 0)
            for plus in subsets(v & sample):
                out[high | plus].add(v)
        assert all(len(vs) >= d+1 for vs in out.values())
        return {k: frozenset(vs) for k, vs in out.items()}

    assert len(cells(frozenset())) == 1
    assert all(len(cells(frozenset([i]))) == 2 for i in labels)
    return walls, frozenset(labels), cells


def check_pairs(d, n):
    walls, labels, cells = arrangement(d, n)
    a, b = d//2, (d+1)//2
    samples = tuple(subsets(labels))
    selections = (walls, frozenset([min(walls)]), labels,
                  frozenset(sorted(labels)[::2]), frozenset([min(labels)]))

    @lru_cache(None)
    def faces(vs, k):
        return frozenset(frozenset(t) for v in vs for t in combinations(v, k))

    counts = [0, 0, 0, 0]
    for mark in selections:
        coeff = d-1 if mark <= walls else d

        @lru_cache(None)
        def pair(vs):
            left = faces(vs, a)
            right = frozenset(f for f in faces(vs, b) if f & mark)
            assert len(vs) <= 2*len(left)
            assert sum(bool(v & mark) for v in vs) <= 2*len(right)
            return left, right

        mass = {s: sum(prod(map(len, pair(vs))) for vs in cells(s).values()) for s in samples}
        extra_all = {}
        for s in samples:
            fixed_charge = extra = 0
            for i in s:
                for signs, vertices in cells(s-{i}).items():
                    old = pair(vertices)
                    children = [cells(s).get(key, frozenset()) for key in (signs, signs | {i})]
                    sides = [pair(child) for child in children]
                    common = children[0] & children[1]
                    trace = frozenset(v-{i} for v in common)
                    kept = [[{f for f in sub if i not in f} for sub in side] for side in sides]
                    for k in (0, 1):
                        x, y = kept[0][k], kept[1][k]
                        assert x | y <= old[k]
                        assert x & y == pair(trace)[k]
                    dupl = prod(map(len, pair(trace)))
                    assert dupl <= 4**d*len(trace)*sum(bool(v & mark) for v in trace)
                    extra += dupl
                    new_count = sum(prod(map(len, p)) for p in sides)
                    kept_count = sum(prod(map(len, p)) for p in kept)
                    fixed_charge += new_count-kept_count
                    assert kept_count <= prod(map(len, old))+dupl
                    counts[0] += 1
                    counts[1] += dupl
            assert fixed_charge <= coeff*mass[s]
            assert sum(mass[s]-mass[s-{i}] for i in s) <= fixed_charge+extra
            extra_all[s] = extra
            counts[2] += 1
        for z in (Fraction(1, 5), Fraction(1, 2), Fraction(5, 6)):
            deriv = loss = y = extra = 0
            for s in samples:
                p = z**len(s)*(1-z)**(n-len(s))
                deriv += p*(len(s)-(n-len(s))*z/(1-z))*mass[s]
                loss += p*sum(mass[s]-mass[s-{i}] for i in s)
                y += p*mass[s]
                extra += p*extra_all[s]
            assert deriv == loss and deriv <= coeff*y+extra
            counts[3] += 1
        pair.cache_clear()
    print(f"维数 {d}，分裂 {counts[0]}，重复面偶 {counts[1]}，样本账 {counts[2]}，精确微分 {counts[3]}。")


def reassemble():
    # 在同一旧单形内比较两批符号。按初批格分别筛选，去掉筛选后再计算共用补抽的费用。
    d, n = 4, 5
    walls, labels, cells = arrangement(d, n)
    full = labels-{max(labels)}
    samples = tuple(subsets(labels))
    restored = checked = choices = 0
    for first in subsets(full):
        pieces = tuple(cells(first))
        raw = {i: 0 for i in pieces}
        chosen = {i: 0 for i in pieces}
        denominator = {i: 0 for i in pieces}
        total = 0
        for second in samples:
            union = first | (second & full)
            direct = cells(union)
            projected = defaultdict(int)
            for signs, vs in direct.items():
                old = signs & first
                assert old in raw
                # 取不齐次的非负费用，区分不同片、大小和框壁接触。
                cost = len(vs)**2+sum(bool(v & walls) for v in vs)
                projected[old] += cost
                total += cost
                restored += 1
            assert set(projected) == set(pieces)
            for j, old in enumerate(pieces):
                raw[old] += projected[old]
                # 使各块的成功事件不同，同时保留虚拟指示造成例外窗的情形。
                if sorted(labels)[j % n] in second or len(second) < 2:
                    denominator[old] += 1
                    if not second-full:
                        chosen[old] += projected[old]
            choices += 1
        assert sum(raw.values()) == total
        assert min(denominator.values())*2 >= len(samples)
        assert sum(Fraction(chosen[i], denominator[i]) for i in pieces) <= Fraction(2*total, len(samples))
        checked += len(pieces)
    print(f"重新组成旧格，样本对 {choices}，初批片 {checked}，末室归属 {restored}。")


def powers():
    checked = 0
    for d in range(3, 301):
        beta = Fraction(1, 1000*d**3)
        delta = Fraction(1, 4*d**2)
        assert max(-1+4*d*d*beta, -beta, -Fraction(1, 2)+5*d*d*beta) < -beta/2
        assert max(-delta, -1+d*d*delta) < -delta/2
        assert d+1+d+d*(d+3)+(d-1)*(d+1) <= 5*d*d
        checked += 1
    # 选有理数矩阵，逐次乘法与一次求和对照。第二行的旧格系数必须为零。
    products = 0
    for a in (Fraction(1, 4), Fraction(1, 8), Fraction(1, 32)):
        for ell in (Fraction(1), Fraction(9, 8), Fraction(11, 8)):
            for cost in (1, 125, 11781):
                start, leak = Fraction(1024), Fraction(1, 2**30)
                f, y = start, leak
                for k in range(1, 25):
                    f, y = a*f+cost*y, ell*y
                    upper = start*a**k+cost*leak*(ell**k-a**k)/(ell-a)
                    assert upper == f and y == ell**k*leak
                    assert f <= start*a**k+cost*leak*ell**k/(ell-a)
                    if k == 12:
                        assert f < Fraction(1, 2)
                    products += 1
    print(f"维数指数 {checked} 组，上三角矩阵逐步复核 {products} 组。")


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    for d in range(2, 9):
        check_pairs(d, 4 if d <= 6 else 3)
    reassemble()
    powers()
    print("通过。有限核验只查局部恒等式和账目，不替代任意维数的证明。")


if __name__ == "__main__":
    main()
