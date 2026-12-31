"""核对双齐次消元矩阵、参数线性规划及逐旗代换的有限例子。"""

from fractions import Fraction as F
from itertools import combinations, product
from math import comb


def monomials(size, degree):
    if degree < 0:
        return
    if size == 1:
        yield (degree,)
        return
    for head in range(degree + 1):
        for tail in monomials(size - 1, degree - head):
            yield (head,) + tail


def shift(powers, indices):
    result = list(powers)
    for a in indices:
        result[a] += 1
    return tuple(result)


def columns(r, j, regular):
    # 每一项依次记录系数、坐标因子下标和乘子因子下标。
    equations = []
    for i in range(1, j + 1):
        equations.append([(a**i, (a, a), ()) for a in range(1, r + 1)])
    for a in range(1, r + 1):
        equations.append([(a**i, (a,), (i,)) for i in range(j + 1)])
    readout = [(int(regular), (0,), ())]
    if r:
        readout.append((-1, (1,), ()))
    equations.append(readout)
    for eq in equations:
        for y in monomials(r + 1, j + 1 - len(eq[0][1])):
            for z in monomials(j + 1, r - j - len(eq[0][2])):
                yield {(shift(y, a), shift(z, b)): c for c, a, b in eq if c}


def modular_rank(cols):
    p = 1000003
    pivots = {}
    for col in cols:
        while col:
            key = min(col)
            if key not in pivots:
                u = pow(col[key], -1, p)
                pivots[key] = {k: u * a % p for k, a in col.items()}
                break
            scale = col[key]
            for k, a in pivots[key].items():
                b = (col.get(k, 0) - scale * a) % p
                if b:
                    col[k] = b
                else:
                    col.pop(k, None)
    return len(pivots)


def check_bidegrees():
    count = largest = 0
    for r in range(5):
        for j in range(r + 1):
            dim = comb(r + j + 1, j + 1) * comb(r, j)
            # 读数取常数项时，仿射原点给出公共零点。
            assert modular_rank(columns(r, j, True)) == dim
            assert modular_rank(columns(r, j, False)) < dim
            count += 1
            largest = max(largest, dim)
    return count, largest


def cramer(rows):
    # 各行为 a*u + b*v <= c，枚举所有可行顶点。
    for (a, b, c), (d, e, f) in combinations(rows, 2):
        det = a * e - b * d
        if det:
            u, v = F(c * e - b * f, det), F(a * f - c * d, det)
            if all(h * u + k * v <= z for h, k, z in rows):
                yield u, v


def project_to_one_variable(rows):
    # 独立核验，先消去第二个变量，再成对比较第一个变量的上下界。
    one = [(a, c) for a, b, c in rows if not b]
    for a, b, c in rows:
        for d, e, f in rows:
            if b < 0 < e:
                one.append((a * e - b * d, c * e - b * f))
    if any(not a and c < 0 for a, c in one):
        return False
    return max(F(c, a) for a, c in one if a < 0) <= min(
        F(c, a) for a, c in one if a > 0
    )


def check_vertices():
    count = good = 0
    box = [(1, 0, 1), (-1, 0, 1), (0, 1, 1), (0, -1, 1)]
    for x, t, z in product(range(-4, 5), range(4), range(-3, 4)):
        rows = box + [(x, 1, z + t), (-x, -1, t - z), (1, x, t - 2), (z, -x, t)]
        ok = project_to_one_variable(rows)
        assert bool(list(cramer(rows))) == ok
        count += 1
        good += int(ok)
    assert 0 < good < count
    return count, good


def check_flags():
    count = 0
    for x, s, h, b, sign in product(range(-2, 3), range(-2, 3), (4, 12, 30), (-1, 0), (-1, 1)):
        t = F(1, 2**h)
        # 两种读数分母都可趋零，代入真值和读数时分别清除。
        den = sign * t
        f, g = (x * den + t**2) / den, (s * den - t**2) / den
        y = s * x + b + t
        assert abs((y - b) * den - s * (x * den + t**2)) <= 3 * t * abs(den)
        assert abs((y - b) * den - x * (s * den - t**2)) <= 3 * t * abs(den)
        for residual in [y - b - s * f, y - b - x * g]:
            assert abs(y - b - s * x) <= abs(residual) + 2 * t
        count += 1
    return count


if __name__ == "__main__":
    print("双齐次满秩与退化对照组数、最大行数", check_bidegrees())
    print("参数线性规划独立消元组数、可行组数", check_vertices())
    print("双向预报和趋零分母逐旗核对数", check_flags())
