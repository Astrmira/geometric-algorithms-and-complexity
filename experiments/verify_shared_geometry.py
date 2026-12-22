"""用整数或有理数复核两种椭圆比例、列乘积和四面体数位的有限见证。"""

from collections import defaultdict
from fractions import Fraction as F
from itertools import combinations, product


def check(ok, reason):
    if not ok:
        raise ValueError(reason)


def sub(a, b):
    return tuple(i - j for i, j in zip(a, b, strict=True))


def det(u, v):
    return u[0] * v[1] - u[1] * v[0]


def dist2(a, b):
    return sum(x * x for x in sub(a, b))


def seven_sites():
    """独立求每条边的严格支撑条件，比较所有真交点。"""
    p = ((-693, 1500), (-1020, -807), (595, -18), (-132, 54),
         (-299, -212), (573, -17), (-297, -207))
    for a, b, c in combinations(p, 3):
        check(det(sub(b, a), sub(c, a)), "出现共线三点")
    edges = list(combinations(range(len(p)), 2))
    cond = defaultdict(list)
    count = 0
    for e, f in combinations(edges, 2):
        a, b, c, d = (p[i] for i in e + f)
        u, v, w = sub(b, a), sub(d, c), sub(c, a)
        den = det(u, v)
        if not den:
            continue
        t, s = F(det(w, v), den), F(det(w, u), den)
        if not (0 < t < 1 and 0 < s < 1):
            continue
        count += 1
        # 在交点处，严格较低的弦给出候选下边。
        x, y = (s * (1 - s) * j * j - t * (1 - t) * i * i
                for i, j in zip(u, v, strict=True))
        cond[e].append((x, y))
        cond[f].append((-x, -y))
    check(count == 9, "真交点总数变化")
    high, low = [], []
    for e in edges:
        directions = set()
        for x, y in cond[e]:
            check(x * y < 0, "交点没有正参数分界")
            directions.add(y > 0)
            (low if y > 0 else high).append((-x / y, e))
        check(len(directions) <= 1, "同一边在两侧均受到阻碍")
    upper, lower = min(high), max(low)
    check(upper == (F(4015819, 8813169), (3, 4)), "上端点错误")
    check(lower == (F(287917, 23642), (2, 6)), "下端点错误")
    quotient = lower[0] / upper[0]
    check(quotient == F(2537461178973, 94941992798) < F(517, 100) ** 2,
          "比例上界不成立")

    def covered(parameters):
        return {e for e in edges
                if any(all(x + y * r > 0 for x, y in cond[e]) for r in parameters)}

    gap = F(1, 10**8)
    check(len(covered([upper[0] - gap, lower[0] + gap])) == 21,
          "两个参数未能覆盖全部边")
    check(len(covered([upper[0], lower[0]])) < 21, "端点等号不应通过")
    print(f"七点双比例：{count} 个真交点，全部 21 条边通过，平方比上界为 {quotient}。")


def path_products():
    """检查深度二的全部窗口，并复核去掉共面性后的十五点见证。"""
    flat = ((0, 0), (-2, 0), (2, 0), (-3, -1), (-3, 1), (3, -1), (3, 1))
    centers = {(i,): p for i, p in enumerate(flat)}
    for i in range(1, len(flat)):
        j = (i - 1) // 2
        centers[j, i] = tuple(F(a + b, 2) for a, b in zip(flat[j], flat[i], strict=True))
        if i >= 3:
            x, y = flat[i]
            centers[0, j, i] = (x // 3, 2 * y)
    for window, center in centers.items():
        d = [dist2(p, center) for p in flat]
        check(all((v == min(d)) if i in window else (v >= min(d) + 2)
                  for i, v in enumerate(d)), "平面窗口的间隙不足")
    check(len(centers) == 17, "窗口数量不对")
    base = ((0, 0, 0), (2, 0, 0), (3, 1, 0), (3, 1, 1), (3, 1, -1))
    shift = ((2, -1, 0), (2, 1, 0)) + ((1, 2, 0),) * 3
    cloud = {(i, k): tuple(x + F(k * y, 128) for x, y in zip(base[i], shift[i], strict=True))
             for i in range(5) for k in (-1, 0, 1)}
    balls = []
    for i, point in enumerate(base):
        balls.append((point, F(1, 4), {key for key in cloud if key[0] == i}))
    for i, j in ((0, 1), (1, 2), (2, 3), (2, 4)):
        center = tuple(F(a + b, 2) for a, b in zip(base[i], base[j], strict=True))
        balls.append((center, 2 if i == 0 else 1,
                      {key for key in cloud if key[0] in (i, j)}))
    for leaf in (3, 4):
        center = (1, 2, F(base[leaf][2], 2))
        balls.append((center, F(21, 4) + F(5, 2 * 128**2),
                      {(i, 0) for i in (0, 1, 2, leaf)}))
    for center, radius2, wanted in balls:
        for key, point in cloud.items():
            delta = dist2(point, center) - radius2
            check(delta != 0 and (delta < 0) == (key in wanted), "十五点表有误")
    print(f"列乘积：平面 {len(centers)} 个窗口，空间 {len(balls)} 个严格球迹通过。")


def digit_table(d):
    """统一清分母，对每个前缀和子对重新逐点求符号。"""
    q = ((1, 1, 1), (1, -1, -1), (-1, 1, -1), (-1, -1, 1))
    powers = [217873 ** (d - 1 - i) * 100000**i for i in range(d)]
    m, c, r = 250000, 589365, 720468
    digits = range(4)

    def position(word):
        return tuple(sum(m * powers[i] * q[x][k] for i, x in enumerate(word))
                     for k in range(3))

    sites = {w: position(w) for w in product(digits, repeat=d)}
    check(len(set(sites.values())) == 4**d, "点有重合")
    tests = 0
    for h in range(d):
        for prefix in product(digits, repeat=h):
            start = position(prefix)
            for i, j in combinations(digits, 2):
                center = tuple(start[k] + c * powers[h] * ((q[i][k] + q[j][k]) // 2)
                               for k in range(3))
                radius2 = (r * powers[h]) ** 2
                for w, p in sites.items():
                    expected = w[:h] == prefix and w[h] in (i, j)
                    diff = dist2(p, center) - radius2
                    check(diff != 0 and (diff < 0) == expected, "数位球的严格符号不符")
                    tests += 1
    check(tests == 2 * (4**d - 1) * 4**d, "数位检查计数错误")
    print(f"四面体数位：深度 {d}，共 {tests} 次严格比较通过。")


def transition():
    def poly(b):
        return b**2 * (b - 1) * (b - 2) - 1

    b = F(217872, 100000)
    check(poly(b) < 0 < poly(F(217873, 100000)), "临界根区间错误")
    for h in range(1, 17):
        u = 1 / b
        t = sum(u**i for i in range(1, h + 1))
        j = (b - 1) * (t - 1) + u * (t - u)
        check((b - 1) * b**2 * j == -poly(b) - (b**3 - b**2 + b) / b**h,
              "闭式与递推不符")
        check((j < 0) == (h < 16), "首个禁形的深度错误")
    print("底数 2.17872 的首次失败深度为 18。")


if __name__ == "__main__":
    seven_sites()
    path_products()
    transition()
    for depth in (3, 4):
        digit_table(depth)
