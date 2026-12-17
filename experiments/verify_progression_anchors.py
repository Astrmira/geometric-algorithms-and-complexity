"""精确复算笔记 295–298 的速度档、整数模型、闭路和模素数锚点和线性形式取整。"""

from collections import Counter
from fractions import Fraction as F
from itertools import product
from math import lcm


def dot(x, y):
    return sum(a * b for a, b in zip(x, y, strict=True))


def digit_map(steps):
    """贪心构造互异子集和，记录每一步向量的三值表示。"""
    sums = {0}
    basis = []
    for v in steps:
        shifted = {z + v for z in sums}
        if not sums.intersection(shifted):
            sums.update(shifted)
            basis.append(v)
    assert len(sums) == 2 ** len(basis)
    table = {dot(c, basis): c for c in product((-1, 0, 1), repeat=len(basis))}
    return basis, {v: table[v] for v in steps}


def nullspace(rows, size):
    """消元后逐个给自由变量赋值，再将每个基向量化为整向量。"""
    echelon = {}
    for row in rows:
        r = list(map(F, row))
        for j, b in echelon.items():
            if r[j]:
                r = [x - r[j] * y for x, y in zip(r, b, strict=True)]
        pivot = next((j for j, value in enumerate(r) if value), None)
        if pivot is None:
            continue
        echelon[pivot] = [x / r[pivot] for x in r]
    basis = []
    for i in range(size):
        if i in echelon:
            continue
        w = [F(j == i) for j in range(size)]
        for j, row in reversed(list(echelon.items())):
            w[j] = -dot(w, row)
        den = lcm(*(x.denominator for x in w))
        basis.append(tuple(int(x * den) for x in w))
    assert len(basis) + len(echelon) == size
    return basis


def short_model(steps, budget, totals):
    base, table = digit_map(steps)
    k = len(base)
    jumps = set(table.values())
    jumps.update(tuple(-a for a in c) for c in table.values())
    ball = frontier = {(0,) * k}
    for _ in range(budget):
        frontier = {
            tuple(a + b for a, b in zip(x, y, strict=True))
            for x in frontier for y in jumps
        } - ball
        ball = ball | frontier
    zero = {z for z in ball if dot(z, base) == 0}
    assert len(zero) > 1
    kernel = nullspace(sorted(zero), k)
    assert all(dot(z, w) == 0 for z in zero for w in kernel)
    # 这里按有限盒枚举一个不会引入额外零关系的整数选择。
    for coefficients in product(range(1, len(ball) + 2), repeat=len(kernel)):
        w = tuple(dot(row, coefficients) for row in zip(*kernel, strict=True))
        if all(dot(z, w) for z in ball - zero):
            break
    else:
        raise AssertionError("没有找到分离整数向量")
    assert {z for z in ball if not dot(z, w)} == zero
    totals["短关系向量"] += len(ball)
    totals["非平凡零关系向量"] += len(zero) - 1
    return {v: dot(c, w) for v, c in table.items()}


def label_graph(points, inc, totals):
    """分支内沿树路径累加，随后重新检查全部树边与非树边。"""
    neighbors = {x: set() for x in points}
    for x in points:
        for v, d in inc.items():
            if x + v in points:
                neighbors[x].add((x + v, d))
                neighbors[x + v].add((x, -d))
    values = {}
    offset = 0
    for root in sorted(points):
        if root in values:
            continue
        comp = {root: 0}
        stack = [root]
        while stack:
            x = stack.pop()
            for y, d in neighbors[x]:
                if y in comp:
                    assert comp[y] == comp[x] + d
                else:
                    comp[y] = comp[x] + d
                    stack.append(y)
        shift = offset - min(comp.values())
        values.update({x: a + shift for x, a in comp.items()})
        offset = max(values.values()) + 1
        totals["连通分支"] += 1
    assert len(set(values.values())) == len(points)
    for x in points:
        for y, d in neighbors[x]:
            assert values[y] - values[x] == d
            totals["有向路径约束"] += 1
    return values


def verify_models(totals):
    for scale in (F(1), F(1, 11), F(-7, 10 ** 181 + 9)):
        pts = {scale * (j * 1000 + x) for x in range(7) for j in range(2)}
        steps = [scale * d for d in (1, 3, 5, -1, 2, -3)]
        inc = short_model(steps, 2 * len(pts), totals)
        assert max(map(abs, inc.values())) <= 5
        label_graph(pts, inc, totals)
    # 加入真正的独立基方向，短关系范围中大位数不能直接照抄。
    large = 10 ** 125 + 7
    steps = [1, 3, large, 2, -3, large + 1, 1 - large]
    inc = short_model(steps, 7, totals)
    assert max(map(abs, inc.values())) < 1000
    assert inc[large + 1] == inc[large] + inc[1]
    assert inc[1 - large] == inc[1] - inc[large]


