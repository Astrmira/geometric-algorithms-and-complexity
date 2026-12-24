"""复核错位读数、三门槛分支、短表排除与停止格的纯整数关系。"""
from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product


def shift_tables():
    """逐字比较错位时的实际重数、链递推及强制中间选择。"""
    total = peaks = over = 0
    for u in range(1, 4):
        base = 2**(10*(u+1))
        for h in range(1, 6):
            weights = [base**i for i in range(h)]
            words = []
            for word in product(range(2*u), repeat=h):
                a = sum(z*2**v for z, v in zip(weights, word) if v < u)
                b = sum(z*2**(v-u) for z, v in zip(weights, word) if v >= u)
                words.append((a, b))
            for p in range(h+1):
                for numerator, denominator in ((1, 1), (2, 1), (1, 2), (3, 2), (17, 16)):
                    x = base**p*numerator
                    table = Counter(a*x + b*denominator for a, b in words)
                    peak = max(table.values())
                    if p:
                        # 用整数对精确表示黄金分割比的幂。
                        a, b = 1, 0
                        for _ in range(h):
                            a, b = b, a+b
                        assert 2*(peak-a) <= b or (2*(peak-a)-b)**2 <= 5*b*b
                        bound = 1
                        for j in range(p):
                            n = len(range(j, h, p))
                            bound *= (2**(n+1)+(-1)**n)//3
                        assert peak <= bound
                        assert 4**p*bound <= 3**p*2**h
                    else:
                        assert peak <= 2**h
                    total += 1
                    peaks += len(words)
    for den in (19, 32, 100):
        for num in range(den//2, 2*den+1):
            for exps in combinations(range(6), 3):
                c = [den*2**x for x in exps]
                for ids in combinations(range(-1, 6), 3):
                    b = [num*2**x if x >= 0 else 0 for x in reversed(ids)]
                    if all(9*(b[i]-b[i+1]) <= 10*(c[i+1]-c[i]) and
                           9*(c[i+1]-c[i]) <= 10*(b[i]-b[i+1]) for i in (0, 1)):
                        assert 9*b[1] <= 10*c[1] and 9*c[1] <= 10*b[1]
                        over += 1
    return total, peaks, over


def thresholds():
    """对离散概率边缘枚举三项检查，并直接验证允许的联合质量上界。"""
    cases = 0
    for sqrt_den in (4, 8, 12, 16):
        den = 2*sqrt_den**2
        root = den//sqrt_den
        tiny = den//sqrt_den**2

        def bad(a, b):
            return ((a >= root and b >= root) or (den-a <= root and b >= tiny)
                    or (den-b <= root and a >= tiny))

        for p, q in product(range(den+1), repeat=2):
            if not bad(p, q) and not bad(den-p, den-q):
                assert min(p, q) < tiny and min(den-p, den-q) < tiny
            cases += 1
    # 直接枚举非居中极大比。权重允许为零，空支撑项不计。
    projections = 0
    for sides in product(range(3), repeat=5):
        for weights in ((1, 2, 3, 4, 5), (8, 1, 8, 1, 8), (0, 2, 1, 5, 0)):
            parent = sum(weights)
            for chosen in set(sides):
                child = sum(w for w, s in zip(weights, sides) if s == chosen)
                scores = []
                for i, (w, s) in enumerate(zip(weights, sides)):
                    if s != chosen or not w:
                        continue
                    score = max(F(sum(weights[l] for l in range(a, b+1)
                                      if sides[l] != chosen), sum(weights[a:b+1]))
                                for a in range(i+1) for b in range(i, len(sides)))
                    scores.append((score, w))
                for level in (F(1, 8), F(1, 2), F(2, 3), F(9, 10)):
                    mass = sum(w for s, w in scores if s >= level)
                    assert level*mass <= 2*(1-level)*(parent-child)
                    projections += 1
    return cases, projections


def chains():
    """逐项核对分支链求和及短格不能同时接触两只小球的不等式。"""
    for k in range(128):
        exact = sum(2**b*(1+k-b) for b in range(k+1))
        assert exact == 2**(k+2)-k-3
    tests = 0
    for d in range(128, 256):
        for x in range(128, 256):
            h = x*d
            first = 2**(d.bit_length()-1)
            second = 2**(h.bit_length()-1)
            assert first <= d and second <= h
            assert first*512 >= 32*d and second*512 >= 32*h
            assert 16*x*d-first*x-second > 8*x*d
            tests += 1
    return tests


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    total, peaks, over = shift_tables()
    cases, projections = thresholds()
    print(f"横坐标共点数核对 {total:,} 张表、{peaks:,} 次求值，中间选择核对 {over:,} 种。")
    print(f"三门槛检查 {cases:,} 组，条件区间尾界 {projections:,} 组，端点小球 {chains():,} 组。")
