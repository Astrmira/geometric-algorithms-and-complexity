"""用稀疏整系数多项式复核三列插值，检验覆盖的相交引理。"""

from collections import defaultdict
from itertools import combinations, permutations, product
from math import prod


class Poly:
    """变量最终代入 1/2，指数可远大于普通整数的可展开位数。"""

    def __init__(self, x=0):
        if isinstance(x, Poly):
            self.a = x.a
        elif isinstance(x, dict):
            self.a = {i: c for i, c in x.items() if c}
        else:
            self.a = {0: x} if x else {}

    def __add__(self, other):
        acc = defaultdict(int, self.a)
        for i, c in Poly(other).a.items():
            acc[i] += c
        return Poly(acc)

    __radd__ = __add__

    def __neg__(self):
        return Poly({i: -c for i, c in self.a.items()})

    def __sub__(self, other):
        return self + (-Poly(other))

    def __mul__(self, other):
        acc = defaultdict(int)
        for i, c in self.a.items():
            for j, d in Poly(other).a.items():
                acc[i+j] += c*d
        return Poly(acc)

    __rmul__ = __mul__

    def __eq__(self, other):
        return self.a == Poly(other).a

    def lead(self):
        """精确检查代入后所有余项绝对值之和小于 2 的负 16 次方倍主项。"""
        i = min(self.a)
        rest = [j for j in self.a if j > i]
        if rest:
            total = sum(abs(self.a[j]) for j in rest)
            assert min(rest) - i > total.bit_length() + 16
        return i, abs(self.a[i])


def power(d):
    return Poly({d: 1})


def det(cols):
    n = len(cols)
    total = Poly()
    for p in permutations(range(n)):
        inv = sum(p[a] > p[b] for a, b in combinations(range(n), 2))
        total += (-1)**inv * prod(cols[t][p[t]] for t in range(n))
    return total


def dot(f, x):
    return sum(a*b for a, b in zip(f, x))


