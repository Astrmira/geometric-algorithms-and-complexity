"""核验数域中的读数、覆盖引理和同行比例三元组的有限计数。"""

from fractions import Fraction as F
from itertools import combinations, permutations, product


def add(a, b):
    return a[0] + b[0], a[1] + b[1]


def subtract(a, b):
    return a[0] - b[0], a[1] - b[1]


def multiply(a, b):
    # 数对表示 a0 + a1*sqrt(2)。
    return a[0] * b[0] + 2 * a[1] * b[1], a[0] * b[1] + a[1] * b[0]


def divide(a, b):
    norm = b[0] * b[0] - 2 * b[1] * b[1]
    assert norm
    return multiply(a, (F(b[0], norm), F(-b[1], norm)))


def check_field():
    total = 0
    for u, v, w in permutations(list(product(range(-2, 3), repeat=2)), 3):
        r = divide(subtract(w, u), subtract(v, u))
        assert add(u, multiply(r, subtract(v, u))) == w
        assert divide(subtract(u, w), subtract(v, w)) == divide(r, subtract(r, (1, 0)))
        total += 1
    return total


def det(a, b):
    return a[0] * b[1] - a[1] * b[0]


def project(points):
    pairs = {}
    for u, v in permutations(points, 2):
        pairs[u, v] = {p for p in points if det(subtract(p, u), subtract(v, u)) == 0}
    return pairs


def check_lines():
    totals = []
    for w, h in [(3, 3), (4, 5), (5, 6)]:
        points = list(product(range(w), range(h)))
        pairs = project(points)
        # 在实轴上投影为 a+b*sqrt(2)。比例为有理数等价于无理部分为零。
        via_real = 0
        for u, v, p in permutations(points, 3):
            r = divide(subtract(p, u), subtract(v, u))
            assert (r[1] == 0) == (p in pairs[u, v])
            via_real += int(r[1] == 0)
        picked = []
        for s in pairs.values():
            if len(s) >= 3 and all(len(s & t) < 2 for t in picked):
                picked.append(s)
        via_lines = sum(len(s) * (len(s) - 1) * (len(s) - 2) for s in picked)
        assert via_lines == via_real
        assert all(len(s & t) <= 1 for s, t in combinations(picked, 2))
        totals.append((len(picked), via_lines))
    return totals


def check_exponents():
    total = [0, 0, 0, 0]
    # 以同一正整数为分母，分别枚举两类覆盖凭据和稀疏位置的两种情形。
    for m in range(3, 18):
        for a in range((7 * m) // 3 + 1, 3 * m + 1):
            for j in range(a, 3 * m + 1):
                b = a + m - j
                for v in range(a - 2 * m, (4 * a - 6 * m + 2) // 3):
                    if v >= j - 2 * m:
                        assert v > 2 * j - a - 3 * m and v < 2 * m
                        total[0] += 1
                    g = 2 * b
                    assert g > 2 * j - a - 3 * m
                    assert v < m + g and 3 * v < 2 * m + 2 * g
                    total[1] += 1
        for j in range(2 * m, 3 * m + 1):
            for b in range(1, m + 1):
                if min(j + b - 3 * m, j + 4 * b - 5 * m) <= 0:
                    continue
                for u in range(1, m + 1):
                    a = j + b - u
                    if a > 3 * m:
                        continue
                    if 3 * a <= 7 * m:
                        assert 2 * u + 2 * b > j and u + 2 * b > 2 * m
                        total[2] += 1
                    else:
                        twice = min(2 * u, 2 * u + 2 * b - j + m)
                        assert twice > 0 and 3 * twice + 12 * b > 12 * m - 2 * a
                        total[3] += 1
    assert min(total) > 0
    return total


def check_moments():
    cases = 0
    for m in range(1, 51):
        for b in range(m + 1):
            j = min(3 * m, max(3 * m - b, 5 * m - 4 * b))
            assert 2 * (j + b) <= 7 * m and j + 2 * b <= 4 * m
            for c in range(2 * m + 1):
                if j + c + b > 5 * m:
                    assert c - b > m
                    k = c - 2 * b
                    assert k + 3 * b > 2 * m and k + b > m
                    cases += 1
    return cases


if __name__ == "__main__":
    print("二次数域中的仿射换元与反解次数", check_field())
    print("各组点阵的共线记录数与有序三元组数", check_lines())
    print("两类覆盖凭据和两种位置规模的核对数", check_exponents())
    print("命中数两阶矩与三元组指数核对数", check_moments())
