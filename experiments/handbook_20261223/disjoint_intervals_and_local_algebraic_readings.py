"""第 1585、1589 至 1592 篇的有限核验，采用整数和有理数。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import prod

from projective_anchors_and_colored_matchings import determinant, quotient


def four_columns():
    """固定两个商空间标记，同时改变其余四列，核对绝对读数的共同单位。"""
    count = 0
    for u in (1, 3):
        cols = [tuple(2 ** (12*i*j) for j in range(6)) for i in range(10)]
        if u == 1:
            b, c, run, slots, pivot = 8, 9, range(8), (0, 2, 2, 3), 1
        else:
            b, c, run, slots, pivot = 9, 0, range(1, 9), (1, 2, 4, 4), 2
        d = abs(cols[b][1] - cols[c][1])
        common = d**3 * cols[b][4] * cols[c][5] if u == 1 else d**3 * cols[b][5]
        units = (2, 5, 7, 11, 13, 17)
        factor = Q(common, prod(units[j] for j in slots))
        for ids in combinations(run, 4):
            columns = [
                tuple(Q(a, units[j]*cols[t][j]) for a in quotient(cols[b], cols[c], cols[t]))
                for t, j in zip(ids, slots)
            ]
            value = abs(determinant(columns))
            y = ids[pivot]
            expected = factor * Q(cols[y][u], cols[y][u+1])
            assert expected < 2*value < 3*expected
            count += 1
    return count


def conflicts():
    """穷举含退化区间的三行并集，验证端点约束和有向冲突的权重。"""
    intervals = [(a, b) for a in range(4) for b in range(a, 4)]
    choices = [(i,) for i in intervals]
    choices += [(i, j) for i, j in combinations(intervals, 2) if i[1] < j[0]]
    count = 0
    for rows in combinations(choices, 3):
        ends = {x for row in rows for i in row for x in i}
        def active(t):
            return {j for j, row in enumerate(rows) if any(a <= t <= b for a, b in row)}
        for k in range(-1, 8):
            hits = active(Q(k, 2))
            assert any(hits <= active(x) for x in ends)
        edges = [set() for _ in rows]
        for i, j in combinations(range(3), 2):
            for a, b in product(rows[i], rows[j]):
                if max(a[0], b[0]) > min(a[1], b[1]):
                    continue
                if a[1]-a[0] <= b[1]-b[0]:
                    edges[i].add(j)
                    assert any(b[0] <= x <= b[1] for x in a)
                else:
                    edges[j].add(i)
                    assert any(a[0] <= x <= a[1] for x in b)
        for y in product(range(1, 4), repeat=3):
            if any(sum(y[j] for j in active(x)) > 4 for x in ends):
                continue
            assert all(sum(y[j] for j in ne) <= 8*len(rows[i]) for i, ne in enumerate(edges))
            count += 1
    # 三角形的三行，两两在不同标号处相交。原对偶各给出相等的可行值。
    for s in range(1, 13):
        a = [(0, 1), (1, 2), (2, 0)]
        weights = [Q(s, 2)] * 3
        dual = [Q(1, 2)] * 3
        assert all(weights[i] + weights[j] == s for i, j in a)
        assert all(sum(y for row, y in zip(a, dual) if x in row) == 1 for x in range(3))
        assert sum(weights) == s*sum(dual)
    return count


def steep_levels():
    """保留任意五组后，逐项检查压缩前后两条直线上的包含关系。"""
    count = 0
    for m, a in product((8, 11, 13), (1, 2, 3)):
        e = m**a
        scale = m**(3*a+3)
        t = [0]
        for k in reversed(range(26)):
            t.append(t[-1]+(2*scale)**k)
        for ids in combinations(range(0, 24, 3), 5):
            for j, x in enumerate(ids):
                low, high = t[x+1], t[x+2]
                if j == len(ids)-1:
                    assert high-low >= e
                    continue
                y = ids[j+1]
                step, tail = t[y]-t[x], t[ids[-1]]-t[y]
                assert step >= 100*e*(1+tail)
                assert low-t[x] <= step-e*(1+tail)
                assert step+tail+e <= t[24]-t[x]
                assert high-low >= e*(1+tail)
                count += 1
    return count


def readings():
    """同一投影下的不同抛物线，两支根、重根和恒零原子都纳入检查。"""
    count = 0
    # 支撑为 x = a y² + b y + c，读数为 F(x,y) = l x + m y + n。
    for a, b, c, y in product((-3, -1, 1, 2), range(-2, 3), range(-2, 3), range(-3, 4)):
        x = a*y*y+b*y+c
        for l, m, n in product(range(-2, 3), repeat=3):
            z = l*x+m*y+n
            if not z:
                continue
            w = l*x+n
            # 消去 y 后得到 a(Y-w)² + b m(Y-w) + (c-x)m²。
            coeff = [a*w*w-b*m*w+(c-x)*m*m, b*m-2*a*w, a]
            # 乘上 u 与 u-1 得到两个原子，至少一个不恒零。
            specialized = [[r*v for v in coeff] for r in (x, x-1)]
            assert any(any(row) for row in specialized)
            for row in specialized:
                if not any(row):
                    continue
                terms = [value*z**i for i, value in enumerate(row)]
                assert sum(terms) == 0
                largest, second, _ = sorted(map(abs, terms), reverse=True)
                assert 0 < largest <= 2*second
            count += 1
    return count


if __name__ == "__main__":
    print("四列全部变化时的商行列式共同单位", four_columns())
    print("区间并的端点覆盖与分数对偶", conflicts())
    print("急降五组的双轴区间包含", steep_levels())
    print("多支局部代数读数与恒零原子排除", readings())