def check_table(q, pivot, m, exponent):
    groups = (q+2)//3
    capacity = q * m**(groups-1)
    E = capacity**exponent
    B = 10**4 * m * E
    heights = [B**(q-j) for j in range(q)]
    D = 4 * heights[0]
    L = 10 * (q+1) * D
    group = [j//3 for j in range(q)]

    def level(t, digit):
        return L - heights[t] + digit*(heights[t]//(4*m))

    p = []
    for t in range(1, q+1):
        a = power(D*t)
        p.append([a, Poly(1), Poly(t)] if pivot == 2 else [Poly(1), a, t*a])

    # 各块单独求解，补点用零值。先共用一个行列式乘积分母。
    denominators = []
    numerators = {}
    for r in range(groups):
        active = [i for i in range(q) if group[i] == r]
        slots = (active + [i for i in range(q) if group[i] != r])[:3]
        system = [[p[i][a] for i in slots] for a in range(3)]
        den = det(system)
        den.lead()
        denominators.append(den)
        for s in range(m):
            vals = [power(level(t, s)) if t in active else Poly() for t in slots]
            coeff = [det(system[:a] + [vals] + system[a+1:]) for a in range(3)]
            for i, y in zip(slots, vals):
                assert dot(coeff, p[i]) == den*y
            numerators[r, s] = coeff
    common = prod(denominators)
    for r in range(groups):
        other = prod(denominators[:r]+denominators[r+1:])
        for s in range(m):
            numerators[r, s] = [v * other for v in numerators[r, s]]
    exp_den, _ = common.lead()
    labels = {}
    all_rows = set()
    intervals = defaultdict(list)
    tests = 0
    colors = defaultdict(set)
    for word in product(range(m), repeat=groups):
        coeffs = [numerators[r, s] for r, s in enumerate(word)]
        H = [sum(row[a] for row in coeffs) for a in range(3)]
        for num in H:
            l1 = sum(abs(z) for z in num.a.values())
            assert not num.a or min(num.a) - exp_den > l1.bit_length()+4
        # 上行给出 |H_a|<1/4，故变换后每个系数平移都在 [-1,1] 内。
        g = [z+common for z in H] + [-common]
        levels = [level(t, word[group[t]]) for t in range(q)]
        row = []
        reduced = []
        for t, r in enumerate(group):
            key = (t, word[:r]+word[r+1:])
            y = sum(dot(c, p[t]) for j, c in enumerate(coeffs) if j != r)
            v = p[t] + [y+sum(p[t])*common]
            assert labels.setdefault(key, v) == v
            row.append(key)
            # 公共分母只在末坐标和整行泛函出现，将两份分母均清去。
            actual = dot(g[:3], v[:3])*common + g[-1]*v[-1]
            assert actual == common*common*power(levels[t])
            assert 1 in p[t] and 2*levels[t] > E+2
            reduced.append(p[t] + [-power(levels[t])])
            tail = levels[-1]-levels[t+1] if t+1 < q else 0
            level_interval = (levels[t]-E-1, levels[t]+E*(1+tail)+1)
            step_interval = None
            if t+1 < q:
                step = levels[t+1]-levels[t]
                assert step >= 100*E*(1+tail)
                step_interval = (step-E*(1+tail), step+tail+E)
            intervals[key].append((level_interval, step_interval))
        all_rows.add(tuple(row))
        for slots in combinations(range(q), 4):
            i, j, k, l = slots
            # 末行经过消元后为精确残差的相反数，独立展开全部二十四项。
            value = det([reduced[t] for t in slots])
            offset = D*(i+1) if pivot == 2 else D*(i+j+2)
            leading_exp, leading_abs = (value * power(-offset)).lead()
            pos = slots[pivot-1]
            assert leading_exp == levels[pos]
            assert leading_abs == (l-k if pivot == 2 else j-i)
            assert 100*(leading_abs.bit_length()+1) <= E
            colors[slots].add(levels[pos] * 3 // E)
            tests += 1
    assert len(all_rows) == m**groups
    assert len(labels) == capacity
    for data in intervals.values():
        assert len(data) == m
        for col in zip(*data):
            spans = sorted(x for x in col if x is not None)
            assert all(a[1] < b[0] for a, b in zip(spans, spans[1:]))
    assert all(len(c) == m for c in colors.values())
    return tests, len(labels), len(all_rows)


def covers():
    """遍历所有最小覆盖选择。若最小覆盖已相交，增大覆盖后仍然相交。"""
    checked = 0
    for h in range(2, 6):
        q = 2*h-1
        for j in range(1, h+1):
            pivots = list(range(j, q-h+j+1))
            options = []
            for r in pivots:
                left, right = range(1, r), range(r+1, q+1)
                a, b = j-1, h-j
                choices = []
                if a:
                    choices.extend(combinations(left, len(left)-a+1))
                if b:
                    choices.extend(combinations(right, len(right)-b+1))
                tests = [set(u+v) for u, v in product(combinations(left, a), combinations(right, b))]
                assert all(all(set(c) & t for t in tests) for c in choices)
                options.append(list(map(set, choices)))
            for choice in product(*options):
                sets = dict(zip(pivots, choice))
                assert any(s in sets[r] and sets[r] & sets[s] for r, s in permutations(pivots, 2))
                checked += 1
    # 长度六、枢轴二，三个可读位置有无相交矛盾的选择。
    sets = {2: {1}, 3: {5, 6}, 4: {5}}
    assert not any(s in sets[r] and sets[r] & sets[s] for r, s in permutations(sets, 2))
    return checked


def main():
    if not __debug__:
        raise RuntimeError("请保留断言。")
    total = 0
    for q, m in [(5, 3), (6, 4), (7, 2), (8, 2), (9, 2)]:
        for j in (2, 3):
            tests, size, rows = check_table(q, j, m, 3)
            total += tests
            print("长度", q, "枢轴", j, "标号数", size, "行数", rows, "全部四列测试", tests)
    print("求解插值、共享标号、区间分离与全部四列子式通过", total)
    print("长度为二倍测试位置数减一时的覆盖选择核验", covers())


if __name__ == "__main__":
    main()
