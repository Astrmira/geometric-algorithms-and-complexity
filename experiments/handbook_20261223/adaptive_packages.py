"""分组、非等概率漏检和变边数归一化的有限复算。"""
from collections import Counter
from fractions import Fraction
from itertools import combinations, product
from math import comb, prod


def packages(n):
    """逐点决定弃用、加入旧块或新开一块，圆周交错时剪枝。"""
    def visit(i, blocks):
        if i == n:
            yield blocks
            return
        yield from visit(i+1, blocks)
        for j, block in enumerate(blocks):
            end = block.bit_length()-1
            if any(b >> end and b & ((1 << end)-1) for b in blocks if b != block):
                continue
            yield from visit(i+1, blocks[:j]+(block | (1 << i),)+blocks[j+1:])
        yield from visit(i+1, blocks+(1 << i,))

    return visit(0, ())


def orientation(a, b, c):
    """在抛物线整数点上独立判断两条弦的相对位置。"""
    return (b-a)*(c-a)*(c-b)


def disjoint(a, b, n):
    if a & b:
        return False
    vertices = lambda m: [i for i in range(n) if m >> i & 1]
    for u, v in combinations(vertices(a), 2):
        for x, y in combinations(vertices(b), 2):
            if (orientation(u, v, x)*orientation(u, v, y) < 0
                    and orientation(x, y, u)*orientation(x, y, v) < 0):
                return False
    return True


def check_counts():
    counts = 0
    for n in range(1, 11):
        stat = Counter((sum(m.bit_count() for m in b), len(b)) for b in packages(n))
        assert stat[0, 0] == 1
        for j in range(1, n+1):
            for k in range(1, j+1):
                assert j*stat[j, k] == comb(n, j)*comb(j, k)*comb(j, k-1)
                counts += 1
    for n in range(1, 8):
        found = {b for b in packages(n) if len(b) == 2}
        pairs = ((a, b) for a in range(1, 1 << n) for b in range(1, 1 << n)
                 if (a & -a) < (b & -b) and disjoint(a, b, n))
        assert found == set(pairs)
    print(f"按已选点数和块数核对 {counts} 项 Narayana 数，另核对七点以内全部双块的整数交叉判据。")


def weights(ps):
    return [prod(q if mask >> i & 1 else 1-q for i, q in enumerate(ps))
            for mask in range(1 << len(ps))]


def check_coins():
    ps = tuple(Fraction(i, 6) for i in range(7))
    pr = weights(ps)
    assert sum(pr) == 1
    joint = Counter()
    for i, p in enumerate(pr):
        for j, q in enumerate(pr):
            joint[i | j, i] += p*q
    un = weights([q*(2-q) for q in ps])
    matched = 0
    for union, u in enumerate(un):
        if not u:
            continue
        for r in range(1 << len(ps)):
            if r & ~union:
                assert joint[union, r] == 0
                continue
            probability = prod((1 if r >> i & 1 else 1-q)/(2-q)
                               for i, q in enumerate(ps) if union >> i & 1)
            assert u*probability == joint[union, r]
            matched += 1
    print(f"含零概率和必选点，共核对 {matched} 份双样本条件概率。")


def check_maximum():
    """用区间递推复核先看样本再取最优分组的二次矩。"""
    n = 8
    probs = (1, 3, 2, 4, 2, 5, 3, 4)
    mass = [sum(probs[i] for i in range(n) if m >> i & 1) for m in range(1 << n)]
    options = list(packages(n))
    # 以凸包顶点数和三者的较大值作边数预算，乘公分母后整算。
    coeff = [60//max(1, m.bit_count()-2) for m in range(1 << n)]
    by_left = [[] for _ in range(n)]
    for m in range(1, 1 << n):
        ix = [i for i in range(n) if m >> i & 1]
        by_left[ix[0]].append((m, ix))
    expected = Fraction()
    pr = weights(tuple(Fraction(q, 6) for q in probs))
    for r in range(1 << n):
        value = [coeff[m]*mass[m]**2 if not (r & m) else 0 for m in range(1 << n)]
        brute = max(sum(value[m] for m in family) for family in options)
        dp = [[0]*(n+1) for _ in range(n+1)]
        for a in reversed(range(n)):
            for b in range(a+1, n+1):
                dp[a][b] = dp[a+1][b]
                for m, ix in by_left[a]:
                    if ix[-1] >= b or not value[m]:
                        continue
                    candidate = value[m]+dp[ix[-1]+1][b]
                    for u, v in zip(ix, ix[1:]):
                        candidate += dp[u+1][v]
                    dp[a][b] = max(dp[a][b], candidate)
        assert brute == dp[0][n]
        expected += pr[r]*brute/(60*36)
    assert expected > 0
    print(f"逐样本核对 {len(options)} 种分组和 {1 << n} 份标记，归一化空块平方和最大值的期望为 {expected}。")


def check_deficits():
    tested = 0
    # 质量用六分之一作单位，允许一个区域已有观测，仍发生正偏差。
    data = tuple(product((0, 1, 4, 8, 50, 97, 109), (0, 1, 2)))
    for pieces in product(data, repeat=3):
        x = max(0, sum(z-96*a for z, a in pieces))
        y = [max(0, z-96*a) for z, a in pieces]
        assert x <= sum(y)
        for k in range(2, 5):
            assert x**k <= 3**(k-1)*sum(t**k for t in y)
        tested += 1
    print(f"复核 {tested} 种三块拼接时的漏检偏差及归一化二至四次矩。")


if __name__ == "__main__":
    check_counts()
    check_coins()
    check_maximum()
    check_deficits()
