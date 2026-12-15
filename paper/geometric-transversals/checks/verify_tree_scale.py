"""第 13 章的有限树核验。逐层使用正文的尺度，检查公分母与指定空球。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import gcd, prod


def require(ok, message):
    if not ok:
        raise ValueError(message)


def build(k, m):
    levels = [(a, h) for h in range(k, 1, -1) for a in range(h - 1, 0, -1)]
    height, base = len(levels), k + m
    words = list(product(range(m), repeat=height))
    common = 6 * m**4 * base ** (400 * height + 24 * k + 40)
    common *= prod((h - a) ** 4 for a, h in levels)
    # 仅在这三棵有限树上取 C = 512。一般的指数由正文中的行列式系数界选择。
    lam = Q(1, (k * len(words)) ** 512)
    scale = common * lam.denominator**4
    points = {}
    for word in words:
        x = y = z = v = w = Q(0)
        for j, (a, h) in enumerate(levels):
            s = Q(1, base ** (200 * j))
            u = 1 + Q(word[j], m * base**10)
            t = Q(base ** (12 * (k - h)) * (h - a) ** 2, 16 * k**2)
            x += s * u
            y += s * u * v + s**2 * 2 * u**3 / (3 * t)
            z += s * u * w + s**2 * u**4 / (6 * t**2)
            v += s * 2 * u**2 / t
            w += s * 2 * u**3 / (3 * t**2)
        for b in range(1, k + 1):
            q = base ** (12 * (k - b))
            f, g = Q(16 * k**2, q), Q(1, q**2)
            require(all(common % a.denominator == 0 for a in (x, y, z, v, w, f, g)),
                    f"公分母未覆盖全部系数，叶子 {word}，编号 {b}")
            site = (x + lam * b, lam**2 * (y + lam * b * v + lam**2 * f),
                    lam**2 * (z + lam * b * w + lam**2 * g))
            require(all(scale % a.denominator == 0 for a in site), "坐标未能整化")
            points[word, b] = tuple(int(scale * a) for a in site)
    require(len(set(points.values())) == k * len(words), "存在重合点")
    return levels, words, points


def det(x, y, z):
    return (x[0] * (y[1] * z[2] - y[2] * z[1])
            + x[1] * (y[2] * z[0] - y[0] * z[2])
            + x[2] * (y[0] * z[1] - y[1] * z[0]))


def check(k, m):
    levels, words, points = build(k, m)
    norm = {key: sum(a * a for a in p) for key, p in points.items()}
    contacts = outside = spheres = 0
    for left, right in combinations(words, 2):
        j = next(i for i in range(len(levels)) if left[i] != right[i])
        keys = [(word, b) for word in (left, right) for b in levels[j]]
        origin = keys[0]
        # 用三个差分方程解出球面方程的线性系数，再以整数球幂验算所有点。
        x, y, z = ([points[key][i] - points[origin][i] for key in keys[1:]]
                   for i in range(3))
        rhs = [norm[key] - norm[origin] for key in keys[1:]]
        d = det(x, y, z)
        require(d != 0, f"四点仿射相关，指定点为 {keys}")
        coeff = (det(rhs, y, z), det(x, rhs, z), det(x, y, rhs))
        div = gcd(d, *coeff) * (1 if d > 0 else -1)
        d, coeff = d // div, tuple(a // div for a in coeff)
        powers = {key: d * norm[key] - sum(a * b for a, b in zip(p, coeff, strict=True))
                  for key, p in points.items()}
        for key, value in powers.items():
            diff = value - powers[origin]
            if key in keys:
                require(diff == 0, f"指定点 {key} 不在球面上，指定点为 {keys}")
                contacts += 1
            else:
                require(diff > 0, f"其他点 {key} 未严格落在球外，指定点为 {keys}")
                outside += 1
        spheres += 1
    print(f"k={k}，m={m}，共 {len(points)} 点、{spheres} 个指定四面体、"
          f"{contacts} 次球面等式、{outside} 次严格球外比较，全部通过。")
    return spheres, contacts, outside


if __name__ == "__main__":
    counts = [check(k, m) for k, m in ((2, 3), (3, 2), (3, 3))]
    totals = tuple(map(sum, zip(*counts, strict=True)))
    require(totals == (382, 1528, 27593), f"核验数量与预期不符，实际为 {totals}")
