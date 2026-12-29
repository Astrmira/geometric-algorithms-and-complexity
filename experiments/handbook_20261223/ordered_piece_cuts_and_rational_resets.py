"""穷举短序列的分界与各层细分，精确检查分式线性递推和状态重置。"""

from fractions import Fraction as Q
from itertools import product
from random import Random


def run_intervals(mask, n):
    """第 i 位表示在第 i 项以后另起一段。"""
    first = 0
    for i in range(n):
        if i == n - 1 or mask >> i & 1:
            yield first, i + 1
            first = i + 1


def check_boundaries(n=6):
    cases = 0
    scale = 1 << (n - 1)
    equal = 0
    multiplicity = [0] * scale
    for first, second in product(range(scale), repeat=2):
        combined = first | second
        multiplicity[combined] += 1
        assert combined.bit_count() <= first.bit_count() + second.bit_count()
    assert sum(multiplicity) == scale**2
    for combined, pieces in product(range(scale), repeat=2):
        copies = list(run_intervals(combined, n))
        groups = list(run_intervals(pieces, n))
        assert len(copies) == combined.bit_count() + 1
        labels = [j for j, (a, b) in enumerate(groups) for _ in range(a, b)]
        for keep in range(1 << n):
            marked = 0
            cost = 0
            limit = 0
            for a, b in copies:
                seq = [labels[i] for i in range(a, b) if keep >> i & 1]
                limit = max(limit, len(seq))
                if len(set(seq)) > 1:
                    marked += 1
                    cost += len(seq)
            assert marked <= pieces.bit_count()
            assert cost <= limit * pieces.bit_count()
            equal += int(marked == pieces.bit_count() > 0)*multiplicity[combined]
            cases += multiplicity[combined]
    assert equal
    return cases, equal


def check_scales():
    x = Q(27, 10) * Q(4, 5)
    first = x/2 + Q(3, 2)
    second = first/2 + Q(3, 2)
    assert x > 2 and second > Q(27, 10)
    beta = Q(1, 20)
    assert 1+2*beta <= (2+beta)*Q(2, 3)-Q(1, 5)
    cases = 0
    for i in range(1, 31):
        scale = Q(i, 30)
        for j in range(1, 30):
            small = scale * Q(j, 30)
            epsilon = (scale-small) / (3*small)
            assert 4 - scale + small*(1+epsilon) < 4
            cases += 1
    return cases, x, second


def check_matrix():
    """直接递推、分母同时清除、子段起点重置三条路线必须一致。"""
    rng = Random(2053)
    checked = 0
    for _ in range(32):
        state = (Q(rng.randint(1, 5), 7), Q(1))
        common = Q(rng.randint(1, 7), 5)
        matrices = []
        values = [state[0]]
        for j in range(32):
            n = rng.randint(1, 12)
            c = rng.randint(1, 10)
            d = rng.randint(1, 8)
            a, b = n*common/d, Q(c, d)
            matrix = (a, b, common, Q(n, c))
            if j % 9 == 0:
                matrix = (common, common/2, Q(1), Q(1, 2))
            u, v, w, x = matrix
            values.append((u*values[-1]+v)/(w*values[-1]+x))
            scale = u.denominator*v.denominator*w.denominator*x.denominator
            z = tuple(t*scale for t in matrix)
            assert all(t.denominator == 1 for t in z)
            matrices.append(tuple(map(int, z)))
        for width in (1, 2, 5, 9, 32):
            for start in range(0, len(matrices), width):
                u, v = values[start].numerator, values[start].denominator
                for j in range(start, min(start+width, len(matrices))):
                    a, b, c, d = matrices[j]
                    u, v = a*u+b*v, c*u+d*v
                    assert v and Q(u, v) == values[j+1]
                    checked += 1
    return checked


def check_gaps():
    cases = 0
    for gaps in product((Q(1), Q(3, 2), Q(7, 3)), repeat=6):
        data = [Q(-1)]
        for step in gaps:
            data.append(data[-1] + step)
        for breaks in range(1 << (len(gaps)-1)):
            intervals = list(run_intervals(breaks << 1, len(data)))
            assert len(intervals) == 1 + breaks.bit_count()
            for a, b in intervals:
                if b-a < 2:
                    continue
                t, gap = data[a], data[a+1]-data[a]
                for j in range(a, b-1):
                    assert t == data[j] and gap == gaps[j]
                    t += gap
                    if j+2 < b:
                        assert not (breaks >> j & 1)
                        gap *= gaps[j+1] / gaps[j]
                assert t == data[b-1]
            cases += 1
    return cases


if __name__ == "__main__":
    print("分段、两层切分及删点组合与非零取等次数", *check_boundaries())
    print("切分参数组数、父块起始幂次与两轮后幂次", *check_scales())
    print("分式线性递推的精确重置读数", check_matrix(), "项")
    print("相邻间距比随断点重置的检查", check_gaps(), "组")