def verify_primes(totals):
    """故意放入对一个或两个素数失效的步向量，枚举所有完整短列。"""
    for m, primes in ((13, (5, 7, 11)), (17, (5, 11, 13)), (19, (7, 11, 17))):
        steps = {1, -1, 2, -4, *primes}
        steps |= {-(primes[0] * primes[1]), primes[1] * primes[2]}
        huge = 10 ** 188 + m
        pts = {huge * x + 83 for x in range(1 + m * max(map(abs, steps)))}
        inc = {huge * v: v for v in steps}
        labels = label_graph(pts, inc, totals)
        chosen = set()
        for p in primes:
            counts = Counter(x % p for x in labels.values())
            a = min(range(p), key=lambda j: counts[j])
            chosen.update(x for x in pts if labels[x] % p == a)
        assert len(chosen) <= sum(len(pts) // p for p in primes)
        for v, d in inc.items():
            good = [p for p in primes if d % p]
            assert good
            for x in pts:
                if x + (m - 1) * v not in pts:
                    continue
                line = [x + j * v for j in range(m)]
                assert all(z in pts for z in line)
                assert not chosen.isdisjoint(line)
                for p in good:
                    assert len({labels[z] % p for z in line[:p]}) == p
                totals["完整短列"] += 1
                if len(good) == 1:
                    totals["仅一个素数有效"] += 1


def verify_phases(totals):
    """以 λ/16 为一格，覆盖每个相位区间的端点及内部。"""
    for m in (256, 317, 509):
        period = 2 * m
        for sign, (a, b) in product((-1, 1), product((4, 5, 47, 128), repeat=2)):
            xs = [-329]
            for j in range(m):
                xs.append(xs[-1] + sign * (a if j % 5 else b))
            # 覆盖弧的端点都在整数格。检验整数和半整数足以覆盖全周期。
            positions = sorted({x % period for x in xs})
            gaps = [y - x for x, y in zip(positions, positions[1:])]
            gaps.append(period + positions[0] - positions[-1])
            assert max(gaps) <= 128
            covered = set()
            for x in positions:
                covered.update((2 * x + j) % (2 * period) for j in range(-256, 257))
            assert len(covered) == 2 * period
            totals["相位端点和内部"] += len(covered)


def verify_rounding(totals):
    """格盒跨度任意。检查巨量系数相消后每档的整数增量及负向商。"""
    q = 17
    huge = 1 << 430
    linear = (F(huge, 3), F(-huge, 3) + F(1, 7), F(1, huge))
    bound = (1 + 3 * q) * 2
    for v in product(range(-4, 5), repeat=3):
        value = abs(dot(v, linear))
        if not value:
            assert not any(v)
            continue
        exp = value.numerator.bit_length() - value.denominator.bit_length()
        level = 2 ** exp if exp >= 0 else F(1, 2 ** (-exp))
        if level > value:
            level /= F(2)
        assert level <= value < 2 * level
        levels = (level, level / F(bound // 2))
        for lam in levels:
            coeff = tuple(round((2 * len(v) * q * x) / lam) for x in linear)
            step = dot(coeff, v)
            assert 1 <= abs(step) <= (2 * bound + 1) * len(v) * q
            totals["取整后的非零增量"] += 1
            for p in (5, 7, 11):
                div = 1
                while step % (div * p) == 0:
                    div *= p
                for start in (-huge - 1, -1, 0, huge + 1):
                    classes = {((start + j * step) // div) % p for j in range(p)}
                    assert len(classes) == p
                    totals["整数商的完整剩余类"] += 1
    for stride in (1, -1, 17**20 - 1, 17**20, 17**20 + 19, -(17**20 + 19)):
        digits = []
        x = abs(stride)
        while x:
            x, digit = divmod(x, q)
            digits.append(digit if stride > 0 else -digit)
        assert sum(c * q**i for i, c in enumerate(digits)) == stride
        assert all(abs(c) < q for c in digits)
        totals["有符号数字展开"] += 1


def main():
    totals = Counter()
    verify_models(totals)
    verify_primes(totals)
    verify_phases(totals)
    verify_rounding(totals)
    for label, count in totals.items():
        print(f"{label}通过 {count:,} 项")
    print("笔记 295–298 的有限整数与有理数核验全部通过。")


if __name__ == "__main__":
    main()
